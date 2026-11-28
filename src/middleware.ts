import { NextResponse, type NextRequest } from "next/server";
import { isProtectedAdminRoute } from "@/lib/auth-routes";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Set noindex header on all admin responses
  const isTargetAdmin = pathname.startsWith("/admin") || pathname.startsWith("/api/admin");

  // Check auth session cookie
  // In NextAuth v5 / Auth.js, session cookie is `authjs.session-token` or `__Secure-authjs.session-token`
  const sessionToken =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value ||
    request.cookies.get("next-auth.session-token")?.value;

  const isAuthenticated = Boolean(sessionToken);

  if (isProtectedAdminRoute(pathname)) {
    if (!isAuthenticated) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json(
          { error: "Unauthorized access" },
          { status: 401 }
        );
      }
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  const response = NextResponse.next();
  if (isTargetAdmin) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
