import { Metadata } from "next";
import { db } from "@/lib/db";
import { ArticleManager } from "@/components/admin/ArticleManager";

export const metadata: Metadata = {
  title: "Blog & Insights CMS | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminBlogPage() {
  const [articles, categories] = await Promise.all([
    db.article.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    }),
    db.blogCategory.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="p-8 lg:p-12">
      <ArticleManager
        initialArticles={articles as any}
        categories={categories}
      />
    </div>
  );
}
