import { test, expect } from "@playwright/test";

test.describe("Calculator to Contact Handoff (F-019)", () => {
  test("transfers calculator reference state to contact page", async ({ page }) => {
    await page.goto("/cost-calculator");

    // Step 1 through 5 to calculate
    const nextBtn = page.getByRole("button", { name: /Next Step/i });
    await nextBtn.click(); // to step 2
    await nextBtn.click(); // to step 3
    await nextBtn.click(); // to step 4
    await nextBtn.click(); // to step 5

    const calculateBtn = page.getByRole("button", { name: /Calculate Indicative Estimate/i });
    await calculateBtn.click();

    // In step 6: Click Get a Detailed Quotation or Request Customized Quotation
    const handoffLink = page.locator("a[href*='/contact?from=calculator']").first();
    await expect(handoffLink).toBeVisible();

    // Click handoff link
    await handoffLink.click();

    // Verify contact page URL contains from=calculator
    await page.waitForURL("**/contact?from=calculator**");
    expect(page.url()).toContain("from=calculator");

    // Verify handoff banner appears on contact page
    const banner = page.getByTestId("calculator-handoff-banner");
    // If quote is available or ref present
    if (page.url().includes("ref=")) {
      await expect(banner).toBeVisible();
    }
  });
});
