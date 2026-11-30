"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Image as ImageIcon, Loader2, Plus, Trash2 } from "lucide-react";
import { MediaPicker } from "./MediaPicker";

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

interface ProjectFormModalProps {
  project?: ProjectItem | null;
  categories: ProjectCategory[];
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function ProjectFormModal({
  project,
  categories,
  isOpen,
  onClose,
  onSaved,
}: ProjectFormModalProps) {
  const [formData, setFormData] = useState({
    title: project?.title || "",
    slug: project?.slug || "",
    categoryId: project?.categoryId || (categories[0]?.id || ""),
    coverImageUrl: project?.coverImageUrl || "",
    locationArea: project?.locationArea || "Kathmandu Valley",
    completionYear: project?.completionYear || new Date().getFullYear(),
    areaValue: project?.areaValue || 1500,
    areaUnit: project?.areaUnit || "sq ft",
    servicesProvided: project?.servicesProvided
      ? Array.isArray(JSON.parse(project.servicesProvided || "[]"))
        ? JSON.parse(project.servicesProvided).join(", ")
        : ""
      : "Architecture, Turnkey Construction, Interior Fitout",
    overview: project?.overview || "",
    clientRequirements: project?.clientRequirements || "",
    designPlanning: project?.designPlanning || "",
    executionProcess: project?.executionProcess || "",
    finalOutcome: project?.finalOutcome || "",
    featured: project?.featured ?? false,
    published: project?.published ?? true,
    gallery: project?.images
      ? project.images.map((img) => ({
          imageUrl: img.imageUrl,
          altText: img.altText,
          caption: img.caption || "",
        }))
      : [] as { imageUrl: string; altText: string; caption?: string }[],
    caseStudy: {
      challenge: project?.caseStudy?.challenge || "",
      solution: project?.caseStudy?.solution || "",
      results: project?.caseStudy?.results || "",
      beforeImageUrl: project?.caseStudy?.beforeImageUrl || "",
      afterImageUrl: project?.caseStudy?.afterImageUrl || "",
      beforeLabel: project?.caseStudy?.beforeLabel || "Before",
      afterLabel: project?.caseStudy?.afterLabel || "After",
    },
  });

  const [activeTab, setActiveTab] = useState<"general" | "gallery" | "casestudy">("general");
  const [mediaTarget, setMediaTarget] = useState<"cover" | "gallery" | "before" | "after" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTitleChange = (newTitle: string) => {
    if (!project) {
      const generatedSlug = newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setFormData((prev) => ({ ...prev, title: newTitle, slug: generatedSlug }));
    } else {
      setFormData((prev) => ({ ...prev, title: newTitle }));
    }
  };

  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const servicesArray = formData.servicesProvided
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean);

      const payload = {
        ...formData,
        servicesProvided: servicesArray,
        areaValue: parseFloat(String(formData.areaValue)),
        completionYear: parseInt(String(formData.completionYear), 10),
      };

      const url = project ? `/api/admin/projects/${project.id}` : "/api/admin/projects";
      const method = project ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save project");
      }

      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-background border border-border w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
              Portfolio CRUD
            </span>
            <h2 className="text-xl font-heading font-medium text-foreground tracking-tight">
              {project ? `Edit: ${project.title}` : "Create New Project"}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-muted hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border bg-surface text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab("general")}
            className={`px-6 py-3 uppercase tracking-wider font-semibold border-b-2 transition-colors ${
              activeTab === "general"
                ? "border-foreground text-foreground bg-background"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            General &amp; Specifications
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`px-6 py-3 uppercase tracking-wider font-semibold border-b-2 transition-colors ${
              activeTab === "gallery"
                ? "border-foreground text-foreground bg-background"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Gallery ({formData.gallery.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("casestudy")}
            className={`px-6 py-3 uppercase tracking-wider font-semibold border-b-2 transition-colors ${
              activeTab === "casestudy"
                ? "border-foreground text-foreground bg-background"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Case Study &amp; Before/After
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col overflow-hidden text-xs font-mono">
          <div className="p-6 overflow-y-auto space-y-6 flex-grow">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 text-xs">
                {error}
              </div>
            )}

            {/* TAB 1: GENERAL */}
            {activeTab === "general" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="e.g. Sanepa Contemporary Residence"
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">URL Slug *</label>
                    <input
                      type="text"
                      required
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Typology / Category *</label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Location Area *</label>
                    <input
                      type="text"
                      required
                      value={formData.locationArea}
                      onChange={(e) => setFormData({ ...formData, locationArea: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Completion Year *</label>
                    <input
                      type="number"
                      required
                      value={formData.completionYear}
                      onChange={(e) => setFormData({ ...formData, completionYear: parseInt(e.target.value, 10) || 2024 })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                </div>

                {/* Area & Services */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Built-up Area Value *</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={formData.areaValue}
                      onChange={(e) => setFormData({ ...formData, areaValue: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Area Unit *</label>
                    <input
                      type="text"
                      value={formData.areaUnit}
                      onChange={(e) => setFormData({ ...formData, areaUnit: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-muted block uppercase tracking-wider">Services (comma separated)</label>
                    <input
                      type="text"
                      value={formData.servicesProvided}
                      onChange={(e) => setFormData({ ...formData, servicesProvided: e.target.value })}
                      placeholder="e.g. Architecture, Turnkey, Interiors"
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>
                </div>

                {/* Cover Image */}
                <div className="space-y-2">
                  <label className="text-muted block uppercase tracking-wider">Project Cover Image *</label>
                  <div className="flex gap-4 items-start">
                    <div className="relative w-40 h-24 bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                      {formData.coverImageUrl ? (
                        <Image src={formData.coverImageUrl} alt="Cover" fill className="object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-muted" />
                      )}
                    </div>
                    <div className="space-y-2 flex-grow">
                      <input
                        type="text"
                        required
                        placeholder="Image URL or pick from library"
                        value={formData.coverImageUrl}
                        onChange={(e) => setFormData({ ...formData, coverImageUrl: e.target.value })}
                        className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => setMediaTarget("cover")}
                        className="px-3 py-1.5 bg-foreground text-background font-mono text-[11px] uppercase tracking-wider hover:opacity-90 transition-opacity"
                      >
                        Browse Media Library
                      </button>
                    </div>
                  </div>
                </div>

                {/* Overview */}
                <div className="space-y-1">
                  <label className="text-muted block uppercase tracking-wider">Project Overview *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.overview}
                    onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                    className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    placeholder="Comprehensive architectural narrative and scope description..."
                  />
                </div>

                {/* Detailed Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Client Requirements</label>
                    <textarea
                      rows={3}
                      value={formData.clientRequirements}
                      onChange={(e) => setFormData({ ...formData, clientRequirements: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Design &amp; Planning</label>
                    <textarea
                      rows={3}
                      value={formData.designPlanning}
                      onChange={(e) => setFormData({ ...formData, designPlanning: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Execution Process</label>
                    <textarea
                      rows={3}
                      value={formData.executionProcess}
                      onChange={(e) => setFormData({ ...formData, executionProcess: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Final Outcome</label>
                    <textarea
                      rows={3}
                      value={formData.finalOutcome}
                      onChange={(e) => setFormData({ ...formData, finalOutcome: e.target.value })}
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>
                </div>

                {/* Flags */}
                <div className="flex gap-8 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                      className="w-4 h-4 rounded border-border"
                    />
                    <span className="uppercase tracking-wider text-foreground font-semibold">
                      Published (Public)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-4 h-4 rounded border-border"
                    />
                    <span className="uppercase tracking-wider text-foreground font-semibold">
                      Featured On Homepage
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* TAB 2: GALLERY */}
            {activeTab === "gallery" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                      High-Resolution Project Gallery
                    </h3>
                    <p className="text-muted text-[11px] mt-0.5">
                      Add photos to be displayed in the lightbox grid.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMediaTarget("gallery")}
                    className="px-4 py-2 bg-foreground text-background text-xs uppercase tracking-wider flex items-center gap-2 hover:opacity-90"
                  >
                    <Plus className="w-4 h-4" /> Add Photos From Library
                  </button>
                </div>

                {formData.gallery.length === 0 ? (
                  <div className="p-8 border border-dashed border-border text-center text-muted">
                    No gallery images added yet. Click &quot;Add Photos From Library&quot;.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {formData.gallery.map((img, idx) => (
                      <div key={idx} className="border border-border bg-surface p-2 space-y-2 relative group">
                        <div className="relative aspect-video bg-background border border-border overflow-hidden">
                          <Image src={img.imageUrl} alt={img.altText || "Gallery"} fill className="object-cover" />
                        </div>
                        <input
                          type="text"
                          placeholder="Caption (optional)"
                          value={img.caption || ""}
                          onChange={(e) => {
                            const newGal = [...formData.gallery];
                            newGal[idx].caption = e.target.value;
                            setFormData({ ...formData, gallery: newGal });
                          }}
                          className="w-full px-2 py-1 bg-background border border-border text-[11px]"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(idx)}
                          className="absolute top-3 right-3 p-1.5 bg-black/80 text-white hover:bg-red-600 transition-colors"
                          title="Remove image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: CASE STUDY & BEFORE/AFTER */}
            {activeTab === "casestudy" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    In-Depth Case Study
                  </h3>
                  <p className="text-muted text-[11px] mt-0.5">
                    Engineering challenges, architectural solutions, and client outcomes.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">The Architectural Challenge</label>
                    <textarea
                      rows={3}
                      value={formData.caseStudy.challenge}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          caseStudy: { ...formData.caseStudy, challenge: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">The Engineering &amp; Design Solution</label>
                    <textarea
                      rows={3}
                      value={formData.caseStudy.solution}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          caseStudy: { ...formData.caseStudy, solution: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-muted block uppercase tracking-wider">Measured Results &amp; Value</label>
                    <textarea
                      rows={2}
                      value={formData.caseStudy.results}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          caseStudy: { ...formData.caseStudy, results: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>
                </div>

                {/* Before & After Interactive Slider Pair */}
                <div className="pt-4 border-t border-border space-y-4">
                  <h4 className="text-xs uppercase font-semibold text-foreground tracking-wider">
                    Before &amp; After Comparison Images
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Before Image */}
                    <div className="space-y-2">
                      <label className="text-muted block uppercase tracking-wider">Before Image</label>
                      <div className="relative aspect-video bg-surface border border-border flex items-center justify-center overflow-hidden">
                        {formData.caseStudy.beforeImageUrl ? (
                          <Image src={formData.caseStudy.beforeImageUrl} alt="Before" fill className="object-cover" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-muted" />
                        )}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Before image URL"
                          value={formData.caseStudy.beforeImageUrl}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              caseStudy: { ...formData.caseStudy, beforeImageUrl: e.target.value },
                            })
                          }
                          className="w-full px-2 py-1.5 bg-surface border border-border text-[11px]"
                        />
                        <button
                          type="button"
                          onClick={() => setMediaTarget("before")}
                          className="px-2 py-1 bg-foreground text-background text-[10px] uppercase whitespace-nowrap"
                        >
                          Pick
                        </button>
                      </div>
                    </div>

                    {/* After Image */}
                    <div className="space-y-2">
                      <label className="text-muted block uppercase tracking-wider">After Image</label>
                      <div className="relative aspect-video bg-surface border border-border flex items-center justify-center overflow-hidden">
                        {formData.caseStudy.afterImageUrl ? (
                          <Image src={formData.caseStudy.afterImageUrl} alt="After" fill className="object-cover" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-muted" />
                        )}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="After image URL"
                          value={formData.caseStudy.afterImageUrl}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              caseStudy: { ...formData.caseStudy, afterImageUrl: e.target.value },
                            })
                          }
                          className="w-full px-2 py-1.5 bg-surface border border-border text-[11px]"
                        />
                        <button
                          type="button"
                          onClick={() => setMediaTarget("after")}
                          className="px-2 py-1 bg-foreground text-background text-[10px] uppercase whitespace-nowrap"
                        >
                          Pick
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border flex justify-end gap-3 bg-surface">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border text-muted hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-foreground text-background flex items-center gap-2 hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {project ? "Update Project" : "Publish Project"}
            </button>
          </div>
        </form>
      </div>

      {/* Media Picker Integration */}
      <MediaPicker
        isOpen={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        multiple={mediaTarget === "gallery"}
        onSelect={(selected) => {
          const urls = Array.isArray(selected) ? selected : [selected];
          if (urls.length === 0 || !urls[0]) {
            setMediaTarget(null);
            return;
          }

          if (mediaTarget === "cover") {
            setFormData((prev) => ({ ...prev, coverImageUrl: urls[0] }));
          } else if (mediaTarget === "gallery") {
            const newImages = urls.map((url: string, idx: number) => ({
              imageUrl: url,
              altText: `${formData.title} Image ${formData.gallery.length + idx + 1}`,
              caption: "",
            }));
            setFormData((prev) => ({
              ...prev,
              gallery: [...prev.gallery, ...newImages],
            }));
          } else if (mediaTarget === "before") {
            setFormData((prev) => ({
              ...prev,
              caseStudy: { ...prev.caseStudy, beforeImageUrl: urls[0] },
            }));
          } else if (mediaTarget === "after") {
            setFormData((prev) => ({
              ...prev,
              caseStudy: { ...prev.caseStudy, afterImageUrl: urls[0] },
            }));
          }
          setMediaTarget(null);
        }}
      />
    </div>
  );
}
