import { test, expect } from "@playwright/test";

test.describe("Enquiry Form Submission (F-022)", () => {
  test("submits enquiry form and renders confirmed reference number", async ({ page }) => {
    await page.goto("/contact");

    // Wait at least 3.1s for bot timing check
    await page.waitForTimeout(3200);

    // Fill form
    await page.fill("input[placeholder*='Budhanilkantha']", "Budhanilkantha Villa Plot");
    await page.fill("textarea[placeholder*='architectural brief']", "Looking for turnkey residential construction services for a 3-storey villa.");
    await page.fill("input[placeholder*='Aayush']", "Prabin Shrestha");
    await page.fill("input[placeholder*='9824000053']", "+977 9824000053");
    await page.fill("input[placeholder*='name@domain.com']", "prabin@example.com");

    // Submit
    const submitBtn = page.getByRole("button", { name: "Send Project Enquiry" });
    await submitBtn.click();

    // Verify success banner appears
    const successPanel = page.getByTestId("enquiry-success-panel");
    await expect(successPanel).toBeVisible({ timeout: 15000 });
    await expect(successPanel).toContainText("Reference: ENQ-");
  });
});
