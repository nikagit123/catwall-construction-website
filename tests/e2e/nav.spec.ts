import { test, expect } from "@playwright/test";

test.describe("Header and Navigation (F-002)", () => {
  test("renders exactly five primary navigation items on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const nav = page.locator("nav[aria-label='Primary navigation']");
    await expect(nav).toBeVisible();

    const links = nav.locator("a");
    await expect(links).toHaveCount(5);

    const labels = await links.allInnerTexts();
    expect(labels.map((l) => l.trim().toUpperCase())).toEqual([
      "HOME",
      "ABOUT",
      "SERVICES",
      "PROJECTS",
      "CONTACT",
    ]);

    // Ensure Insights/Blog is not in the primary navigation (Criterion 4)
    expect(labels.some((l) => l.toLowerCase().includes("insights"))).toBe(false);
    expect(labels.some((l) => l.toLowerCase().includes("blog"))).toBe(false);

    // Verify CTA button
    const cta = page.getByRole("link", { name: "Start Your Project" }).first();
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/contact");
  });

  test("mobile menu toggles and displays the five items", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    // Hamburger button
    const menuBtn = page.getByRole("button", { name: "Open main menu" });
    await expect(menuBtn).toBeVisible();

    // Open menu
    await menuBtn.click();
    const mobileNav = page.locator("nav[aria-label='Mobile primary navigation']");
    await expect(mobileNav).toBeVisible();

    const mobileLinks = mobileNav.locator("a");
    await expect(mobileLinks).toHaveCount(5);

    // Close menu with Escape
    await page.keyboard.press("Escape");
    await expect(mobileNav).not.toBeVisible();
  });
});
