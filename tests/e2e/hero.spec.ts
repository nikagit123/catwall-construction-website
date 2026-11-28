import { test, expect } from "@playwright/test";

test.describe("Hero Carousel (F-009)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders hero carousel with headline and dual CTAs", async ({ page }) => {
    const hero = page.locator("section[aria-roledescription='carousel']");
    await expect(hero).toBeVisible();

    // Check heading
    const h1 = hero.locator("h1");
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Building Spaces. Creating Legacies.");

    // Check primary and secondary CTAs
    const primaryCta = hero.getByRole("link", { name: "Explore Our Projects" });
    await expect(primaryCta).toBeVisible();
    await expect(primaryCta).toHaveAttribute("href", "/projects");

    const secondaryCta = hero.getByRole("link", { name: "Start Your Project" });
    await expect(secondaryCta).toBeVisible();
    await expect(secondaryCta).toHaveAttribute("href", "/contact");
  });

  test("has manual controls to navigate and toggle pause/play", async ({ page }) => {
    const nextBtn = page.getByRole("button", { name: "Next slide" });
    const prevBtn = page.getByRole("button", { name: "Previous slide" });
    const pauseBtn = page.getByRole("button", { name: "Pause carousel" });

    await expect(nextBtn).toBeVisible();
    await expect(prevBtn).toBeVisible();
    await expect(pauseBtn).toBeVisible();

    // Toggle pause to play
    await pauseBtn.click();
    const playBtn = page.getByRole("button", { name: "Play carousel" });
    await expect(playBtn).toBeVisible();

    // Click next slide
    await nextBtn.click();
    // Verify carousel still visible
    const hero = page.locator("section[aria-roledescription='carousel']");
    await expect(hero).toBeVisible();
  });
});
