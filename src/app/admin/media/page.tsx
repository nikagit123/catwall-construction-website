import { Metadata } from "next";
import { db } from "@/lib/db";
import { MediaDashboard } from "@/components/admin/MediaDashboard";

export const metadata: Metadata = {
  title: "Media Library | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminMediaPage() {
  const media = await db.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 lg:p-12 space-y-8 max-w-7xl mx-auto">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Asset Repository
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Media Library &amp; Alt Text Manager
          </h1>
        </div>
        <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
          {media.length} Uploaded Assets
        </span>
      </div>

      {/* Full Media Dashboard with Drag & Drop, Filters, Grid/List & Previews */}
      <MediaDashboard initialMedia={media as any} />
    </div>
  );
}

