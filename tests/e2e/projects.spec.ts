import { test, expect } from "@playwright/test";

test.describe("Projects Portfolio (F-013)", () => {
  test("renders portfolio page with project cards and category filter", async ({ page }) => {
    await page.goto("/projects");

    // Title
    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Architectural Works & Case Studies");

    // Category filter buttons
    const filterNav = page.locator("nav[aria-label='Portfolio category filter']");
    await expect(filterNav).toBeVisible();

    const allBtn = filterNav.getByRole("link", { name: "All Projects" });
    await expect(allBtn).toBeVisible();

    // Verify project cards exist
    const projectLinks = page.locator("main a[href^='/projects/'], div a[href^='/projects/']");
    const count = await projectLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test("filters projects by category query parameter", async ({ page }) => {
    await page.goto("/projects?category=residential");

    // Verify URL
    expect(page.url()).toContain("category=residential");

    // Check filtered project
    const villaProject = page.getByRole("link", { name: /Budhanilkantha Contemporary Villa/i });
    await expect(villaProject).toBeVisible();

    // Clicking it navigates to project detail
    await villaProject.click();
    await page.waitForURL("**/projects/budhanilkantha-contemporary-villa");
    await expect(page.locator("h1")).toContainText("Budhanilkantha Contemporary Villa");
  });
});
