"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryImage {
  id: string;
  imageUrl: string;
  caption?: string | null;
  altText: string;
}

interface LightboxProps {
  images: GalleryImage[];
}

export function Lightbox({ images }: LightboxProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    if (activeIdx === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIdx(null);
      } else if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev !== null ? (prev + 1) % images.length : null));
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx, images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group text-left aspect-[3/2] bg-neutral-200 border border-border overflow-hidden relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            aria-label={`Open photo ${idx + 1} of ${images.length} in lightbox`}
          >
            <div className="w-full h-full bg-neutral-900/10 flex flex-col justify-end p-4 transition-transform duration-500 group-hover:scale-[1.02]">
              <span className="text-[11px] font-mono text-muted uppercase tracking-wider">
                Photo 0{idx + 1}
              </span>
              {img.caption && (
                <p className="text-xs text-foreground font-body mt-1 line-clamp-1">
                  {img.caption}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Modal Lightbox */}
      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-between p-6 sm:p-10"
        >
          {/* Top Bar with counter & close button */}
          <div className="w-full max-w-7xl flex items-center justify-between text-white">
            <span className="text-xs font-mono tracking-widest text-neutral-400">
              {activeIdx + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close lightbox"
              className="p-2 text-white hover:text-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Active Image Container */}
          <div className="relative max-w-5xl w-full flex-1 flex items-center justify-center my-4">
            <div className="w-full max-h-[75vh] aspect-[16/10] bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center p-8 text-center">
              <span className="text-sm font-heading uppercase tracking-[0.2em] text-neutral-400">
                [FULL RESOLUTION GALLERY IMAGE: {images[activeIdx].caption || images[activeIdx].altText}]
              </span>
              <p className="text-xs text-neutral-500 mt-2 font-body max-w-md">
                Alt: {images[activeIdx].altText}
              </p>
            </div>

            {/* Left / Right Nav Buttons */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) =>
                      prev !== null ? (prev - 1 + images.length) % images.length : null
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 sm:-left-6 p-3 text-white bg-black/60 hover:bg-black/90 border border-neutral-700 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) =>
                      prev !== null ? (prev + 1) % images.length : null
                    )
                  }
                  aria-label="Next image"
                  className="absolute right-2 sm:-right-6 p-3 text-white bg-black/60 hover:bg-black/90 border border-neutral-700 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="max-w-2xl text-center text-xs text-neutral-400 font-body">
            {images[activeIdx].caption && <p>{images[activeIdx].caption}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
