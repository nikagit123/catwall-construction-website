"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Image as ImageIcon, Loader2 } from "lucide-react";
import { MediaPicker } from "./MediaPicker";

interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  coverImageUrl: string;
  excerpt: string;
  content: string;
  readingTimeMinutes: number;
  seoTitle?: string | null;
  seoDescription?: string | null;
  published: boolean;
}

interface ArticleFormModalProps {
  article?: ArticleItem | null;
  categories: BlogCategory[];
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function ArticleFormModal({
  article,
  categories,
  isOpen,
  onClose,
  onSaved,
}: ArticleFormModalProps) {
  const [formData, setFormData] = useState({
    title: article?.title || "",
    slug: article?.slug || "",
    categoryId: article?.categoryId || (categories[0]?.id || ""),
    coverImageUrl: article?.coverImageUrl || "",
    excerpt: article?.excerpt || "",
    content: article?.content || "",
    readingTimeMinutes: article?.readingTimeMinutes || 5,
    seoTitle: article?.seoTitle || "",
    seoDescription: article?.seoDescription || "",
    published: article?.published ?? true,
  });

  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTitleChange = (newTitle: string) => {
    if (!article) {
      const generatedSlug = newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setFormData((prev) => ({
        ...prev,
        title: newTitle,
        slug: generatedSlug,
        seoTitle: newTitle,
      }));
    } else {
      setFormData((prev) => ({ ...prev, title: newTitle }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const url = article ? `/api/admin/articles/${article.id}` : "/api/admin/articles";
      const method = article ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save article");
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
      <div className="bg-background border border-border w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
              Insights &amp; Journal CMS
            </span>
            <h2 className="text-xl font-heading font-medium text-foreground tracking-tight">
              {article ? `Edit Article: ${article.title}` : "Write New Article"}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-muted hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col overflow-hidden text-xs font-mono">
          <div className="p-6 overflow-y-auto space-y-5 flex-grow">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 text-xs">
                {error}
              </div>
            )}

            {/* Title & Slug */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-muted block uppercase tracking-wider">Article Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Modern Earthquake-Resilient Engineering"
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

            {/* Category & Read Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-muted block uppercase tracking-wider">Category *</label>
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
                <label className="text-muted block uppercase tracking-wider">Estimated Read Time (Minutes)</label>
                <input
                  type="number"
                  min={1}
                  value={formData.readingTimeMinutes}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      readingTimeMinutes: parseInt(e.target.value, 10) || 5,
                    })
                  }
                  className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                />
              </div>
            </div>

            {/* Cover Image */}
            <div className="space-y-2">
              <label className="text-muted block uppercase tracking-wider">Cover Image *</label>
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
                    onClick={() => setIsMediaPickerOpen(true)}
                    className="px-3 py-1.5 bg-foreground text-background font-mono text-[11px] uppercase tracking-wider hover:opacity-90"
                  >
                    Browse Media Library
                  </button>
                </div>
              </div>
            </div>

            {/* Excerpt */}
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">Excerpt (Summary) *</label>
              <textarea
                rows={2}
                required
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
                placeholder="A short, compelling summary of the article..."
              />
            </div>

            {/* Full Content */}
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">Article Content * (Markdown / Structured Text)</label>
              <textarea
                rows={10}
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground font-mono leading-relaxed resize-none"
                placeholder="Write the architectural insights, engineering methods, material specifications, and conclusions..."
              />
            </div>

            {/* SEO Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
              <div className="space-y-1">
                <label className="text-muted block uppercase tracking-wider">SEO Meta Title</label>
                <input
                  type="text"
                  value={formData.seoTitle}
                  onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                  className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                />
              </div>
              <div className="space-y-1">
                <label className="text-muted block uppercase tracking-wider">SEO Meta Description</label>
                <input
                  type="text"
                  value={formData.seoDescription}
                  onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                  className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                />
              </div>
            </div>

            {/* Publication Status */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="w-4 h-4 rounded border-border"
                />
                <span className="uppercase tracking-wider text-foreground font-semibold">
                  Published (Live on Website)
                </span>
              </label>
            </div>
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
              {article ? "Update Article" : "Publish Article"}
            </button>
          </div>
        </form>
      </div>

      <MediaPicker
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(selected) => {
          const url = Array.isArray(selected) ? selected[0] : selected;
          if (url) {
            setFormData((prev) => ({ ...prev, coverImageUrl: url }));
          }
          setIsMediaPickerOpen(false);
        }}
      />
    </div>
  );
}
