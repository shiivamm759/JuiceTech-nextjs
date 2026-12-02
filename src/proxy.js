import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "./lib/session";

/**
 * Next.js 16 Proxy (Unit VI: Proxy & Protected Routes)
 * - Unauthenticated users on /dashboard/* -> /login
 * - Authenticated users on /login or /register -> role home
 * Note: Role-based redirects between /dashboard and /dashboard/admin are enforced
 * by requireCustomer() and requireAdmin() using the live database role so
 * updating a user's role in Supabase never causes a stale-cookie redirect loop.
 */
export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (pathname.startsWith("/dashboard") && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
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
