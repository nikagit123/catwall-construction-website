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

    const projects = await db.project.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        caseStudy: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/admin/projects error:", error);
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
      title,
      slug,
      categoryId,
      coverImageUrl,
      locationArea,
      completionYear,
      areaValue,
      areaUnit,
      servicesProvided,
      overview,
      clientRequirements,
      designPlanning,
      executionProcess,
      finalOutcome,
      featured,
      published,
      gallery,
      caseStudy,
    } = body;

    if (!title || !slug || !categoryId || !coverImageUrl) {
      return NextResponse.json(
        { error: "Title, slug, category, and cover image are required" },
        { status: 400 }
      );
    }

    // Check slug uniqueness
    const existing = await db.project.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "A project with this slug already exists" },
        { status: 400 }
      );
    }

    const createdProject = await db.project.create({
      data: {
        title,
        slug,
        categoryId,
        coverImageUrl,
        locationArea: locationArea || "Kathmandu Valley",
        completionYear: parseInt(completionYear, 10) || new Date().getFullYear(),
        areaValue: parseFloat(areaValue) || 1000,
        areaUnit: areaUnit || "sq ft",
        servicesProvided: Array.isArray(servicesProvided)
          ? JSON.stringify(servicesProvided)
          : servicesProvided || JSON.stringify(["Architecture", "Interior Design"]),
        overview: overview || "",
        clientRequirements: clientRequirements || null,
        designPlanning: designPlanning || null,
        executionProcess: executionProcess || null,
        finalOutcome: finalOutcome || null,
        featured: Boolean(featured),
        published: Boolean(published),
        images: {
          create: Array.isArray(gallery)
            ? gallery.map((img: any, idx: number) => ({
                imageUrl: img.imageUrl || img.url,
                altText: img.altText || `${title} Gallery Image ${idx + 1}`,
                caption: img.caption || null,
                sortOrder: idx,
              }))
            : [],
        },
        caseStudy:
          caseStudy && (caseStudy.challenge || caseStudy.solution)
            ? {
                create: {
                  challenge: caseStudy.challenge || "",
                  solution: caseStudy.solution || "",
                  results: caseStudy.results || "",
                  beforeImageUrl: caseStudy.beforeImageUrl || null,
                  afterImageUrl: caseStudy.afterImageUrl || null,
                  beforeLabel: caseStudy.beforeLabel || "Before",
                  afterLabel: caseStudy.afterLabel || "After",
                },
              }
            : undefined,
      },
      include: {
        category: true,
        caseStudy: true,
        images: true,
      },
    });

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);

    return NextResponse.json({ project: createdProject }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/projects error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
