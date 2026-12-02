import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "./lib/session";

/**
 * Next.js 16 Proxy (Unit VI: Proxy & Strict Role-Based Access Control)
 * - Unauthenticated users on /dashboard/* -> /login
 * - Authenticated ADMIN -> only /dashboard/admin (blocked from customer-only /dashboard routes)
 * - Authenticated CUSTOMER -> blocked from /dashboard/admin
 */
export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const isAdminRoute = pathname.startsWith("/dashboard/admin");

    if (session.role === "ADMIN" && !isAdminRoute) {
      return NextResponse.redirect(new URL("/dashboard/admin", request.url));
    }

    if (session.role !== "ADMIN" && isAdminRoute) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  if ((pathname === "/login" || pathname === "/register") && session) {
    const dest = session.role === "ADMIN" ? "/dashboard/admin" : "/dashboard";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
