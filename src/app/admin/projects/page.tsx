import { Metadata } from "next";
import { db } from "@/lib/db";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects Management | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const projects = await db.project.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      caseStudy: true,
      images: true,
    },
  });

  return (
    <div className="p-8 lg:p-12 space-y-8">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Portfolio CMS
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Projects &amp; Case Studies
          </h1>
        </div>
        <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
          {projects.length} Total Projects
        </span>
      </div>

      <div className="border border-border bg-background overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-surface border-b border-border text-muted uppercase">
            <tr>
              <th className="p-4">Project Title</th>
              <th className="p-4">Typology</th>
              <th className="p-4">Location</th>
              <th className="p-4">Year</th>
              <th className="p-4">Area</th>
              <th className="p-4">Case Study</th>
              <th className="p-4">Gallery</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((proj) => (
              <tr key={proj.id} className="hover:bg-surface/50">
                <td className="p-4 font-semibold text-foreground">
                  <Link href={`/projects/${proj.slug}`} target="_blank" className="hover:underline">
                    {proj.title}
                  </Link>
                </td>
                <td className="p-4 uppercase">{proj.category.name}</td>
                <td className="p-4 text-muted">{proj.locationArea}</td>
                <td className="p-4">{proj.completionYear}</td>
                <td className="p-4">{proj.areaValue} {proj.areaUnit}</td>
                <td className="p-4">
                  {proj.caseStudy ? (
                    <span className="text-emerald-700 font-semibold">Configured</span>
                  ) : (
                    <span className="text-muted">None</span>
                  )}
                </td>
                <td className="p-4">{proj.images.length} Photos</td>
                <td className="p-4">
                  {proj.published ? (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] uppercase font-bold">
                      Published
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 border border-neutral-300 text-[10px] uppercase font-bold">
                      Draft
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
