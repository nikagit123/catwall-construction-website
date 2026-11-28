import { db } from "@/lib/db";

export async function getProjectCategories() {
  try {
    return await db.projectCategory.findMany({
      orderBy: { name: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch project categories:", error);
    return [];
  }
}

export async function getProjects(categorySlug?: string) {
  try {
    const where: any = { published: true };
    if (categorySlug && categorySlug !== "all") {
      where.category = { slug: categorySlug };
    }

    return await db.project.findMany({
      where,
      include: {
        category: true,
        district: true,
      },
      orderBy: { completionYear: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    return await db.project.findUnique({
      where: { slug },
      include: {
        category: true,
        district: true,
        province: true,
        images: {
          orderBy: { sortOrder: "asc" },
        },
        caseStudy: true,
      },
    });
  } catch (error) {
    console.error(`Failed to fetch project by slug ${slug}:`, error);
    return null;
  }
}

export async function getRelatedProjects(categoryId: string, excludeId: string) {
  try {
    return await db.project.findMany({
      where: {
        published: true,
        categoryId,
        id: { not: excludeId },
      },
      include: {
        category: true,
        district: true,
      },
      take: 3,
      orderBy: { completionYear: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch related projects:", error);
    return [];
  }
}
