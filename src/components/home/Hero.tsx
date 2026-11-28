"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export interface HeroSlideItem {
  id: string;
  headline: string;
  subtitle?: string | null;
  imageUrl: string;
  altText: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
}

interface HeroProps {
  slides: HeroSlideItem[];
}

export function Hero({ slides }: HeroProps) {
  const { t, locale } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const total = slides.length;

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay effect - exactly 3000ms (3 seconds) per slide
  useEffect(() => {
    if (!isPlaying || isHovered || isFocused || prefersReducedMotion || total <= 1) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isHovered, isFocused, prefersReducedMotion, total, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  if (!slides || total === 0) {
    return (
      <section className="relative w-full h-[85vh] min-h-[550px] bg-foreground flex items-center justify-center text-background px-6">
        <div className="max-w-4xl text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-heading tracking-tight">
            Building Spaces. Creating Legacies.
          </h1>
          <p className="text-base sm:text-lg text-muted-light font-body max-w-2xl mx-auto">
            Build Your Dreams
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative w-full h-[85vh] min-h-[550px] max-h-[850px] overflow-hidden bg-foreground text-background"
      aria-roledescription="carousel"
      aria-label="Hero Showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      tabIndex={0}
    >
      {/* Visual Slides with 500-600ms crossfade and subtle cinematic zoom */}
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-600 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with subtle cinematic scale */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={slide.imageUrl}
                alt={slide.altText || slide.headline}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover transition-transform duration-1000 ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
              {/* Refined gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
            </div>

            {/* Content Container with staggered subtle reveal */}
            <div className="relative z-20 h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-end pb-24 md:pb-32">
              <div className="max-w-3xl space-y-6">
                <span className="inline-block text-xs uppercase tracking-widest font-mono text-muted-light">
                  {t("hero.tagline")}
                </span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-heading tracking-tight text-white leading-[1.08] transition-transform duration-500 ease-out">
                  {locale === "ne" ? t("hero.headline") : slide.headline}
                </h1>
                {slide.subtitle && (
                  <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed max-w-2xl transition-opacity duration-600 delay-100">
                    {locale === "ne" ? t("hero.subtitle") : slide.subtitle}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-4 transition-opacity duration-600 delay-200">
                  <Link
                    href={slide.ctaPrimaryLink || "/projects"}
                    className="px-8 py-3.5 bg-background text-foreground text-xs uppercase tracking-widest font-heading font-medium hover:bg-surface hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 shadow-sm"
                  >
                    {t("hero.ctaPrimary")}
                  </Link>
                  <Link
                    href={slide.ctaSecondaryLink || "/contact"}
                    className="px-8 py-3.5 border border-white/60 text-white text-xs uppercase tracking-widest font-heading font-medium hover:bg-white hover:text-black hover:border-white transition-all duration-200"
                  >
                    {t("hero.ctaSecondary")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide Indicators & Navigation Controls */}
      <div className="absolute z-30 bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Indicators */}
        <div className="flex items-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1} of ${total}`}
              className={`h-1.5 transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Carousel Playback and Arrow Buttons */}
        <div className="flex items-center space-x-3 bg-black/40 backdrop-blur-sm p-1 rounded border border-white/10">
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause automatic slide rotation" : "Play automatic slide rotation"}
            className="p-2 text-white/80 hover:text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <div className="w-[1px] h-4 bg-white/20" />
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-2 text-white/80 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-2 text-white/80 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
