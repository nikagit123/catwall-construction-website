import { Metadata } from "next";
import { db } from "@/lib/db";
import { Wizard } from "@/components/calculator/Wizard";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Cost Calculator | CATWALL Construction & Interiors Nepal",
  description:
    "Calculate indicative project cost ranges for residential and commercial construction, interior transformations, and renovations in Nepal.",
};

export const revalidate = 3600;

export default async function CostCalculatorPage() {
  const [categories, tiers, fields] = await Promise.all([
    db.pricingCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true },
    }),
    db.pricingTier.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true, description: true },
    }),
    db.calculatorField.findMany({
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const fieldsByCategory: Record<string, any[]> = {};
  for (const f of fields) {
    if (!fieldsByCategory[f.categoryId]) fieldsByCategory[f.categoryId] = [];
    fieldsByCategory[f.categoryId].push(f);
  }

  return (
    <div className="w-full">
      {/* 1. Masthead */}
      <section className="py-24 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              TRANSPARENT ESTIMATION TOOL
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.1]">
              Project Cost Calculator
            </h1>
            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              Plan your architectural construction or interior transformation with indicative, transparent estimates tailored to Nepalese engineering benchmarks.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Wizard Container */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Wizard
            categories={categories}
            tiers={tiers}
            fieldsByCategory={fieldsByCategory}
          />
        </div>
      </section>

      {/* 3. Estimation Principles Footer */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-border bg-background space-y-2">
              <h3 className="text-sm font-heading font-medium text-foreground uppercase tracking-wider">
                Transparent Rates
              </h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                Our calculation models reflect real material rates, certified seismic engineering standards, and skilled labor.
              </p>
            </div>
            <div className="p-6 border border-border bg-background space-y-2">
              <h3 className="text-sm font-heading font-medium text-foreground uppercase tracking-wider">
                Indicative Range
              </h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                Displayed estimates include a statistical tolerance reflecting potential soil conditions and customization variations.
              </p>
            </div>
            <div className="p-6 border border-border bg-background space-y-2">
              <h3 className="text-sm font-heading font-medium text-foreground uppercase tracking-wider">
                Custom Quotations
              </h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                For structural modifications or complex commercial projects, our advisory team delivers itemized Bill of Quantities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
