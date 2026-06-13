import { NextRequest, NextResponse } from "next/server";

const ADMIN_COOKIE_NAME = "gilar_admin_session";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const adminSessionSecret = process.env.ADMIN_SESSION_SECRET;

  const isLoggedIn =
    Boolean(session) &&
    Boolean(adminSessionSecret) &&
    session === adminSessionSecret;

  if (pathname === "/admin/login") {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }

    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};