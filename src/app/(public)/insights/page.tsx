import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights & Guides | CATWALL Construction & Interiors Nepal",
  description: "Expert insights, engineering standards, and architectural guides on construction and interior design in Nepal.",
};

export const revalidate = 3600;

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const selectedCategory = searchParams.category;

  const categories = await db.blogCategory.findMany({
    orderBy: { name: "asc" },
  });

  const articles = await db.article.findMany({
    where: {
      published: true,
      ...(selectedCategory ? { category: { slug: selectedCategory } } : {}),
    },
    include: {
      category: true,
      author: true,
    },
    orderBy: { publishedAt: "desc" },
  });

  const featuredArticle = articles.length > 0 ? articles[0] : null;
  const standardArticles = articles.length > 0 ? articles.slice(1) : [];

  return (
    <div className="min-h-screen bg-background text-foreground py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-border pb-8 mb-12">
          <span className="text-xs uppercase tracking-widest text-muted">Thought Leadership & Practical Guides</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-foreground mt-2">
            Insights & Engineering Standards
          </h1>
          <p className="mt-4 text-base text-muted max-w-2xl">
            In-depth perspectives on architectural discipline, seismic structural integrity, material selection, and modern interior craftsmanship across Nepal.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <Link
            href="/insights"
            className={`px-4 py-2 text-xs uppercase tracking-wider rounded border transition-colors ${
              !selectedCategory
                ? "bg-foreground text-background border-foreground font-semibold"
                : "bg-surface text-muted border-border hover:text-foreground"
            }`}
          >
            All Insights
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/insights?category=${cat.slug}`}
              className={`px-4 py-2 text-xs uppercase tracking-wider rounded border transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-foreground text-background border-foreground font-semibold"
                  : "bg-surface text-muted border-border hover:text-foreground"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Featured Landmark Article */}
        {featuredArticle && !selectedCategory && (
          <div className="mb-16 border border-border bg-surface rounded p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative h-72 sm:h-96 w-full rounded overflow-hidden bg-background">
                <Image
                  src={featuredArticle.coverImageUrl}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-background border border-border text-foreground">
                      {featuredArticle.category.name}
                    </span>
                    <span className="text-xs text-muted">
                      {featuredArticle.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground hover:opacity-90 transition-opacity">
                    <Link href={`/insights/${featuredArticle.slug}`}>
                      {featuredArticle.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-sm text-muted leading-relaxed line-clamp-4">
                    {featuredArticle.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-muted">
                    {featuredArticle.publishedAt
                      ? new Date(featuredArticle.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "Recently published"}
                  </span>
                  <Link
                    href={`/insights/${featuredArticle.slug}`}
                    className="text-xs font-semibold uppercase tracking-wider text-foreground hover:underline"
                  >
                    Read Full Article &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid */}
        {articles.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded bg-surface">
            <p className="text-muted text-sm">No insights published in this category yet.</p>
            <Link
              href="/insights"
              className="mt-4 inline-block text-xs uppercase tracking-wider font-semibold text-foreground underline"
            >
              View all insights
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(selectedCategory ? articles : standardArticles).map((article) => (
              <article
                key={article.id}
                className="flex flex-col border border-border bg-surface rounded overflow-hidden group hover:border-foreground/30 transition-colors"
              >
                <div className="relative h-48 w-full bg-background overflow-hidden">
                  <Image
                    src={article.coverImageUrl}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-background/90 backdrop-blur-sm border border-border text-foreground">
                      {article.category.name}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-muted">
                      {article.readingTimeMinutes} min read
                    </span>
                    <h3 className="mt-2 text-xl font-serif font-bold text-foreground group-hover:opacity-90 transition-opacity line-clamp-2">
                      <Link href={`/insights/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
                    <span>
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "Draft"}
                    </span>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="font-semibold uppercase tracking-wider text-foreground hover:underline"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
