import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await db.project.findUnique({
      where: { id: params.id },
      include: {
        category: true,
        caseStudy: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error("GET /api/admin/projects/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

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

    const existing = await db.project.findUnique({
      where: { id },
      include: { images: true, caseStudy: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Check slug collision if slug changed
    if (body.slug && body.slug !== existing.slug) {
      const slugCollision = await db.project.findUnique({
        where: { slug: body.slug },
      });
      if (slugCollision) {
        return NextResponse.json(
          { error: "Another project with this slug already exists" },
          { status: 400 }
        );
      }
    }

    // Update gallery images if supplied
    if (Array.isArray(body.gallery)) {
      await db.projectImage.deleteMany({ where: { projectId: id } });
      await db.projectImage.createMany({
        data: body.gallery.map((img: any, idx: number) => ({
          projectId: id,
          imageUrl: img.imageUrl || img.url,
          altText: img.altText || `${body.title || existing.title} Image ${idx + 1}`,
          caption: img.caption || null,
          sortOrder: idx,
        })),
      });
    }

    // Update or upsert case study if supplied
    if (body.caseStudy) {
      await db.caseStudy.upsert({
        where: { projectId: id },
        update: {
          challenge: body.caseStudy.challenge || "",
          solution: body.caseStudy.solution || "",
          results: body.caseStudy.results || "",
          beforeImageUrl: body.caseStudy.beforeImageUrl || null,
          afterImageUrl: body.caseStudy.afterImageUrl || null,
          beforeLabel: body.caseStudy.beforeLabel || "Before",
          afterLabel: body.caseStudy.afterLabel || "After",
        },
        create: {
          projectId: id,
          challenge: body.caseStudy.challenge || "",
          solution: body.caseStudy.solution || "",
          results: body.caseStudy.results || "",
          beforeImageUrl: body.caseStudy.beforeImageUrl || null,
          afterImageUrl: body.caseStudy.afterImageUrl || null,
          beforeLabel: body.caseStudy.beforeLabel || "Before",
          afterLabel: body.caseStudy.afterLabel || "After",
        },
      });
    }

    const updated = await db.project.update({
      where: { id },
      data: {
        title: body.title !== undefined ? body.title : existing.title,
        slug: body.slug !== undefined ? body.slug : existing.slug,
        categoryId: body.categoryId !== undefined ? body.categoryId : existing.categoryId,
        coverImageUrl: body.coverImageUrl !== undefined ? body.coverImageUrl : existing.coverImageUrl,
        locationArea: body.locationArea !== undefined ? body.locationArea : existing.locationArea,
        completionYear:
          body.completionYear !== undefined
            ? parseInt(body.completionYear, 10)
            : existing.completionYear,
        areaValue:
          body.areaValue !== undefined ? parseFloat(body.areaValue) : existing.areaValue,
        areaUnit: body.areaUnit !== undefined ? body.areaUnit : existing.areaUnit,
        servicesProvided:
          body.servicesProvided !== undefined
            ? Array.isArray(body.servicesProvided)
              ? JSON.stringify(body.servicesProvided)
              : body.servicesProvided
            : existing.servicesProvided,
        overview: body.overview !== undefined ? body.overview : existing.overview,
        clientRequirements:
          body.clientRequirements !== undefined
            ? body.clientRequirements
            : existing.clientRequirements,
        designPlanning:
          body.designPlanning !== undefined
            ? body.designPlanning
            : existing.designPlanning,
        executionProcess:
          body.executionProcess !== undefined
            ? body.executionProcess
            : existing.executionProcess,
        finalOutcome:
          body.finalOutcome !== undefined ? body.finalOutcome : existing.finalOutcome,
        featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
        published: body.published !== undefined ? Boolean(body.published) : existing.published,
      },
      include: {
        category: true,
        caseStudy: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${existing.slug}`);
    if (updated.slug !== existing.slug) {
      revalidatePath(`/projects/${updated.slug}`);
    }

    return NextResponse.json({ project: updated });
  } catch (error) {
    console.error("PUT /api/admin/projects/[id] error:", error);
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
    const project = await db.project.findUnique({ where: { id } });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    await db.project.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${project.slug}`);

    return NextResponse.json({ success: true, message: "Project deleted" });
  } catch (error) {
    console.error("DELETE /api/admin/projects/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
