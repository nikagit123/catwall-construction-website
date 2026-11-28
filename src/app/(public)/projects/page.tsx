import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getProjectCategories, getProjects } from "@/lib/data/projects";
import { CategoryFilter } from "@/components/projects/CategoryFilter";
import { copy } from "@/content/copy";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects Portfolio | CATWALL Construction & Interiors Nepal",
  description:
    "Explore CATWALL's portfolio of bespoke residential villas, commercial landmarks, and architectural interiors executed across Nepal.",
};

interface ProjectsPageProps {
  searchParams: {
    category?: string;
  };
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const [categories, projects] = await Promise.all([
    getProjectCategories(),
    getProjects(searchParams.category),
  ]);

  return (
    <div className="w-full">
      {/* 1. Page Masthead */}
      <section className="py-24 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              PORTFOLIO ARCHIVE
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.1]">
              Architectural Works &amp; Case Studies
            </h1>
            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              A curated catalog of completed residences, commercial developments, and bespoke interior transformations delivered across Nepal.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter & Grid Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          {/* Category Filter */}
          <Suspense fallback={<div className="h-12 bg-surface animate-pulse" />}>
            <CategoryFilter categories={categories} />
          </Suspense>

          {/* 2-Column Masonry/Grid (Aspect ratio 4:5 as per spec) */}
          {projects.length === 0 ? (
            <div className="p-16 border border-border bg-surface text-center space-y-4">
              <p className="text-sm text-muted font-body">
                {copy.emptyStates.noProjects}
              </p>
              <Link
                href="/projects"
                className="inline-block text-xs uppercase tracking-[0.2em] font-medium text-foreground border-b border-foreground pb-0.5"
              >
                Clear Filters &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {projects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.slug}`}
                  className="group block space-y-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  {/* Card Container 4:5 Aspect Ratio with scale and overlay */}
                  <div className="aspect-[4/5] bg-neutral-200 border border-border overflow-hidden relative">
                    <div className="w-full h-full bg-neutral-900/10 flex flex-col items-center justify-center p-8 text-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <span className="text-xs uppercase tracking-[0.25em] text-muted font-heading">
                        [PROJECT IMAGE: {proj.title}]
                      </span>
                      <span className="text-[11px] font-mono text-muted/70 mt-2">
                        {proj.locationArea}
                      </span>
                    </div>

                    {/* Subtle Overlay & View Project Indicator */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-end p-6">
                      <span className="text-xs uppercase font-heading tracking-widest text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-350 flex items-center gap-1.5">
                        View Project &rarr;
                      </span>
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs text-muted font-mono pt-1">
                    <span className="uppercase tracking-widest">{proj.category.name}</span>
                    <span>{proj.completionYear} &bull; {proj.areaValue} {proj.areaUnit}</span>
                  </div>

                  {/* Title & Overview with subtle upward transition & underline */}
                  <div className="space-y-1">
                    <h2 className="text-2xl md:text-3xl font-light font-heading text-foreground group-hover:text-neutral-700 transition-all duration-350 group-hover:-translate-y-0.5 inline-block border-b border-transparent group-hover:border-foreground/30">
                      {proj.title}
                    </h2>
                    <p className="text-sm text-muted line-clamp-2 font-body leading-relaxed">
                      {proj.overview}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Closing Consultation CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-light font-heading text-foreground">
            Have a Landmark Project in Mind?
          </h2>
          <p className="text-sm md:text-base text-muted font-body leading-relaxed max-w-xl mx-auto">
            Discuss your requirements with our structural engineers and architectural interior team.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
