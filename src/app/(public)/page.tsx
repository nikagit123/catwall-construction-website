import { Metadata } from "next";
import {
  getHeroSlides,
  getServices,
  getFeaturedProjects,
  getLatestArticles,
} from "@/lib/data/site";
import { Hero } from "@/components/home/Hero";
import {
  BrandIntro,
  ServicesRows,
  FeaturedProjects,
  ProcessSteps,
  CalculatorPromo,
  InsightsPreview,
  ClosingCTA,
  StudioLocation,
} from "@/components/home/HomeSections";

export const revalidate = 3600; // ISR 1 hour

export const metadata: Metadata = {
  title: "CATWALL | Construction & Interiors Nepal",
  description:
    "Bespoke residential construction, commercial landmarks, and architectural interiors in Nepal. Building Spaces. Creating Legacies.",
};

export default async function HomePage() {
  const [slides, services, projects, articles] = await Promise.all([
    getHeroSlides(),
    getServices(),
    getFeaturedProjects(),
    getLatestArticles(),
  ]);

  return (
    <div className="w-full">
      {/* 1. Hero Carousel */}
      <Hero slides={slides} />

      {/* 2. Brand Introduction */}
      <BrandIntro />

      {/* 3. Core Capabilities Overview */}
      <ServicesRows services={services} />

      {/* 4. Featured Portfolio Projects */}
      <FeaturedProjects projects={projects} />

      {/* 5. Our Structured Delivery Approach */}
      <ProcessSteps />

      {/* 6. Transparent Cost Estimation Promo */}
      <CalculatorPromo />

      {/* 7. Architectural Insights Preview */}
      <InsightsPreview articles={articles} />

      {/* 8. Closing Call-To-Action */}
      <ClosingCTA />

      {/* 9. Studio & Office Location Map */}
      <StudioLocation />
    </div>
  );
}
