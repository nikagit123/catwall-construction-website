export function isProtectedAdminRoute(pathname: string): boolean {
  if (pathname === "/admin/login") return false;
  return pathname.startsWith("/admin") || pathname.startsWith("/api/admin");
}

export function shouldRedirectToLogin(
  pathname: string,
  isAuthenticated: boolean
): boolean {
  if (!isAuthenticated && isProtectedAdminRoute(pathname)) {
    return true;
  }
  return false;
}
