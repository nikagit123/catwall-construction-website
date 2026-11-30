"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, Eye, EyeOff, Check, AlertCircle } from "lucide-react";
import { HeroSlideModal } from "./HeroSlideModal";

interface HeroSlide {
  id: string;
  headline: string;
  subtitle?: string | null;
  imageUrl: string;
  altText: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  sortOrder: number;
  isActive: boolean;
}

interface HeroSlideManagerProps {
  initialSlides: HeroSlide[];
}

export function HeroSlideManager({ initialSlides }: HeroSlideManagerProps) {
  const [slides, setSlides] = useState<HeroSlide[]>(initialSlides);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const fetchSlides = async () => {
    try {
      const res = await fetch("/api/admin/hero-slides");
      if (res.ok) {
        const data = await res.json();
        setSlides(data.slides || []);
      }
    } catch (err) {
      console.error("Error refreshing slides:", err);
    }
  };

  const handleToggleActive = async (slide: HeroSlide) => {
    setLoadingId(slide.id);
    try {
      const res = await fetch(`/api/admin/hero-slides/${slide.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !slide.isActive }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setSlides((prev) =>
        prev.map((s) => (s.id === slide.id ? { ...s, isActive: !s.isActive } : s))
      );
      setFeedback({
        type: "success",
        msg: `Slide "${slide.headline.slice(0, 20)}..." is now ${!slide.isActive ? "active" : "inactive"}.`,
      });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to update slide status" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string, headline: string) => {
    if (!confirm(`Are you sure you want to delete this slide: "${headline}"?`)) {
      return;
    }

    setLoadingId(id);
    try {
      const res = await fetch(`/api/admin/hero-slides/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete slide");

      setSlides((prev) => prev.filter((s) => s.id !== id));
      setFeedback({ type: "success", msg: "Slide successfully deleted." });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to delete slide" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-medium text-foreground">
            Homepage Hero Carousel Slides
          </h2>
          <p className="text-xs text-muted font-mono mt-0.5">
            Active slides rotate dynamically on the homepage (3.0s interval).
          </p>
        </div>
        <button
          onClick={() => {
            setEditingSlide(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-foreground text-background text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          Add Slide
        </button>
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
              <th className="p-4 w-12 text-center">Order</th>
              <th className="p-4 w-28">Preview</th>
              <th className="p-4">Headline &amp; Subtitle</th>
              <th className="p-4">CTA Links</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {slides.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted">
                  No slides created yet. Click &quot;Add Slide&quot; to build your homepage carousel.
                </td>
              </tr>
            ) : (
              slides.map((slide) => (
                <tr key={slide.id} className="hover:bg-surface/50 transition-colors">
                  <td className="p-4 text-center font-bold text-foreground">
                    {slide.sortOrder}
                  </td>
                  <td className="p-4">
                    <div className="relative w-20 h-12 border border-border bg-surface overflow-hidden">
                      <Image
                        src={slide.imageUrl}
                        alt={slide.altText || slide.headline}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="font-semibold text-foreground line-clamp-1">
                      {slide.headline}
                    </div>
                    {slide.subtitle && (
                      <div className="text-muted line-clamp-1 text-[11px] mt-0.5">
                        {slide.subtitle}
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-[11px] text-muted">
                    <div>1: {slide.ctaPrimaryText} ({slide.ctaPrimaryLink})</div>
                    <div>2: {slide.ctaSecondaryText} ({slide.ctaSecondaryLink})</div>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleActive(slide)}
                      disabled={loadingId === slide.id}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold border transition-colors ${
                        slide.isActive
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20"
                          : "bg-surface text-muted border-border hover:bg-surface/80"
                      }`}
                    >
                      {slide.isActive ? (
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
                          setEditingSlide(slide);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 text-muted hover:text-foreground border border-border hover:border-foreground transition-colors"
                        title="Edit Slide"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(slide.id, slide.headline)}
                        disabled={loadingId === slide.id}
                        className="p-1.5 text-red-500 hover:text-red-600 border border-border hover:border-red-500 transition-colors"
                        title="Delete Slide"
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

      <HeroSlideModal
        isOpen={isModalOpen}
        slide={editingSlide}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSlide(null);
        }}
        onSaved={fetchSlides}
      />
    </div>
  );
}
