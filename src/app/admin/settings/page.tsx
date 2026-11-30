import { Metadata } from "next";
import { db } from "@/lib/db";
import { HeroSlideManager } from "@/components/admin/HeroSlideManager";
import { SiteSettingsManager } from "@/components/admin/SiteSettingsManager";

export const metadata: Metadata = {
  title: "Settings & Hero Slides | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const [settings, heroSlides] = await Promise.all([
    db.setting.findUnique({ where: { id: "global" } }),
    db.heroSlide.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div className="p-8 lg:p-12 space-y-12">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Configuration
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Site Settings &amp; Hero Carousel
          </h1>
        </div>
        <div className="text-xs font-mono text-muted">Global Scope</div>
      </div>

      {/* Global Business Information Form */}
      <SiteSettingsManager initialSettings={settings} />

      {/* Hero Slides Management */}
      <HeroSlideManager initialSlides={heroSlides} />
    </div>
  );
}
