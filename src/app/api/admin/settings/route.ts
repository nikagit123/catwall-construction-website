import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const settings = await db.setting.findUnique({ where: { id: "global" } });
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/admin/settings error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const updated = await db.setting.upsert({
      where: { id: "global" },
      update: {
        businessName: body.businessName,
        tagline: body.tagline,
        phone: body.phone,
        whatsappNumber: body.whatsappNumber,
        whatsappMessage: body.whatsappMessage,
        email: body.email,
        officeAddress: body.officeAddress,
        operatingLocations:
          typeof body.operatingLocations === "string"
            ? body.operatingLocations
            : JSON.stringify(body.operatingLocations || []),
        socialLinks:
          typeof body.socialLinks === "string"
            ? body.socialLinks
            : JSON.stringify(body.socialLinks || {}),
        calculatorDisclaimer: body.calculatorDisclaimer,
      },
      create: {
        id: "global",
        businessName: body.businessName || "CATWALL",
        tagline: body.tagline || "Construction & Interiors",
        phone: body.phone || "+977 9824000053",
        whatsappNumber: body.whatsappNumber || "9824000053",
        whatsappMessage:
          body.whatsappMessage ||
          "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project.",
        email: body.email || "info@catwall.com.np",
        officeAddress: body.officeAddress || "Kathmandu, Nepal",
        operatingLocations:
          typeof body.operatingLocations === "string"
            ? body.operatingLocations
            : JSON.stringify(body.operatingLocations || ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara"]),
        socialLinks:
          typeof body.socialLinks === "string"
            ? body.socialLinks
            : JSON.stringify(body.socialLinks || { facebook: "", instagram: "", linkedin: "" }),
        calculatorDisclaimer:
          body.calculatorDisclaimer ||
          "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL.",
      },
    });

    revalidatePath("/");
    revalidatePath("/contact");

    return NextResponse.json({ settings: updated });
  } catch (error) {
    console.error("PUT /api/admin/settings error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
