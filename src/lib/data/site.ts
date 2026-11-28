import { db } from "@/lib/db";

export async function getHeroSlides() {
  try {
    return await db.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch hero slides:", error);
    return [];
  }
}

export async function getServices() {
  try {
    return await db.service.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch services:", error);
    return [];
  }
}

export async function getServiceBySlug(slug: string) {
  try {
    return await db.service.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error(`Failed to fetch service with slug ${slug}:`, error);
    return null;
  }
}

export async function getGlobalSettings() {
  try {
    return await db.setting.findUnique({
      where: { id: "global" },
    });
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return null;
  }
}

export async function getFeaturedProjects() {
  try {
    return await db.project.findMany({
      where: { published: true, featured: true },
      include: {
        category: true,
        district: true,
      },
      take: 4,
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch featured projects:", error);
    return [];
  }
}

export async function getLatestArticles() {
  try {
    return await db.article.findMany({
      where: { published: true },
      include: {
        category: true,
      },
      take: 3,
      orderBy: { publishedAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch latest articles:", error);
    return [];
  }
}
