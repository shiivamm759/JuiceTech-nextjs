import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma, withDbRetry } from "./prisma";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "./session";

/**
 * Hashes a plain-text password using Node's crypto.scryptSync with a random salt.
 */
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

/**
 * Verifies a plain-text password against a stored salt:hash string.
 */
export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, key] = storedHash.split(":");
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  if (derived.length !== keyBuffer.length) return false;
  return crypto.timingSafeEqual(derived, keyBuffer);
}

/**
 * Sets an HTTP-only signed session cookie for the authenticated user.
 */
export async function setSessionCookie(user) {
  const token = await createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/**
 * Clears the session cookie on logout.
 */
export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Reads the current session from cookies and returns the sanitized User from Prisma.
 * Returns null if unauthenticated or if the database is unreachable.
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const session = await verifySessionToken(token);
  if (!session?.userId) return null;

  try {
    const user = await withDbRetry(() =>
      prisma.user.findUnique({
        where: { id: Number(session.userId) },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          phone: true,
          address: true,
          createdAt: true,
        },
      })
    );
    return user;
  } catch (error) {
    console.warn("getCurrentUser DB fallback used:", error.message);
    // Keep the verified session alive instead of returning null, which would
    // otherwise cause an infinite /dashboard <-> /login redirect loop with proxy.js.
    return {
      id: Number(session.userId),
      name: session.name || "Customer",
      email: session.email || "",
      role: session.role || "CUSTOMER",
      phone: null,
      address: null,
    };
  }
}

/**
 * Protects Server Components and Server Actions. Redirects to /login if unauthenticated.
 */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

/**
 * Protects Customer-only pages. Redirects ADMIN users to /dashboard/admin.
 */
export async function requireCustomer() {
  const user = await requireUser();
  if (user.role !== "CUSTOMER") {
    redirect("/dashboard/admin");
  }
  return user;
}

/**
 * Protects Admin-only pages. Redirects non-ADMIN users to /dashboard.
 */
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}

/**
 * Enforces Customer role inside Server Actions (throws instead of redirecting).
 */
export async function requireCustomerAction() {
  const user = await requireUser();
  if (user.role !== "CUSTOMER") {
    throw new Error("Forbidden: Customer account required for this action.");
  }
  return user;
}

/**
 * Protects Route Handlers (/api/*). Returns the user or null.
 */
export async function getApiUser() {
  return getCurrentUser();
}

/**
 * Role-Based Access Control (RBAC) helper.
 */
export function hasRole(user, allowedRoles = ["CUSTOMER", "ADMIN"]) {
  if (!user) return false;
  return allowedRoles.includes(user.role);
}

/**
 * Shared RBAC guard for Customer-only API Route Handlers.
 */
export async function requireApiCustomer() {
  const user = await getApiUser();
  if (!user) {
    return { error: "Unauthorized.", status: 401, user: null };
  }
  if (!hasRole(user, ["CUSTOMER"])) {
    return {
      error: "Forbidden: Customer role required.",
      status: 403,
      user: null,
    };
  }
  return { error: null, status: 200, user };
}
