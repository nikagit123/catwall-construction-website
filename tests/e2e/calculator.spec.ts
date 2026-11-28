import { test, expect } from "@playwright/test";

test.describe("Calculator Wizard (F-018)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/cost-calculator");
  });

  test("renders 6-step calculator wizard", async ({ page }) => {
    // Title
    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Project Cost Calculator");

    // Step 1
    await expect(page.locator("text=Step 01 of 06")).toBeVisible();
    await expect(page.locator("text=Select Your Project Typology")).toBeVisible();
  });

  test("walks through steps 1 through 5 and displays step 6 result", async ({ page }) => {
    // Step 1: Click next
    const nextBtn = page.getByRole("button", { name: /Next Step/i });
    await expect(nextBtn).toBeVisible();
    await nextBtn.click();

    // Step 2: Area
    await expect(page.locator("text=Step 02 of 06")).toBeVisible();
    await nextBtn.click();

    // Step 3: Tier
    await expect(page.locator("text=Step 03 of 06")).toBeVisible();
    await nextBtn.click();

    // Step 4: Extras
    await expect(page.locator("text=Step 04 of 06")).toBeVisible();
    await nextBtn.click();

    // Step 5: Review
    await expect(page.locator("text=Step 05 of 06")).toBeVisible();
    const calculateBtn = page.getByRole("button", { name: /Calculate Indicative Estimate/i });
    await expect(calculateBtn).toBeVisible();
    await calculateBtn.click();

    // Step 6: Result
    await expect(page.locator("text=Step 06 of 06")).toBeVisible();
    const resultBox = page.getByTestId("step-6-result");
    await expect(resultBox).toBeVisible();
  });
});
