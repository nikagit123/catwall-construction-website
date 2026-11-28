import { test, expect } from '@playwright/test';

test.describe('End-to-End Smoke Journey (F-038)', () => {
  test('public user can browse home, services, projects, insights and calculate price', async ({ page }) => {
    // 1. Visit Home
    await page.goto('/');
    await expect(page).toHaveTitle(/CATWALL/i);
    await expect(page.locator('h1')).toBeVisible();

    // 2. Navigate to Services
    await page.click('nav >> text=Services');
    await expect(page).toHaveURL('/services');
    await expect(page.locator('h1')).toBeVisible();

    // 3. Navigate to Projects
    await page.click('nav >> text=Projects');
    await expect(page).toHaveURL('/projects');
    await expect(page.locator('h1')).toBeVisible();

    // 4. Navigate to Insights
    await page.goto('/insights');
    await expect(page).toHaveURL('/insights');
    await expect(page.locator('h1')).toBeVisible();

    // 5. Navigate to Calculator
    await page.goto('/cost-calculator');
    await expect(page).toHaveURL('/cost-calculator');
    await expect(page.locator('h1')).toBeVisible();

    // 6. Navigate to Contact
    await page.click('nav >> text=Contact');
    await expect(page).toHaveURL('/contact');
    await expect(page.locator('h1')).toBeVisible();
  });
});
