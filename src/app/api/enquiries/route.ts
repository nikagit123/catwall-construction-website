import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { enquirySchema } from "@/lib/validation/enquiry";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEnquiryEmailNotifications } from "@/lib/email/send";
import { validateUploadFile } from "@/lib/storage/validate";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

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

    const contentType = req.headers.get("content-type") || "";
    let rawBody: Record<string, any> = {};
    let uploadedFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      uploadedFile = formData.get("file") as File | null;

      const submitDurationRaw = formData.get("submitDuration");
      const submissionTimeMs = submitDurationRaw
        ? parseInt(String(submitDurationRaw), 10)
        : 4000;

      const prefContactRaw = String(
        formData.get("preferredContact") || formData.get("preferredContactMethod") || "PHONE"
      ).toUpperCase();

      const prefContact =
        prefContactRaw === "WHATSAPP"
          ? "WHATSAPP"
          : prefContactRaw === "EMAIL"
          ? "EMAIL"
          : "PHONE";

      rawBody = {
        fullName: (formData.get("fullName") as string) || "",
        phone: (formData.get("phone") as string) || "",
        email: (formData.get("email") as string) || "",
        preferredContactMethod: prefContact,
        projectType: (formData.get("projectType") as string) || "",
        provinceId: (formData.get("provinceId") as string) || undefined,
        districtId: (formData.get("districtId") as string) || undefined,
        locationArea: (formData.get("locationArea") as string) || "",
        projectStatus: (formData.get("projectStatus") as string) || "Planning",
        description: (formData.get("description") as string) || "",
        additionalNotes: (formData.get("additionalNotes") as string) || undefined,
        website: (formData.get("website") as string) || undefined,
        estimateRecordId: (formData.get("estimateRef") as string) || (formData.get("estimateRecordId") as string) || undefined,
        submissionTimeMs: isNaN(submissionTimeMs) ? 4000 : submissionTimeMs,
      };
    } else {
      try {
        rawBody = await req.json();
      } catch (jsonErr: any) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid JSON payload received.",
          },
          { status: 400 }
        );
      }
    }

    // Normalize empty strings to undefined
    if (!rawBody.provinceId) delete rawBody.provinceId;
    if (!rawBody.districtId) delete rawBody.districtId;
    if (!rawBody.additionalNotes) delete rawBody.additionalNotes;
    if (!rawBody.website) delete rawBody.website;
    if (!rawBody.estimateRecordId) delete rawBody.estimateRecordId;

    // Normalize preferredContactMethod
    if (rawBody.preferredContactMethod) {
      const norm = String(rawBody.preferredContactMethod).toUpperCase();
      rawBody.preferredContactMethod =
        norm === "WHATSAPP" ? "WHATSAPP" : norm === "EMAIL" ? "EMAIL" : "PHONE";
    }

    // Default submission time if not provided or valid
    if (typeof rawBody.submissionTimeMs !== "number") {
      rawBody.submissionTimeMs = 4000;
    }

    // 2. Schema Validation
    const parsed = enquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please review your submission.",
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

    // Handle File Attachment if present
    let attachmentData: {
      originalFileName: string;
      storedKey: string;
      fileUrl: string;
      mimeType: string;
      sizeBytes: number;
    } | null = null;

    if (uploadedFile && uploadedFile.size > 0) {
      const fileValidation = validateUploadFile({
        name: uploadedFile.name,
        size: uploadedFile.size,
        type: uploadedFile.type,
      });

      if (!fileValidation.valid) {
        return NextResponse.json(
          {
            success: false,
            error: fileValidation.error || "Invalid file uploaded.",
          },
          { status: 400 }
        );
      }

      const bytes = await uploadedFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await mkdir(uploadsDir, { recursive: true });

      const timestamp = Date.now();
      const safeName = uploadedFile.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      const storedKey = `${timestamp}-${safeName}`;
      const filePath = path.join(uploadsDir, storedKey);

      await writeFile(filePath, buffer);

      attachmentData = {
        originalFileName: uploadedFile.name,
        storedKey,
        fileUrl: `/uploads/${storedKey}`,
        mimeType: uploadedFile.type || "application/octet-stream",
        sizeBytes: uploadedFile.size,
      };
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
        attachments: attachmentData
          ? {
              create: [attachmentData],
            }
          : undefined,
      },
      include: {
        attachments: true,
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
        enquiry: {
          id: enquiry.id,
          referenceNumber: enquiry.referenceNumber,
        },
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
