"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Edit2, Trash2, Eye, EyeOff, Check, AlertCircle, ExternalLink, Star } from "lucide-react";
import { ProjectFormModal } from "./ProjectFormModal";

interface ProjectCategory {
  id: string;
  name: string;
  slug: string;
}

interface ProjectImageItem {
  id?: string;
  imageUrl: string;
  altText: string;
  caption?: string | null;
  sortOrder?: number;
}

interface CaseStudyItem {
  challenge: string;
  solution: string;
  results: string;
  beforeImageUrl?: string | null;
  afterImageUrl?: string | null;
  beforeLabel: string;
  afterLabel: string;
}

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  category: ProjectCategory;
  coverImageUrl: string;
  locationArea: string;
  completionYear: number;
  areaValue: number;
  areaUnit: string;
  servicesProvided: string;
  overview: string;
  clientRequirements?: string | null;
  designPlanning?: string | null;
  executionProcess?: string | null;
  finalOutcome?: string | null;
  featured: boolean;
  published: boolean;
  images: ProjectImageItem[];
  caseStudy?: CaseStudyItem | null;
}

interface ProjectManagerProps {
  initialProjects: ProjectItem[];
  categories: ProjectCategory[];
}

export function ProjectManager({ initialProjects, categories }: ProjectManagerProps) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/admin/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error("Error refreshing projects:", err);
    }
  };

  const handleTogglePublish = async (proj: ProjectItem) => {
    setLoadingId(proj.id);
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !proj.published }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, published: !p.published } : p))
      );
      setFeedback({
        type: "success",
        msg: `Project "${proj.title}" is now ${!proj.published ? "published" : "draft"}.`,
      });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to update project status" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  const handleToggleFeatured = async (proj: ProjectItem) => {
    setLoadingId(proj.id);
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !proj.featured }),
      });

      if (!res.ok) throw new Error("Failed to update featured flag");

      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, featured: !p.featured } : p))
      );
      setFeedback({
        type: "success",
        msg: `Project "${proj.title}" featured status toggled.`,
      });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to update featured flag" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete project: "${title}"? This will delete all gallery images and case studies.`)) {
      return;
    }

    setLoadingId(id);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete project");

      setProjects((prev) => prev.filter((p) => p.id !== id));
      setFeedback({ type: "success", msg: "Project deleted successfully." });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to delete project" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Portfolio CMS
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Projects &amp; Case Studies
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
            {projects.length} Total Projects
          </span>
          <button
            onClick={() => {
              setEditingProject(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2 bg-foreground text-background text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 text-xs font-mono flex items-center gap-2 border ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600"
              : "bg-red-500/10 border-red-500/20 text-red-600"
          }`}
        >
          {feedback.type === "success" ? (
            <Check className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{feedback.msg}</span>
        </div>
      )}

      <div className="border border-border bg-background overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-surface border-b border-border text-muted uppercase">
            <tr>
              <th className="p-4 w-24">Cover</th>
              <th className="p-4">Project Title &amp; Slug</th>
              <th className="p-4">Typology</th>
              <th className="p-4">Location</th>
              <th className="p-4">Area &amp; Year</th>
              <th className="p-4 text-center">Case Study</th>
              <th className="p-4 text-center">Featured</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-8 text-center text-muted">
                  No projects in the portfolio yet. Click &quot;Add Project&quot; to begin.
                </td>
              </tr>
            ) : (
              projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    <div className="relative w-16 h-12 bg-surface border border-border overflow-hidden">
                      <Image
                        src={proj.coverImageUrl}
                        alt={proj.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      <Link
                        href={`/projects/${proj.slug}`}
                        target="_blank"
                        className="text-muted hover:text-foreground"
                        title="View Public Page"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="text-muted text-[11px] mt-0.5">/{proj.slug}</div>
                  </td>
                  <td className="p-4 uppercase">{proj.category?.name || "General"}</td>
                  <td className="p-4 text-muted">{proj.locationArea}</td>
                  <td className="p-4">
                    <div>{proj.areaValue} {proj.areaUnit}</div>
                    <div className="text-muted text-[11px]">{proj.completionYear}</div>
                  </td>
                  <td className="p-4 text-center">
                    {proj.caseStudy ? (
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px] uppercase font-bold">
                        Yes
                      </span>
                    ) : (
                      <span className="text-muted">None</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleFeatured(proj)}
                      disabled={loadingId === proj.id}
                      className={`p-1.5 border transition-colors ${
                        proj.featured
                          ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                          : "text-muted border-border hover:text-foreground"
                      }`}
                      title={proj.featured ? "Featured on Home" : "Make Featured"}
                    >
                      <Star className={`w-3.5 h-3.5 ${proj.featured ? "fill-current" : ""}`} />
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleTogglePublish(proj)}
                      disabled={loadingId === proj.id}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold border transition-colors ${
                        proj.published
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20"
                          : "bg-surface text-muted border-border hover:bg-surface/80"
                      }`}
                    >
                      {proj.published ? (
                        <>
                          <Eye className="w-3 h-3" /> Published
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Draft
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingProject(proj);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 text-muted hover:text-foreground border border-border hover:border-foreground transition-colors"
                        title="Edit Project"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(proj.id, proj.title)}
                        disabled={loadingId === proj.id}
                        className="p-1.5 text-red-500 hover:text-red-600 border border-border hover:border-red-500 transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ProjectFormModal
        isOpen={isModalOpen}
        project={editingProject}
        categories={categories}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        onSaved={fetchProjects}
      />
    </div>
  );
}
