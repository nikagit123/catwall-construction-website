import { db } from "@/lib/db";

export interface EstimateInput {
  categoryId: string;
  areaInput: number;
  areaUnit: "sq_ft" | "sq_m";
  tierId: string;
  selectedAddons?: Record<string, any>;
}

export interface EstimateResultSuccess {
  available: true;
  categoryName: string;
  tierName: string;
  areaSqFt: number;
  baseEstimate: number;
  baseEstimateFormatted: string;
  addonsTotal: number;
  addonsTotalFormatted: string;
  totalEstimate: number;
  totalEstimateFormatted: string;
  range: {
    min: number;
    max: number;
    minFormatted: string;
    maxFormatted: string;
  };
  breakdown: Array<{
    item: string;
    amountFormatted: string;
  }>;
  assumptions: string[];
  exclusions: string[];
  disclaimer: string;
  referenceCode: string;
  estimateId: string;
}

export interface EstimateResultUnavailable {
  available: false;
  message: string;
  disclaimer: string;
}

export type EstimateResult = EstimateResultSuccess | EstimateResultUnavailable;

export function formatNPR(amount: number): string {
  // Use en-NP or fallback to standard INR/NPR formatting
  try {
    const formatted = new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      maximumFractionDigits: 0,
    }).format(amount);
    return formatted;
  } catch {
    return `NPR ${Math.round(amount).toLocaleString("en-US")}`;
  }
}

export function convertToSqFt(area: number, unit: "sq_ft" | "sq_m", factor = 10.7639): number {
  if (unit === "sq_m") {
    return Math.round(area * factor * 100) / 100;
  }
  return area;
}

export function generateReferenceCode(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `EST-${dateStr}-${randomSuffix}`;
}

export async function calculateEstimate(input: EstimateInput): Promise<EstimateResult> {
  const { categoryId, areaInput, areaUnit, tierId, selectedAddons = {} } = input;

  if (areaInput <= 0) {
    throw new Error("areaInput must be greater than 0");
  }

  // 1. Fetch Global Settings for conversion and disclaimer
  const setting = await db.setting.findUnique({ where: { id: "global" } });
  const conversionFactor = setting?.unitConversionFactor || 10.7639;
  const disclaimer =
    setting?.calculatorDisclaimer ||
    "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL.";

  // 2. Fetch Category & Tier
  const category = await db.pricingCategory.findUnique({
    where: { id: categoryId },
  });

  const tier = await db.pricingTier.findUnique({
    where: { id: tierId },
  });

  if (!category || !category.isActive || !tier) {
    return {
      available: false,
      message: "Estimate unavailable, please request a quotation",
      disclaimer: "Pricing configuration for this category is currently undergoing review. Please request a customized quotation from CATWALL.",
    };
  }

  // 3. Fetch Base Pricing Rate
  const rateRecord = await db.pricingRate.findFirst({
    where: {
      categoryId: category.id,
      tierId: tier.id,
    },
    orderBy: { version: "desc" },
  });

  // Safe Zero-Rate Fallback rule:
  // If rate is not found, ratePerSqFt is 0, or flagged as needsReview -> return unavailable
  if (!rateRecord || rateRecord.ratePerSqFt <= 0 || rateRecord.needsReview) {
    return {
      available: false,
      message: "Estimate unavailable, please request a quotation",
      disclaimer: "Pricing specifications for this service tier are currently undergoing review. Please contact CATWALL for an official customized quotation.",
    };
  }

  // 4. Mathematical Area Computation
  const areaSqFt = convertToSqFt(areaInput, areaUnit, conversionFactor);
  const baseCost = Math.round(areaSqFt * rateRecord.ratePerSqFt);

  // 5. Additional charges computation
  let addonCost = 0;
  const breakdown: Array<{ item: string; amountFormatted: string }> = [
    {
      item: `Base Structural & Finishing Works (${tier.name} Tier)`,
      amountFormatted: formatNPR(baseCost),
    },
  ];

  // Process selected addons if applicable
  const availableCharges = await db.additionalCharge.findMany({
    where: { isActive: true },
  });

  for (const [code, val] of Object.entries(selectedAddons)) {
    if (!val) continue;
    const charge = availableCharges.find((c) => c.code.toLowerCase() === code.toLowerCase() || c.code === code);
    if (!charge || charge.value <= 0) continue;

    let cost = 0;
    if (charge.chargeType === "PER_SQFT") {
      cost = Math.round(charge.value * areaSqFt);
    } else if (charge.chargeType === "FIXED_LUMP_SUM") {
      cost = Math.round(charge.value);
    } else if (charge.chargeType === "PERCENTAGE") {
      cost = Math.round(charge.value * baseCost);
    }

    if (cost > 0) {
      addonCost += cost;
      breakdown.push({
        item: charge.name,
        amountFormatted: formatNPR(cost),
      });
    }
  }

  const totalEstimate = baseCost + addonCost;

  // Clamp spread between 0.05 and 0.25 (default 0.10)
  const spread = Math.min(Math.max(rateRecord.spread || 0.1, 0.05), 0.25);
  const minRange = Math.round(totalEstimate * (1 - spread));
  const maxRange = Math.round(totalEstimate * (1 + spread));

  const referenceCode = generateReferenceCode();

  // 6. Audit record creation in Database
  const estimateRecord = await db.estimateRecord.create({
    data: {
      referenceCode,
      categoryId: category.id,
      tierId: tier.id,
      areaInput,
      areaUnit,
      areaSqFt,
      selectedOptions: JSON.stringify(selectedAddons),
      ratePerSqFt: rateRecord.ratePerSqFt,
      baseEstimateNpr: baseCost,
      additionalCostNpr: addonCost,
      totalEstimateNpr: totalEstimate,
      minRangeNpr: minRange,
      maxRangeNpr: maxRange,
      rateVersion: rateRecord.version,
    },
  });

  return {
    available: true,
    categoryName: category.name,
    tierName: tier.name,
    areaSqFt,
    baseEstimate: baseCost,
    baseEstimateFormatted: formatNPR(baseCost),
    addonsTotal: addonCost,
    addonsTotalFormatted: formatNPR(addonCost),
    totalEstimate,
    totalEstimateFormatted: formatNPR(totalEstimate),
    range: {
      min: minRange,
      max: maxRange,
      minFormatted: formatNPR(minRange),
      maxFormatted: formatNPR(maxRange),
    },
    breakdown,
    assumptions: [
      "Standard soil bearing capacity and normal vehicular road access in Nepal",
      "Standard municipal building code compliance and daytime construction hours",
    ],
    exclusions: [
      "Government permit and municipal approval liaison fees",
      "Loose luxury furniture, appliances and specialty decorative artwork",
    ],
    disclaimer,
    referenceCode,
    estimateId: estimateRecord.id,
  };
}
