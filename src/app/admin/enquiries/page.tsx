import { Metadata } from "next";
import { db } from "@/lib/db";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client Enquiries | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminEnquiriesPage() {
  const enquiries = await db.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      province: true,
      district: true,
    },
  });

  return (
    <div className="p-8 lg:p-12 space-y-8" data-testid="admin-enquiries-screen">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            CRM Pipeline
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Client Enquiries &amp; Leads
          </h1>
        </div>
        <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
          {enquiries.length} Total Leads
        </span>
      </div>

      {enquiries.length === 0 ? (
        <div className="p-12 bg-background border border-border text-center text-xs text-muted font-mono">
          No customer enquiries recorded yet.
        </div>
      ) : (
        <div className="border border-border bg-background overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-surface border-b border-border text-muted uppercase">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Client</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Typology</th>
                <th className="p-4">Location</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {enquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-surface/50">
                  <td className="p-4 font-semibold text-foreground">{enq.referenceNumber}</td>
                  <td className="p-4 font-medium text-foreground">{enq.fullName}</td>
                  <td className="p-4 text-muted">
                    <div>{enq.phone}</div>
                    <div>{enq.email}</div>
                  </td>
                  <td className="p-4 uppercase">{enq.projectType}</td>
                  <td className="p-4">{enq.locationArea}</td>
                  <td className="p-4 max-w-xs truncate text-muted">{enq.description}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-surface border border-border text-[10px] uppercase font-bold text-foreground">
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
  );
}
