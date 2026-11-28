"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import enTranslations from "@/locales/en/common.json";
import neTranslations from "@/locales/ne/common.json";

export type Locale = "en" | "ne";

interface LanguageContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (keyPath: string) => string;
}

const translations: Record<Locale, any> = {
  en: enTranslations,
  ne: neTranslations,
};

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  setLocale: () => {},
  t: (keyPath: string) => keyPath,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    // Check saved language cookie or localStorage
    const saved = localStorage.getItem("catwall_locale") as Locale;
    if (saved && (saved === "en" || saved === "ne")) {
      setLocaleState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("catwall_locale", newLocale);
    document.cookie = `catwall_locale=${newLocale}; path=/; max-age=31536000`;
    document.documentElement.lang = newLocale;
  };

  const t = (keyPath: string): string => {
    const keys = keyPath.split(".");
    let current = translations[locale];
    for (const key of keys) {
      if (!current || current[key] === undefined) {
        // Fallback to English
        let fallback = translations.en;
        for (const fbKey of keys) {
          if (!fallback || fallback[fbKey] === undefined) return keyPath;
          fallback = fallback[fbKey];
        }
        return typeof fallback === "string" ? fallback : keyPath;
      }
      current = current[key];
    }
    return typeof current === "string" ? current : keyPath;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
