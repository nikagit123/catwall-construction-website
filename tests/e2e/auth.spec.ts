import { test, expect } from "@playwright/test";

test.describe("Admin Route Protection and Auth Redirect (Phase 2 Acceptance)", () => {
  test("unauthenticated access to /admin redirects to /admin/login", async ({ page }) => {
    // Navigate directly to protected /admin
    const response = await page.goto("/admin");

    // Must be redirected to /admin/login with callbackUrl
    await expect(page).toHaveURL(/\/admin\/login/);

    // Verify login form is present
    const emailInput = page.locator("input[type='email']");
    const passwordInput = page.locator("input[type='password']");
    const submitBtn = page.getByRole("button", { name: "Sign In" });

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(submitBtn).toBeVisible();
  });

  test("admin responses include noindex header", async ({ request }) => {
    const res = await request.get("/admin", { maxRedirects: 0 });
    const headers = res.headers();
    expect(headers["x-robots-tag"]).toContain("noindex");
  });
});
