import { describe, it, expect } from "vitest";
import {
  hashPassword,
  verifyPassword,
  loginSchema,
  isProtectedAdminRoute,
  shouldRedirectToLogin,
} from "@/lib/auth";

describe("Admin Authentication and Security Guard (F-008)", () => {
  it("hashes and verifies passwords accurately with bcrypt", async () => {
    const rawPassword = "TestStrongPassword123!";
    const hashed = await hashPassword(rawPassword);

    expect(hashed).toBeDefined();
    expect(hashed).not.toEqual(rawPassword);

    const isValid = await verifyPassword(rawPassword, hashed);
    expect(isValid).toBe(true);

    const isInvalid = await verifyPassword("WrongPassword!", hashed);
    expect(isInvalid).toBe(false);
  });

  it("validates login schema correctly", () => {
    const valid = loginSchema.safeParse({
      email: "admin@catwall.com.np",
      password: "StrongPassword123!",
    });
    expect(valid.success).toBe(true);

    const invalidEmail = loginSchema.safeParse({
      email: "not-an-email",
      password: "StrongPassword123!",
    });
    expect(invalidEmail.success).toBe(false);

    const shortPassword = loginSchema.safeParse({
      email: "admin@catwall.com.np",
      password: "123",
    });
    expect(shortPassword.success).toBe(false);
  });

  it("identifies protected admin routes and ignores public routes", () => {
    expect(isProtectedAdminRoute("/admin")).toBe(true);
    expect(isProtectedAdminRoute("/admin/pricing")).toBe(true);
    expect(isProtectedAdminRoute("/admin/enquiries")).toBe(true);
    expect(isProtectedAdminRoute("/api/admin/settings")).toBe(true);

    // Login is explicitly public
    expect(isProtectedAdminRoute("/admin/login")).toBe(false);

    // Public pages are not admin protected
    expect(isProtectedAdminRoute("/")).toBe(false);
    expect(isProtectedAdminRoute("/about")).toBe(false);
    expect(isProtectedAdminRoute("/services")).toBe(false);
    expect(isProtectedAdminRoute("/contact")).toBe(false);
  });

  it("calculates redirect decisions accurately based on authentication status", () => {
    // Unauthenticated user attempting to access /admin -> redirect true
    expect(shouldRedirectToLogin("/admin", false)).toBe(true);
    expect(shouldRedirectToLogin("/admin/settings", false)).toBe(true);

    // Authenticated user accessing /admin -> redirect false
    expect(shouldRedirectToLogin("/admin", true)).toBe(false);
    expect(shouldRedirectToLogin("/admin/settings", true)).toBe(false);

    // Unauthenticated user on login page -> redirect false
    expect(shouldRedirectToLogin("/admin/login", false)).toBe(false);

    // Public pages -> redirect false
    expect(shouldRedirectToLogin("/services", false)).toBe(false);
  });
});
