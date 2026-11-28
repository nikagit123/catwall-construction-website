import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getProjectBySlug, getRelatedProjects } from "@/lib/data/projects";
import { Lightbox } from "@/components/projects/Lightbox";
import { BeforeAfter } from "@/components/projects/BeforeAfter";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 3600;

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found | CATWALL" };

  return {
    title: `${project.title} | CATWALL Portfolio`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  const related = await getRelatedProjects(project.categoryId, project.id);

  let servicesList: string[] = [];
  try {
    servicesList = JSON.parse(project.servicesProvided || "[]");
  } catch {
    servicesList = [];
  }

  return (
    <article className="w-full">
      {/* 1. Full-Width Hero Masthead with Metadata */}
      <header className="py-24 lg:py-32 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-xs font-mono text-muted uppercase tracking-widest">
              <Link href="/projects" className="hover:text-foreground transition-colors">
                Portfolio
              </Link>
              <span>/</span>
              <span>{project.category.name}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.1]">
              {project.title}
            </h1>
          </div>

          {/* Project Spec Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border/80 text-xs font-mono">
            <div>
              <span className="text-muted block uppercase tracking-wider">Location</span>
              <span className="text-foreground font-medium text-sm mt-1 block">
                {project.locationArea}
              </span>
            </div>
            <div>
              <span className="text-muted block uppercase tracking-wider">Completion Year</span>
              <span className="text-foreground font-medium text-sm mt-1 block">
                {project.completionYear}
              </span>
            </div>
            <div>
              <span className="text-muted block uppercase tracking-wider">Floor Area</span>
              <span className="text-foreground font-medium text-sm mt-1 block">
                {project.areaValue} {project.areaUnit}
              </span>
            </div>
            <div>
              <span className="text-muted block uppercase tracking-wider">Typology</span>
              <span className="text-foreground font-medium text-sm mt-1 block">
                {project.category.name}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Executive Overview & Scope */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                PROJECT OVERVIEW
              </span>
              <h2 className="text-2xl md:text-3xl font-light font-heading tracking-tight text-foreground">
                Architectural Intent &amp; Spatial Organization
              </h2>
              <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-5 p-8 border border-border bg-surface space-y-6">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground">
                Turnkey Services Provided
              </h3>
              <ul className="space-y-3">
                {servicesList.map((srv, idx) => (
                  <li key={idx} className="flex items-start text-xs sm:text-sm text-foreground/80 font-body">
                    <span className="inline-block w-1.5 h-1.5 bg-foreground mt-2 mr-3 flex-shrink-0" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deep-Dive Phases: Client Brief, Design & Planning, Execution & Structural Milestones, Final Outcome */}
      <section className="py-20 lg:py-28 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
              EXECUTION CHRONOLOGY
            </span>
            <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
              Delivery Milestones &amp; Methodologies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {project.clientRequirements && (
              <div className="p-8 border border-border bg-background space-y-3">
                <span className="text-xs font-mono text-muted uppercase">Phase 01 // Brief</span>
                <h3 className="text-xl font-normal font-heading text-foreground">
                  Client Brief &amp; Spatial Goals
                </h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.clientRequirements}
                </p>
              </div>
            )}

            {project.designPlanning && (
              <div className="p-8 border border-border bg-background space-y-3">
                <span className="text-xs font-mono text-muted uppercase">Phase 02 // Engineering</span>
                <h3 className="text-xl font-normal font-heading text-foreground">
                  Design &amp; Structural Planning
                </h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.designPlanning}
                </p>
              </div>
            )}

            {project.executionProcess && (
              <div className="p-8 border border-border bg-background space-y-3">
                <span className="text-xs font-mono text-muted uppercase">Phase 03 // Execution</span>
                <h3 className="text-xl font-normal font-heading text-foreground">
                  Structural Milestones &amp; Finishing
                </h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.executionProcess}
                </p>
              </div>
            )}

            {project.finalOutcome && (
              <div className="p-8 border border-border bg-background space-y-3">
                <span className="text-xs font-mono text-muted uppercase">Phase 04 // Handover</span>
                <h3 className="text-xl font-normal font-heading text-foreground">
                  Final Quality Verification &amp; Delivery
                </h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.finalOutcome}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Integrated Case Study & Before/After Slider */}
      {project.caseStudy && (
        <section className="py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                CASE STUDY ANALYSIS
              </span>
              <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
                Engineered Solutions &amp; Outcomes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-border bg-surface space-y-3">
                <span className="text-xs font-mono text-muted uppercase">01 // The Challenge</span>
                <h3 className="text-lg font-normal font-heading text-foreground">Site &amp; Structural Conditions</h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </div>
              <div className="p-8 border border-border bg-surface space-y-3">
                <span className="text-xs font-mono text-muted uppercase">02 // The Solution</span>
                <h3 className="text-lg font-normal font-heading text-foreground">Engineered Innovation</h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>
              <div className="p-8 border border-border bg-surface space-y-3">
                <span className="text-xs font-mono text-muted uppercase">03 // The Outcome</span>
                <h3 className="text-lg font-normal font-heading text-foreground">Measurable Results</h3>
                <p className="text-sm text-muted font-body leading-relaxed">
                  {project.caseStudy.results}
                </p>
              </div>
            </div>

            {/* Before / After Slider if assets are provided */}
            {project.caseStudy.beforeImageUrl && project.caseStudy.afterImageUrl && (
              <div className="pt-8 space-y-4 max-w-4xl mx-auto">
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground text-center">
                  Transformation Slider
                </h3>
                <BeforeAfter
                  beforeImageUrl={project.caseStudy.beforeImageUrl}
                  afterImageUrl={project.caseStudy.afterImageUrl}
                  beforeLabel={project.caseStudy.beforeLabel}
                  afterLabel={project.caseStudy.afterLabel}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Gallery Lightbox */}
      {project.images && project.images.length > 0 && (
        <section className="py-24 bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                PROJECT GALLERY
              </span>
              <h2 className="text-3xl md:text-4xl font-light font-heading tracking-tight text-foreground">
                Architectural Photography
              </h2>
            </div>
            <Lightbox images={project.images} />
          </div>
        </section>
      )}

      {/* 6. Related Projects in the same category */}
      {related.length > 0 && (
        <section className="py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
            <div className="flex items-end justify-between">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
                  RELATED WORKS
                </span>
                <h2 className="text-2xl md:text-3xl font-light font-heading tracking-tight text-foreground">
                  More in {project.category.name}
                </h2>
              </div>
              <Link
                href={`/projects?category=${project.category.slug}`}
                className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-neutral-600 border-b border-foreground pb-0.5"
              >
                View Category &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="group block space-y-3"
                >
                  <div className="aspect-[4/3] bg-neutral-200 border border-border overflow-hidden relative">
                    <div className="w-full h-full bg-neutral-900/10 flex items-center justify-center p-4 text-center group-hover:scale-[1.02] transition-transform duration-500">
                      <span className="text-xs uppercase tracking-[0.2em] text-muted font-heading">
                        [PROJECT: {rel.title}]
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-muted">
                    <span>{rel.completionYear}</span> &bull; <span>{rel.locationArea}</span>
                  </div>
                  <h3 className="text-lg font-light font-heading text-foreground group-hover:text-neutral-700 transition-colors">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Service Enquiry CTA */}
      <section className="py-24 bg-surface text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-light font-heading text-foreground">
            Commission a Project Like This
          </h2>
          <p className="text-sm md:text-base text-muted font-body leading-relaxed">
            From initial site consultation and engineering formulation to turnkey delivery, we build enduring spaces.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href={`/contact?from=project&title=${encodeURIComponent(project.title)}`}
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
            >
              Enquire for Similar Project
            </Link>
            <Link
              href="/cost-calculator"
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-transparent border border-foreground text-foreground hover:bg-foreground hover:text-white transition-colors"
            >
              Estimate Project Cost
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
