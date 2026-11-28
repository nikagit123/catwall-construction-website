import { Metadata } from "next";
import { db } from "@/lib/db";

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
    <div className="p-8 lg:p-12 space-y-10">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Configuration
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Site Settings &amp; Hero Slides
          </h1>
        </div>
        <div className="text-xs font-mono text-muted">Global Scope</div>
      </div>

      {/* Global Business Information */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Brand &amp; Contact Metadata
        </h2>
        <div className="p-6 bg-background border border-border grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
          <div>
            <span className="text-muted block uppercase">Business Name:</span>
            <span className="text-foreground font-semibold mt-1 block">{settings?.businessName}</span>
          </div>
          <div>
            <span className="text-muted block uppercase">Tagline:</span>
            <span className="text-foreground font-semibold mt-1 block">{settings?.tagline}</span>
          </div>
          <div>
            <span className="text-muted block uppercase">Official Phone:</span>
            <span className="text-foreground font-semibold mt-1 block">+977 9824000053</span>
          </div>
          <div>
            <span className="text-muted block uppercase">WhatsApp Direct Line:</span>
            <span className="text-foreground font-semibold mt-1 block">+977 9824000053</span>
          </div>
          <div>
            <span className="text-muted block uppercase">Notification Email:</span>
            <span className="text-foreground font-semibold mt-1 block">{settings?.email}</span>
          </div>
          <div>
            <span className="text-muted block uppercase">Office Address:</span>
            <span className="text-foreground font-semibold mt-1 block">{settings?.officeAddress}</span>
          </div>
        </div>
      </div>

      {/* Hero Slides */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Homepage Hero Carousel Slides
        </h2>
        <div className="border border-border bg-background overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-surface border-b border-border text-muted uppercase">
              <tr>
                <th className="p-4">Sort</th>
                <th className="p-4">Headline</th>
                <th className="p-4">Subtitle</th>
                <th className="p-4">Primary CTA</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {heroSlides.map((slide) => (
                <tr key={slide.id} className="hover:bg-surface/50">
                  <td className="p-4 font-bold">{slide.sortOrder}</td>
                  <td className="p-4 font-semibold text-foreground">{slide.headline}</td>
                  <td className="p-4 text-muted">{slide.subtitle}</td>
                  <td className="p-4">{slide.ctaPrimaryText} ({slide.ctaPrimaryLink})</td>
                  <td className="p-4">
                    {slide.isActive ? (
                      <span className="text-emerald-700 font-semibold">Active</span>
                    ) : (
                      <span className="text-muted">Inactive</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
