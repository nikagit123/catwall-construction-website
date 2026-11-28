import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await db.article.findUnique({
    where: { slug: params.slug },
    include: { category: true },
  });

  if (!article) return { title: "Insight Not Found | CATWALL" };

  return {
    title: `${article.seoTitle || article.title} | CATWALL Nepal`,
    description: article.seoDescription || article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImageUrl }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await db.article.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      author: true,
    },
  });

  if (!article || !article.published) {
    notFound();
  }

  // Fetch 2 related articles
  const relatedArticles = await db.article.findMany({
    where: {
      published: true,
      categoryId: article.categoryId,
      id: { not: article.id },
    },
    take: 2,
    orderBy: { publishedAt: "desc" },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImageUrl,
    datePublished: article.publishedAt?.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: article.author?.name || "CATWALL Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "CATWALL Construction & Interiors",
      logo: {
        "@type": "ImageObject",
        url: "https://catwall.com.np/images/logo.png",
      },
    },
  };

  return (
    <article className="min-h-screen bg-background text-foreground py-12 md:py-20">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
          <Link href="/insights" className="hover:text-foreground">
            Insights
          </Link>
          <span>/</span>
          <Link
            href={`/insights?category=${article.category.slug}`}
            className="hover:text-foreground text-foreground font-semibold"
          >
            {article.category.name}
          </Link>
        </div>

        {/* Masthead Header */}
        <header className="border-b border-border pb-8 mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border text-xs text-muted">
            <div className="flex items-center gap-4">
              <div>
                <span className="block font-semibold text-foreground">
                  {article.author?.name || "CATWALL Editorial Team"}
                </span>
                <span>
                  {article.publishedAt
                    ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : ""}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded border border-border bg-surface">
                {article.readingTimeMinutes} min read
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="relative h-64 sm:h-96 md:h-[450px] w-full rounded overflow-hidden mb-12 bg-surface">
          <Image
            src={article.coverImageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Main Article Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed">
          {article.content.split("\n\n").map((para, idx) => (
            <p key={idx} className="mb-6 text-base md:text-lg leading-relaxed text-foreground/90">
              {para}
            </p>
          ))}
        </div>

        {/* Consultation Callout */}
        <div className="mt-16 p-8 border border-border bg-surface rounded">
          <h3 className="text-xl font-serif font-bold text-foreground">
            Have Questions About Your Construction or Interior Project?
          </h3>
          <p className="mt-2 text-sm text-muted">
            Consult directly with CATWALL engineers and interior specialists to discuss engineering standards, budgeting, or site assessments in Nepal.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-foreground text-background text-xs uppercase tracking-wider font-semibold rounded hover:opacity-90 transition-opacity"
            >
              Book Site Consultation
            </Link>
            <Link
              href="/cost-calculator"
              className="px-6 py-2.5 border border-border bg-background text-foreground text-xs uppercase tracking-wider font-semibold rounded hover:bg-surface transition-colors"
            >
              Calculate Project Cost
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-xl font-serif font-bold text-foreground mb-6">
              Related Articles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="group block p-4 border border-border bg-surface rounded hover:border-foreground/30 transition-colors"
                >
                  <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
                    {article.category.name}
                  </span>
                  <h4 className="mt-1 text-base font-serif font-bold text-foreground group-hover:underline">
                    {rel.title}
                  </h4>
                  <p className="mt-2 text-xs text-muted line-clamp-2">
                    {rel.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
