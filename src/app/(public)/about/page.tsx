import { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  title: "About Us | CATWALL Construction & Interiors Nepal",
  description:
    "Learn about CATWALL's architectural integrity, mission, craftsmanship standards, and structured turnkey construction framework in Nepal.",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* 1. Architectural Hero Masthead */}
      <section className="py-24 lg:py-32 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              {copy.about.overline}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.1]">
              {copy.about.heading}
            </h1>
            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              At CATWALL, we elevate construction and interior architecture across Nepal through rigorous engineering, transparent practices, and refined aesthetic execution.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div className="p-8 lg:p-12 border border-border bg-surface space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-muted">01 // Purpose</span>
              <h2 className="text-2xl md:text-3xl font-light font-heading text-foreground">
                {copy.about.missionTitle}
              </h2>
              <p className="text-sm md:text-base text-muted font-body leading-relaxed">
                {copy.about.mission}
              </p>
            </div>

            <div className="p-8 lg:p-12 border border-border bg-surface space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-muted">02 // Horizon</span>
              <h2 className="text-2xl md:text-3xl font-light font-heading text-foreground">
                {copy.about.visionTitle}
              </h2>
              <p className="text-sm md:text-base text-muted font-body leading-relaxed">
                {copy.about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Design & Execution Philosophy */}
      <section className="py-24 lg:py-32 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                CRAFTSMANSHIP PRINCIPLES
              </span>
              <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
                {copy.about.philosophyTitle}
              </h2>
              <p className="text-base text-muted font-body leading-relaxed">
                {copy.about.philosophy}
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 transition-colors border-b border-foreground pb-1 inline-block"
                >
                  Explore Our Services &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[4/3] bg-neutral-200 border border-border flex items-center justify-center p-8 text-center">
              <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                [ARCHITECTURAL PLACEHOLDER: PHILOSOPHY &amp; DETAIL]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose CATWALL */}
      <section className="py-24 lg:py-32 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              STANDARDS &amp; GOVERNANCE
            </span>
            <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
              {copy.about.whyChooseTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.about.reasons.map((reason, idx) => (
              <div
                key={idx}
                className="p-8 border border-border bg-surface flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono text-muted tracking-widest block border-b border-border pb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-normal font-heading text-foreground">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing Consultation CTA */}
      <section className="py-24 bg-surface text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-light font-heading text-foreground">
            {copy.closingCta.heading}
          </h2>
          <p className="text-sm md:text-base text-muted font-body leading-relaxed">
            {copy.closingCta.subheading}
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
            >
              {copy.closingCta.primaryBtn}
            </Link>
            <Link
              href="/cost-calculator"
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-transparent border border-foreground text-foreground hover:bg-foreground hover:text-white transition-colors"
            >
              {copy.closingCta.secondaryBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
