import { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/data/site";
import { copy } from "@/content/copy";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Core Services | CATWALL Construction & Interiors Nepal",
  description:
    "Explore CATWALL's turnkey construction and interior services in Nepal: residential, commercial, interior design, renovation, and project management.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="w-full">
      {/* 1. Page Masthead */}
      <section className="py-24 lg:py-32 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              {copy.services.overline}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.1]">
              Full-Cycle Architectural &amp; Turnkey Capabilities
            </h1>
            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              We deliver complete turnkey execution across Nepal. From seismic-resistant foundations to bespoke cabinetry and fine spatial lighting, our multidisciplinary teams manage every milestone.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Detailed Service Offerings */}
      <section className="py-24 lg:py-32 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {services.map((srv, index) => {
            let bullets: string[] = [];
            try {
              bullets = JSON.parse(srv.scopeBullets || "[]");
            } catch {
              bullets = [];
            }
            const isEven = index % 2 === 1;

            return (
              <div
                key={srv.id}
                id={srv.slug}
                className="pt-8 border-t border-border first:border-0 first:pt-0"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-xs font-mono text-muted">
                      <span>CAPABILITY 0{index + 1}</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
                      {srv.title}
                    </h2>

                    <p className="text-base text-muted font-body leading-relaxed">
                      {srv.fullDescription || srv.shortDescription}
                    </p>

                    {bullets.length > 0 && (
                      <div className="pt-2 space-y-3">
                        <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground">
                          Scope &amp; Turnkey Deliverables:
                        </h3>
                        <ul className="space-y-2">
                          {bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start text-xs sm:text-sm text-foreground/80 font-body"
                            >
                              <span className="inline-block w-1.5 h-1.5 bg-foreground mt-2 mr-3 flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-6 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/contact?service=${srv.slug}`}
                        className="px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
                      >
                        Enquire for this service
                      </Link>
                      <Link
                        href="/cost-calculator"
                        className="px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] bg-transparent border border-border text-foreground hover:border-foreground transition-colors"
                      >
                        Calculate Estimate
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 aspect-[16/11] bg-neutral-200 border border-border flex items-center justify-center p-8 text-center ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                      [ARCHITECTURAL SHOWCASE: {srv.title}]
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive Calculator Embed Promo */}
      <section className="py-24 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="p-8 lg:p-16 border border-border bg-background flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                ESTIMATION TOOL
              </span>
              <h2 className="text-2xl md:text-3xl font-light font-heading text-foreground">
                Plan Your Budget With Our Instant Calculator
              </h2>
              <p className="text-sm text-muted font-body leading-relaxed">
                Calculate indicative budget ranges for residential, commercial, or interior renovations based on real market rates.
              </p>
            </div>
            <Link
              href="/cost-calculator"
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors flex-shrink-0"
            >
              Open Cost Calculator &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Quality & Material Standards */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              QUALITY ASSURANCE
            </span>
            <h2 className="text-3xl md:text-4xl font-light font-heading text-foreground">
              Material Standards &amp; Site Supervision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-border bg-surface space-y-3">
              <h3 className="text-lg font-normal font-heading text-foreground">Structural Integrity</h3>
              <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
                Strict adherence to seismic codes with certified 500D rebar, high-grade OPC cement, and slump/cube compression laboratory testing.
              </p>
            </div>
            <div className="p-8 border border-border bg-surface space-y-3">
              <h3 className="text-lg font-normal font-heading text-foreground">Finishing Refinement</h3>
              <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
                Precision seasoned hardwood, moisture-resistant plywood, low-VOC European finishes, and verified waterproof barriers.
              </p>
            </div>
            <div className="p-8 border border-border bg-surface space-y-3">
              <h3 className="text-lg font-normal font-heading text-foreground">Milestone Governance</h3>
              <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
                Phased stage sign-offs, daily photographic logs, and structured billing tied directly to physical verification.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
