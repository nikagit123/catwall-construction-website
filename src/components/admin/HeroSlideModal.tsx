"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Image as ImageIcon, Loader2 } from "lucide-react";
import { MediaPicker } from "./MediaPicker";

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

interface HeroSlideModalProps {
  slide?: HeroSlide | null;
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function HeroSlideModal({
  slide,
  isOpen,
  onClose,
  onSaved,
}: HeroSlideModalProps) {
  const [formData, setFormData] = useState({
    headline: slide?.headline || "",
    subtitle: slide?.subtitle || "",
    imageUrl: slide?.imageUrl || "",
    altText: slide?.altText || "",
    ctaPrimaryText: slide?.ctaPrimaryText || "Explore Our Projects",
    ctaPrimaryLink: slide?.ctaPrimaryLink || "/projects",
    ctaSecondaryText: slide?.ctaSecondaryText || "Start Your Project",
    ctaSecondaryLink: slide?.ctaSecondaryLink || "/contact",
    sortOrder: slide?.sortOrder !== undefined ? slide.sortOrder : 0,
    isActive: slide?.isActive !== undefined ? slide.isActive : true,
  });

  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const url = slide
        ? `/api/admin/hero-slides/${slide.id}`
        : "/api/admin/hero-slides";
      const method = slide ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save slide");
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
      <div className="bg-background border border-border w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
              Carousel Management
            </span>
            <h2 className="text-xl font-heading font-medium text-foreground tracking-tight">
              {slide ? "Edit Hero Slide" : "Add New Hero Slide"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-muted hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs font-mono">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 text-xs">
              {error}
            </div>
          )}

          {/* Image Selection with MediaPicker */}
          <div className="space-y-2">
            <label className="text-muted block uppercase tracking-wider">
              Slide Background Image *
            </label>
            <div className="flex gap-4 items-start">
              <div className="relative w-40 h-24 bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                {formData.imageUrl ? (
                  <Image
                    src={formData.imageUrl}
                    alt={formData.altText || "Preview"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <ImageIcon className="w-6 h-6 text-muted" />
                )}
              </div>
              <div className="space-y-2 flex-grow">
                <input
                  type="text"
                  required
                  placeholder="Image URL or select from library"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
                />
                <button
                  type="button"
                  onClick={() => setIsMediaPickerOpen(true)}
                  className="px-3 py-1.5 bg-foreground text-background font-mono text-[11px] uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Browse Media Library
                </button>
              </div>
            </div>
          </div>

          {/* Alt Text */}
          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">
              Image Alt Text *
            </label>
            <input
              type="text"
              required
              placeholder="Descriptive alt text for accessibility"
              value={formData.altText}
              onChange={(e) =>
                setFormData({ ...formData, altText: e.target.value })
              }
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          {/* Headline */}
          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">
              Headline *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Masterful Architecture & Interior Craft"
              value={formData.headline}
              onChange={(e) =>
                setFormData({ ...formData, headline: e.target.value })
              }
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          {/* Subtitle */}
          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">
              Subtitle (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Turnkey design and engineering across Nepal"
              value={formData.subtitle}
              onChange={(e) =>
                setFormData({ ...formData, subtitle: e.target.value })
              }
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          {/* CTA Primary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">
                Primary Button Label
              </label>
              <input
                type="text"
                value={formData.ctaPrimaryText}
                onChange={(e) =>
                  setFormData({ ...formData, ctaPrimaryText: e.target.value })
                }
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">
                Primary Button Link
              </label>
              <input
                type="text"
                value={formData.ctaPrimaryLink}
                onChange={(e) =>
                  setFormData({ ...formData, ctaPrimaryLink: e.target.value })
                }
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          {/* CTA Secondary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">
                Secondary Button Label
              </label>
              <input
                type="text"
                value={formData.ctaSecondaryText}
                onChange={(e) =>
                  setFormData({ ...formData, ctaSecondaryText: e.target.value })
                }
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">
                Secondary Button Link
              </label>
              <input
                type="text"
                value={formData.ctaSecondaryLink}
                onChange={(e) =>
                  setFormData({ ...formData, ctaSecondaryLink: e.target.value })
                }
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          {/* Sort Order & Active */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="text-muted block uppercase tracking-wider">
                Sort Order (0, 1, 2...)
              </label>
              <input
                type="number"
                value={formData.sortOrder}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sortOrder: parseInt(e.target.value, 10) || 0,
                  })
                }
                className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
            <div className="flex items-center gap-3 pt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData({ ...formData, isActive: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-border"
                />
                <span className="uppercase tracking-wider text-foreground">
                  Active (Published)
                </span>
              </label>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-border flex justify-end gap-3">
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
              className="px-5 py-2 bg-foreground text-background flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {slide ? "Save Slide Changes" : "Create Slide"}
            </button>
          </div>
        </form>
      </div>

      {/* Media Picker Modal */}
      <MediaPicker
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(selected) => {
          const url = Array.isArray(selected) ? selected[0] : selected;
          if (url) {
            setFormData((prev) => ({
              ...prev,
              imageUrl: url,
            }));
          }
          setIsMediaPickerOpen(false);
        }}
      />
    </div>
  );
}
