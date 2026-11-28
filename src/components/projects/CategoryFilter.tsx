"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export function CategoryFilter({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "all";

  const allItems = [{ id: "all", name: "All Projects", slug: "all" }, ...categories];

  return (
    <nav aria-label="Portfolio category filter" className="flex flex-wrap items-center gap-2 md:gap-3 py-6">
      {allItems.map((cat) => {
        const isSelected =
          (cat.slug === "all" && (!searchParams.get("category") || searchParams.get("category") === "all")) ||
          searchParams.get("category") === cat.slug;

        const href = cat.slug === "all" ? "/projects" : `/projects?category=${cat.slug}`;

        return (
          <Link
            key={cat.id}
            href={href}
            className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
              isSelected
                ? "bg-foreground text-white"
                : "bg-surface text-muted hover:text-foreground border border-border"
            }`}
          >
            {cat.name}
          </Link>
        );
      })}
    </nav>
  );
}
