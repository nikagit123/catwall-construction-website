import { test, expect } from '@playwright/test';

test.describe('Admin Enquiries Pipeline (F-026)', () => {
  test('redirects unauthenticated user to admin login', async ({ page }) => {
    await page.goto('/admin/enquiries');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('authenticated admin can view enquiries list', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]', 'admin@catwall.com.np');
    await page.fill('input[type="password"]', 'ChangeThisStrongPassword123!');
    await page.click('button[type="submit"]');

    // Wait for redirect to /admin
    await page.waitForURL(url => url.pathname.startsWith('/admin') && !url.pathname.includes('/login'), { timeout: 10000 });

    await page.goto('/admin/enquiries');
    await expect(page).toHaveURL(/\/admin\/enquiries/);
    await expect(page.locator('h1')).toContainText(/Enquiries/i);
    // Verify table or empty state presence
    const table = page.locator('table');
    const emptyState = page.getByText(/No enquiries found/i);
    await expect(table.or(emptyState).first()).toBeVisible();
  });
});

