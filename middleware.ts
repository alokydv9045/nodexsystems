import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const hostHeader =
    req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const hostname = hostHeader.split(":")[0].toLowerCase();
  const isAdminHost =
    hostname === "admin.nodexsystems.live" || hostname.startsWith("admin.");

  if (isAdminHost) {
    // Keep subdomain URLs clean (/ and /login instead of /admin and /admin/login)
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      const cleanPath = pathname.replace(/^\/admin/, "") || "/";
      return NextResponse.redirect(new URL(cleanPath, req.url));
    }

    if (pathname === "/login") {
      return NextResponse.rewrite(new URL("/admin/login", req.url));
    }

    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const admin = await verifyAdminToken(token);
    if (!admin) {
      const loginUrl = new URL("/login", req.url);
      if (pathname !== "/") {
        loginUrl.searchParams.set("next", pathname);
      }
      return NextResponse.redirect(loginUrl);
    }

    const targetPath = pathname === "/" ? "/admin" : `/admin${pathname}`;
    return NextResponse.rewrite(new URL(targetPath, req.url));
  }

  // Redirect main production domain /admin traffic to admin.nodexsystems.live
  if (
    (hostname === "www.nodexsystems.live" || hostname === "nodexsystems.live") &&
    (pathname === "/admin" || pathname.startsWith("/admin/"))
  ) {
    const cleanPath = pathname.replace(/^\/admin/, "") || "/";
    return NextResponse.redirect(
      new URL(cleanPath, "https://admin.nodexsystems.live")
    );
  }

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const admin = await verifyAdminToken(token);
    if (!admin) {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|assets/).*)",
  ],
};
