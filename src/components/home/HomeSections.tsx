"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export { StudioLocation } from "./StudioLocation";

export function BrandIntro() {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-36 bg-background border-b border-border relative overflow-hidden">
      {/* Subtle architectural brand watermark */}
      <div className="absolute -right-16 -bottom-16 w-96 h-64 opacity-[0.035] pointer-events-none select-none">
        <Image
          src="/brand/cat-head-mark.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              {t("home.introOverline")}
            </span>
            <div className="w-12 h-px bg-border" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground leading-[1.15]">
              {t("home.introHeading")}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-base md:text-lg text-muted font-body leading-relaxed">
            <p>{t("home.introBody1")}</p>
            <p>{t("home.introBody2")}</p>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 transition-colors border-b border-foreground pb-1"
              >
                {t("common.learnMore")} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesRows({ services }: { services: any[] }) {
  const { t, locale } = useLanguage();

  const serviceTranslations: Record<string, { title: string; desc: string }> = {
    "residential-construction": {
      title: t("services.residentialTitle"),
      desc: t("services.residentialDesc"),
    },
    "commercial-developments": {
      title: t("services.commercialTitle"),
      desc: t("services.commercialDesc"),
    },
    "architectural-interiors": {
      title: t("services.interiorsTitle"),
      desc: t("services.interiorsDesc"),
    },
    "structural-renovations": {
      title: t("services.renovationTitle"),
      desc: t("services.renovationDesc"),
    },
    "project-supervision": {
      title: t("services.managementTitle"),
      desc: t("services.managementDesc"),
    },
  };

  return (
    <section className="py-28 lg:py-36 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
            {t("home.servicesOverline")}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground">
            {t("home.servicesHeading")}
          </h2>
          <p className="text-base text-muted font-body leading-relaxed">
            {t("home.servicesSubheading")}
          </p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {services.map((srv, index) => {
            const tr = serviceTranslations[srv.slug];
            const title = locale === "ne" && tr?.title ? tr.title : srv.title;
            const desc = locale === "ne" && tr?.desc ? tr.desc : (srv.fullDescription || srv.shortDescription);
            const isEven = index % 2 === 1;

            return (
              <div
                key={srv.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                  isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`lg:col-span-6 bg-neutral-200 border border-border aspect-[16/10] relative overflow-hidden group ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="w-full h-full bg-neutral-900/10 flex items-center justify-center p-8 text-center transition-transform duration-500 group-hover:scale-[1.03]">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                      [{title}]
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="text-xs font-mono text-muted">0{index + 1}</span>
                  <h3 className="text-2xl md:text-3xl font-light font-heading tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="text-sm md:text-base text-muted font-body leading-relaxed">
                    {desc}
                  </p>
                  <div className="pt-4 flex items-center space-x-6">
                    <Link
                      href={`/services#${srv.slug}`}
                      className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 transition-colors border-b border-foreground pb-0.5"
                    >
                      {locale === "ne" ? "विस्तृत सेवा विवरण" : "Service Details"} &rarr;
                    </Link>
                    <Link
                      href={`/contact?service=${srv.slug}`}
                      className="text-xs uppercase tracking-[0.2em] font-medium text-muted hover:text-foreground transition-colors"
                    >
                      {locale === "ne" ? "सिधै सोधपुछ गर्नुहोस्" : "Enquire Directly"}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects({ projects }: { projects: any[] }) {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-36 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              {t("home.featuredOverline")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground">
              {t("home.featuredHeading")}
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 transition-colors border-b border-foreground pb-1 self-start md:self-auto"
          >
            {t("home.viewAllProjects")} &rarr;
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="p-12 border border-border bg-surface text-center">
            <p className="text-sm text-muted font-body">
              {t("projects.empty")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((proj) => (
              <Link
                key={proj.id}
                href={`/projects/${proj.slug}`}
                className="group block space-y-4"
              >
                <div className="aspect-[4/3] bg-neutral-200 border border-border overflow-hidden relative">
                  <div className="w-full h-full bg-neutral-900/10 flex items-center justify-center p-6 text-center group-hover:scale-[1.03] transition-transform duration-500">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                      [{proj.title}]
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted font-mono pt-1">
                  <span>{proj.category?.name || "Architectural Project"}</span>
                  <span>{proj.completionYear || "2026"}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-light font-heading text-foreground group-hover:text-neutral-700 transition-colors">
                  {proj.title}
                </h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ProcessSteps() {
  const { t, locale } = useLanguage();

  const stepsNe = [
    { step: "०१", title: "परामर्श तथा माटो परीक्षण", desc: "सटीक भूकम्पीय र संरचनात्मक आधार तयार गर्न स्थलगत निरीक्षण र माटो परीक्षण।" },
    { step: "०२", title: "वास्तुकला तथा इन्जिनियरिङ नक्सा", desc: "नेपाल भवन संहिता अनुसार विस्तृत संरचनात्मक गणना र नगर निगम स्वीकृति।" },
    { step: "०३", title: "पारदर्शी लागत तथा सम्झौता", desc: "सामग्रीको विनिर्देश, निश्चित दर र चरणबद्ध समयतालिकासहितको स्पष्ट सम्झौता।" },
    { step: "०४", title: "संरचना निर्माण तथा कङ्क्रिटिङ", desc: "प्रमाणित ५३-ग्रेड सिमेन्ट र Fe500D छडका साथ साइटमा कडा गुणस्तर नियन्त्रण।" },
    { step: "०५", title: "इन्टेरियर फिनिसिङ तथा हस्तान्तरण", desc: "अनुकूलित काठको काम, प्रकाश व्यवस्थापन र अन्तिम साँचो हस्तान्तरण।" },
  ];

  const stepsEn = [
    { step: "01", title: "Consultation & Soil Testing", desc: "Comprehensive site evaluation and calibrated geotechnical assessments." },
    { step: "02", title: "Architectural & Structural Engineering", desc: "Detailed structural calculations conforming to Nepal National Building Code." },
    { step: "03", title: "Fixed-Rate Procurement & Contracts", desc: "Transparent bills of quantities with zero hidden contingencies." },
    { step: "04", title: "Structural Casting & Superstructure", desc: "On-site quality supervision with certified 53-grade OPC cement and Fe500D steel." },
    { step: "05", title: "Turnkey Interiors & Handover", desc: "Precision custom joinery, electrical systems, and architectural handover." },
  ];

  const activeSteps = locale === "ne" ? stepsNe : stepsEn;

  return (
    <section className="py-28 lg:py-36 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
            {t("home.processOverline")}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground">
            {t("home.processHeading")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {activeSteps.map((st) => (
            <div
              key={st.step}
              className="group p-6 bg-background border border-border flex flex-col justify-between space-y-6 hover:border-foreground/20 transition-colors"
            >
              <div className="space-y-4">
                <span className="text-xs font-mono text-muted tracking-widest block border-b border-border pb-2">
                  {st.step}
                </span>
                <h3 className="text-lg font-light font-heading text-foreground">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
                  {st.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CalculatorPromo() {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-36 bg-foreground text-white border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-heading">
              {t("home.calcOverline")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-white">
              {t("home.calcHeading")}
            </h2>
            <p className="text-base text-neutral-300 font-body max-w-2xl leading-relaxed">
              {t("home.calcBody")}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/cost-calculator"
              className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-white text-black hover:bg-neutral-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {t("home.calcButton")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsightsPreview({ articles }: { articles: any[] }) {
  const { t, locale } = useLanguage();

  return (
    <section className="py-28 lg:py-36 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              {t("home.insightsOverline")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground">
              {t("nav.insights")}
            </h2>
          </div>
          <Link
            href="/insights"
            className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 transition-colors border-b border-foreground pb-1 self-start md:self-auto"
          >
            {locale === "ne" ? "सबै लेखहरू हेर्नुहोस्" : "Read All Insights"} &rarr;
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="p-12 border border-border bg-surface text-center">
            <p className="text-sm text-muted font-body">
              {locale === "ne" ? "हाल कुनै लेख प्रकाशित गरिएको छैन।" : "No articles published currently."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((art) => (
              <Link
                key={art.id}
                href={`/insights/${art.slug}`}
                className="group block space-y-4"
              >
                <div className="aspect-[16/10] bg-neutral-200 border border-border overflow-hidden relative">
                  <div className="w-full h-full bg-neutral-900/10 flex items-center justify-center p-4 text-center group-hover:scale-[1.03] transition-transform duration-500">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                      [{art.title}]
                    </span>
                  </div>
                </div>
                <div className="text-xs text-muted font-mono flex items-center space-x-2">
                  <span>{art.category?.name || "Guide"}</span>
                  <span>&bull;</span>
                  <span>{art.readingTimeMinutes} {locale === "ne" ? "मिनेट" : "min read"}</span>
                </div>
                <h3 className="text-lg font-light font-heading text-foreground group-hover:text-neutral-700 transition-colors">
                  {art.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted line-clamp-2 leading-relaxed font-body">
                  {art.excerpt}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ClosingCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-40 bg-surface relative overflow-hidden">
      {/* Subtle architectural brand watermark */}
      <div className="absolute left-1/2 -top-12 -translate-x-1/2 w-[500px] h-[300px] opacity-[0.03] pointer-events-none select-none">
        <Image
          src="/brand/cat-head-mark.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-light font-heading tracking-tight text-foreground">
          {t("home.closingHeading")}
        </h2>
        <p className="text-base md:text-lg text-muted font-body max-w-2xl mx-auto leading-relaxed">
          {t("home.closingBody")}
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
          >
            {t("nav.startProject")}
          </Link>
          <Link
            href="/cost-calculator"
            className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-transparent border border-foreground text-foreground hover:bg-foreground hover:text-white transition-colors"
          >
            {t("common.calculateCost")}
          </Link>
        </div>
      </div>
    </section>
  );
}
