import { describe, it, expect, vi, beforeEach } from "vitest";
import { convertToSqFt, formatNPR, calculateEstimate } from "@/lib/pricing/estimate";
import { db } from "@/lib/db";

describe("Pricing Engine (F-016)", () => {
  it("converts square meters to square feet accurately", () => {
    // 100 sq m * 10.7639 = 1076.39 sq ft
    const sqFt = convertToSqFt(100, "sq_m", 10.7639);
    expect(sqFt).toBeCloseTo(1076.39, 1);

    // sq_ft returns unchanged
    expect(convertToSqFt(1500, "sq_ft")).toBe(1500);
  });

  it("formats NPR numbers cleanly with currency prefix", () => {
    const formatted = formatNPR(15000000);
    expect(formatted).toContain("NPR");
    expect(formatted.replace(/\s+/g, "")).toContain("15,000,000");
  });

  it("throws error if areaInput is zero or negative", async () => {
    await expect(
      calculateEstimate({
        categoryId: "pcat-res",
        areaInput: 0,
        areaUnit: "sq_ft",
        tierId: "tier-std",
      })
    ).rejects.toThrow("areaInput must be greater than 0");

    await expect(
      calculateEstimate({
        categoryId: "pcat-res",
        areaInput: -500,
        areaUnit: "sq_ft",
        tierId: "tier-std",
      })
    ).rejects.toThrow("areaInput must be greater than 0");
  });

  it("fails safe when category has zero-rate or needsReview: true", async () => {
    // In seeded db, all rates have ratePerSqFt: 0.0 and needsReview: true
    const result = await calculateEstimate({
      categoryId: "pcat-res",
      areaInput: 2000,
      areaUnit: "sq_ft",
      tierId: "tier-std",
    });

    expect(result.available).toBe(false);
    if (!result.available) {
      expect(result.message).toBe("Estimate unavailable, please request a quotation");
      expect(result.disclaimer).toBeTruthy();
    }
  });

  it("fails safe when category does not exist", async () => {
    const result = await calculateEstimate({
      categoryId: "non-existent-category",
      areaInput: 2000,
      areaUnit: "sq_ft",
      tierId: "tier-std",
    });

    expect(result.available).toBe(false);
    if (!result.available) {
      expect(result.message).toBe("Estimate unavailable, please request a quotation");
    }
  });
});
