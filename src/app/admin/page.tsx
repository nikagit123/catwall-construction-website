import { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { Inbox, FolderKanban, DollarSign, FileText, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard | CATWALL Operations",
};

export const revalidate = 0; // Dynamic admin screen

export default async function AdminDashboardPage() {
  const [enquiryCount, projectCount, blogCount, latestEnquiries] = await Promise.all([
    db.enquiry.count(),
    db.project.count(),
    db.article.count(),
    db.enquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="p-8 lg:p-12 space-y-10">
      {/* Header */}
      <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            CATWALL &bull; Nepal
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Executive Operations Dashboard
          </h1>
        </div>
        <div className="text-xs font-mono text-muted">
          Database: SQLite (dev.db) &bull; Verified
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          href="/admin/enquiries"
          className="p-6 bg-background border border-border hover:border-foreground transition-colors space-y-3 block"
        >
          <div className="flex items-center justify-between text-muted">
            <Inbox className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <span className="text-3xl font-mono font-medium text-foreground">{enquiryCount}</span>
            <span className="text-xs font-mono uppercase tracking-wider text-muted block mt-1">
              Customer Enquiries
            </span>
          </div>
        </Link>

        <Link
          href="/admin/projects"
          className="p-6 bg-background border border-border hover:border-foreground transition-colors space-y-3 block"
        >
          <div className="flex items-center justify-between text-muted">
            <FolderKanban className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <span className="text-3xl font-mono font-medium text-foreground">{projectCount}</span>
            <span className="text-xs font-mono uppercase tracking-wider text-muted block mt-1">
              Portfolio Projects
            </span>
          </div>
        </Link>

        <Link
          href="/admin/pricing"
          className="p-6 bg-background border border-border hover:border-foreground transition-colors space-y-3 block"
        >
          <div className="flex items-center justify-between text-muted">
            <DollarSign className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <span className="text-3xl font-mono font-medium text-foreground">Safe Fallback</span>
            <span className="text-xs font-mono uppercase tracking-wider text-muted block mt-1">
              Pricing Matrices
            </span>
          </div>
        </Link>

        <Link
          href="/admin/blog"
          className="p-6 bg-background border border-border hover:border-foreground transition-colors space-y-3 block"
        >
          <div className="flex items-center justify-between text-muted">
            <FileText className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <span className="text-3xl font-mono font-medium text-foreground">{blogCount}</span>
            <span className="text-xs font-mono uppercase tracking-wider text-muted block mt-1">
              Published Articles
            </span>
          </div>
        </Link>
      </div>

      {/* Latest Enquiries Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-medium text-foreground">
            Recent Client Enquiries
          </h2>
          <Link
            href="/admin/enquiries"
            className="text-xs font-mono text-muted hover:text-foreground underline"
          >
            View All ({enquiryCount}) &rarr;
          </Link>
        </div>

        {latestEnquiries.length === 0 ? (
          <div className="p-8 bg-background border border-border text-center text-xs text-muted font-mono">
            No customer enquiries recorded yet.
          </div>
        ) : (
          <div className="border border-border bg-background overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-surface border-b border-border text-muted uppercase">
                <tr>
                  <th className="p-4">Reference</th>
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Phone / Email</th>
                  <th className="p-4">Typology</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {latestEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-surface/50">
                    <td className="p-4 font-semibold text-foreground">{enq.referenceNumber}</td>
                    <td className="p-4 text-foreground">{enq.fullName}</td>
                    <td className="p-4 text-muted">
                      <div>{enq.phone}</div>
                      <div>{enq.email}</div>
                    </td>
                    <td className="p-4 uppercase">{enq.projectType}</td>
                    <td className="p-4">{enq.locationArea}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-surface border border-border text-[10px] uppercase font-bold text-foreground">
                        {enq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
