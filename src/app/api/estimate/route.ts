import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculateEstimate } from "@/lib/pricing/estimate";

const estimateSchema = z.object({
  categoryId: z.string().min(1, "categoryId is required"),
  areaInput: z.number().positive("areaInput must be greater than 0"),
  areaUnit: z.enum(["sq_ft", "sq_m"]),
  tierId: z.string().min(1, "tierId is required"),
  selectedAddons: z.record(z.any()).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = estimateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const result = await calculateEstimate(parsed.data);

    if (!result.available) {
      return NextResponse.json(
        {
          success: true,
          available: false,
          message: result.message,
          disclaimer: result.disclaimer,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        available: true,
        estimateId: result.estimateId,
        referenceCode: result.referenceCode,
        currency: "NPR",
        data: {
          categoryName: result.categoryName,
          tierName: result.tierName,
          areaSqFt: result.areaSqFt,
          baseEstimate: result.baseEstimate,
          baseEstimateFormatted: result.baseEstimateFormatted,
          addonsTotal: result.addonsTotal,
          addonsTotalFormatted: result.addonsTotalFormatted,
          totalEstimate: result.totalEstimate,
          totalEstimateFormatted: result.totalEstimateFormatted,
          range: result.range,
          breakdown: result.breakdown,
          assumptions: result.assumptions,
          exclusions: result.exclusions,
          disclaimer: result.disclaimer,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Estimate API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error calculating estimate",
      },
      { status: 500 }
    );
  }
}
