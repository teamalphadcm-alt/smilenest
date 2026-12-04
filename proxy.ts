import { NextResponse, type NextRequest } from "next/server";

/* Quick first gate for the admin area: no session cookie → login page.
   This only checks that a cookie exists; every admin page, server action
   and API route still verifies the session against the database. */

const SESSION_COOKIE = "sn_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const hasCookie = request.cookies.has(SESSION_COOKIE);

  if (!isLogin && !hasCookie) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    const url = new URL("/admin/login", request.url);
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  // Keep the admin out of search engines and out of shared caches.
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
