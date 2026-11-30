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

    const slides = await db.heroSlide.findMany({
      orderBy: { sortOrder: "asc" },
    });

    return NextResponse.json({ slides });
  } catch (error) {
    console.error("GET /api/admin/hero-slides error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      headline,
      subtitle,
      imageUrl,
      altText,
      ctaPrimaryText,
      ctaPrimaryLink,
      ctaSecondaryText,
      ctaSecondaryLink,
      sortOrder,
      isActive,
    } = body;

    if (!headline || !imageUrl) {
      return NextResponse.json(
        { error: "Headline and Image URL are required" },
        { status: 400 }
      );
    }

    const newSlide = await db.heroSlide.create({
      data: {
        headline,
        subtitle: subtitle || null,
        imageUrl,
        altText: altText || headline,
        ctaPrimaryText: ctaPrimaryText || "Explore Our Projects",
        ctaPrimaryLink: ctaPrimaryLink || "/projects",
        ctaSecondaryText: ctaSecondaryText || "Start Your Project",
        ctaSecondaryLink: ctaSecondaryLink || "/contact",
        sortOrder: typeof sortOrder === "number" ? sortOrder : 0,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    });

    revalidatePath("/");

    return NextResponse.json({ slide: newSlide }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/hero-slides error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
