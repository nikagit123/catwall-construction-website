"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`inline-flex items-center border border-border rounded p-0.5 text-xs font-mono bg-surface ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`px-2.5 py-1 rounded transition-colors ${
          locale === "en"
            ? "bg-foreground text-background font-semibold shadow-sm"
            : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ne")}
        aria-pressed={locale === "ne"}
        className={`px-2.5 py-1 rounded transition-colors font-nepali ${
          locale === "ne"
            ? "bg-foreground text-background font-semibold shadow-sm"
            : "text-muted hover:text-foreground"
        }`}
      >
        नेपाली
      </button>
    </div>
  );
}
