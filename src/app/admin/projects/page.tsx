import { Metadata } from "next";
import { db } from "@/lib/db";
import { ProjectManager } from "@/components/admin/ProjectManager";

export const metadata: Metadata = {
  title: "Projects & Case Studies | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const [projects, categories] = await Promise.all([
    db.project.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        caseStudy: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    }),
    db.projectCategory.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="p-8 lg:p-12">
      <ProjectManager
        initialProjects={projects as any}
        categories={categories}
      />
    </div>
  );
}
