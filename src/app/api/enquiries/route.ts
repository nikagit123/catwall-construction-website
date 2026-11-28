import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { enquirySchema } from "@/lib/validation/enquiry";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmailNotifications } from "@/lib/email/send";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.ip || "127.0.0.1";

    // 1. Rate Limiting Check (5 per hour)
    const rate = checkRateLimit(ip, 5, 3600000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Maximum 5 submissions per hour allowed.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // 2. Schema Validation
    const parsed = enquirySchema.safeParse(body);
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

    const data = parsed.data;

    // Honeypot check
    if (data.website) {
      return NextResponse.json({ success: false, error: "Spam detected" }, { status: 400 });
    }

    // 3. Generate unique Reference Number (e.g. ENQ-202611-1234)
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceNumber = `ENQ-${dateStr}-${randomSuffix}`;

    // 4. Save to Database FIRST (Zero-Loss Tolerance)
    const enquiry = await db.enquiry.create({
      data: {
        referenceNumber,
        projectType: data.projectType,
        provinceId: data.provinceId || null,
        districtId: data.districtId || null,
        locationArea: data.locationArea,
        areaValue: data.areaValue || null,
        areaUnit: data.areaUnit || "sq_ft",
        projectStatus: data.projectStatus,
        description: data.description,
        preferredStyle: data.preferredStyle || null,
        budgetRange: data.budgetRange || null,
        expectedStartDate: data.expectedStartDate || null,
        floorsCount: data.floorsCount || null,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.company || null,
        preferredContactMethod: data.preferredContactMethod || "PHONE",
        estimateRecordId: data.estimateRecordId || null,
        ipAddress: ip,
        status: "NEW",
      },
    });

    // 5. Fire Email Notification (Non-blocking, failure is logged not fatal)
    try {
      await sendEnquiryEmailNotifications(enquiry);
    } catch (mailError) {
      console.error("[EMAIL_FAILURE] Notification failed to dispatch:", mailError);
    }

    return NextResponse.json(
      {
        success: true,
        referenceNumber: enquiry.referenceNumber,
        enquiryId: enquiry.id,
        message: "Enquiry submitted successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to process project enquiry",
      },
      { status: 500 }
    );
  }
}
