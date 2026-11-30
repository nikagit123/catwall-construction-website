import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const id = params.id;
    const body = await req.json();

    const slide = await db.heroSlide.findUnique({ where: { id } });
    if (!slide) {
      return NextResponse.json({ error: "Hero slide not found" }, { status: 404 });
    }

    const updatedSlide = await db.heroSlide.update({
      where: { id },
      data: {
        headline: body.headline !== undefined ? body.headline : slide.headline,
        subtitle: body.subtitle !== undefined ? body.subtitle : slide.subtitle,
        imageUrl: body.imageUrl !== undefined ? body.imageUrl : slide.imageUrl,
        altText: body.altText !== undefined ? body.altText : slide.altText,
        ctaPrimaryText:
          body.ctaPrimaryText !== undefined
            ? body.ctaPrimaryText
            : slide.ctaPrimaryText,
        ctaPrimaryLink:
          body.ctaPrimaryLink !== undefined
            ? body.ctaPrimaryLink
            : slide.ctaPrimaryLink,
        ctaSecondaryText:
          body.ctaSecondaryText !== undefined
            ? body.ctaSecondaryText
            : slide.ctaSecondaryText,
        ctaSecondaryLink:
          body.ctaSecondaryLink !== undefined
            ? body.ctaSecondaryLink
            : slide.ctaSecondaryLink,
        sortOrder:
          typeof body.sortOrder === "number" ? body.sortOrder : slide.sortOrder,
        isActive:
          body.isActive !== undefined ? Boolean(body.isActive) : slide.isActive,
      },
    });

    revalidatePath("/");

    return NextResponse.json({ slide: updatedSlide });
  } catch (error) {
    console.error("PUT /api/admin/hero-slides/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const id = params.id;
    const slide = await db.heroSlide.findUnique({ where: { id } });
    if (!slide) {
      return NextResponse.json({ error: "Hero slide not found" }, { status: 404 });
    }

    await db.heroSlide.delete({ where: { id } });

    revalidatePath("/");

    return NextResponse.json({ success: true, message: "Slide deleted" });
  } catch (error) {
    console.error("DELETE /api/admin/hero-slides/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
