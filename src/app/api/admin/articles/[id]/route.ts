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

    const article = await db.article.findUnique({
      where: { id: params.id },
      include: { category: true },
    });

    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    return NextResponse.json({ article });
  } catch (error) {
    console.error("GET /api/admin/articles/[id] error:", error);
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

    const existing = await db.article.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    if (body.slug && body.slug !== existing.slug) {
      const slugCollision = await db.article.findUnique({
        where: { slug: body.slug },
      });
      if (slugCollision) {
        return NextResponse.json(
          { error: "Another article with this slug already exists" },
          { status: 400 }
        );
      }
    }

    const publishedAt =
      body.published && !existing.published
        ? new Date()
        : body.published === false
        ? null
        : existing.publishedAt;

    const updated = await db.article.update({
      where: { id },
      data: {
        title: body.title !== undefined ? body.title : existing.title,
        slug: body.slug !== undefined ? body.slug : existing.slug,
        categoryId: body.categoryId !== undefined ? body.categoryId : existing.categoryId,
        coverImageUrl: body.coverImageUrl !== undefined ? body.coverImageUrl : existing.coverImageUrl,
        excerpt: body.excerpt !== undefined ? body.excerpt : existing.excerpt,
        content: body.content !== undefined ? body.content : existing.content,
        readingTimeMinutes:
          body.readingTimeMinutes !== undefined
            ? parseInt(body.readingTimeMinutes, 10)
            : existing.readingTimeMinutes,
        seoTitle: body.seoTitle !== undefined ? body.seoTitle : existing.seoTitle,
        seoDescription:
          body.seoDescription !== undefined
            ? body.seoDescription
            : existing.seoDescription,
        published: body.published !== undefined ? Boolean(body.published) : existing.published,
        publishedAt,
      },
      include: { category: true },
    });

    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath(`/insights/${existing.slug}`);
    if (updated.slug !== existing.slug) {
      revalidatePath(`/insights/${updated.slug}`);
    }

    return NextResponse.json({ article: updated });
  } catch (error) {
    console.error("PUT /api/admin/articles/[id] error:", error);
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
    const article = await db.article.findUnique({ where: { id } });
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    await db.article.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath(`/insights/${article.slug}`);

    return NextResponse.json({ success: true, message: "Article deleted" });
  } catch (error) {
    console.error("DELETE /api/admin/articles/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
