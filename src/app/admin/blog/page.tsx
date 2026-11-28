import { Metadata } from "next";
import { db } from "@/lib/db";
import Link from "next/link";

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
    <div className="p-8 lg:p-12 space-y-10">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Architectural Insights
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Articles &amp; Category Manager
          </h1>
        </div>
        <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
          {articles.length} Articles &bull; {categories.length} Categories
        </span>
      </div>

      {/* Articles Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Articles
        </h2>
        {articles.length === 0 ? (
          <div className="p-12 bg-background border border-border text-center text-xs font-mono text-muted">
            No articles drafted or published yet. Categories have been initialized for Phase 8.
          </div>
        ) : (
          <div className="border border-border bg-background overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-surface border-b border-border text-muted uppercase">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Read Time</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-surface/50">
                    <td className="p-4 font-semibold text-foreground">{art.title}</td>
                    <td className="p-4 uppercase">{art.category.name}</td>
                    <td className="p-4">{art.readingTimeMinutes} min</td>
                    <td className="p-4">
                      {art.published ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] uppercase font-bold">
                          Published
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 border border-neutral-300 text-[10px] uppercase font-bold">
                          Draft
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Categories Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Configured Blog Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="p-4 bg-background border border-border text-xs font-mono">
              <span className="font-semibold text-foreground block">{cat.name}</span>
              <span className="text-muted text-[10px]">{cat.slug}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
