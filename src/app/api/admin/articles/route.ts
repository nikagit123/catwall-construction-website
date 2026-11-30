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

    const articles = await db.article.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true, author: true },
    });

    return NextResponse.json({ articles });
  } catch (error) {
    console.error("GET /api/admin/articles error:", error);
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
      excerpt,
      content,
      readingTimeMinutes,
      seoTitle,
      seoDescription,
      published,
    } = body;

    if (!title || !slug || !categoryId || !coverImageUrl || !content) {
      return NextResponse.json(
        { error: "Title, slug, category, cover image, and content are required" },
        { status: 400 }
      );
    }

    const existing = await db.article.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "An article with this slug already exists" },
        { status: 400 }
      );
    }

    const article = await db.article.create({
      data: {
        title,
        slug,
        categoryId,
        coverImageUrl,
        excerpt: excerpt || title,
        content,
        readingTimeMinutes: parseInt(readingTimeMinutes, 10) || 5,
        seoTitle: seoTitle || title,
        seoDescription: seoDescription || excerpt,
        published: Boolean(published),
        publishedAt: published ? new Date() : null,
      },
      include: { category: true },
    });

    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath(`/insights/${slug}`);

    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/articles error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
