"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export const primaryNavItems = [
  { labelKey: "nav.home", defaultLabel: "Home", href: "/" },
  { labelKey: "nav.about", defaultLabel: "About", href: "/about" },
  { labelKey: "nav.services", defaultLabel: "Services", href: "/services" },
  { labelKey: "nav.projects", defaultLabel: "Projects", href: "/projects" },
  { labelKey: "nav.contact", defaultLabel: "Contact", href: "/contact" },
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Handle escape key to close drawer
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Lockup using Exact Uploaded Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <div className="relative w-12 h-8 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/brand/cat-head-mark.png"
              alt="CATWALL Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-xl md:text-2xl font-light tracking-[0.25em] text-foreground uppercase">
              CATWALL
            </span>
            <span className="text-[8px] md:text-[9px] tracking-[0.35em] uppercase text-muted font-body">
              Construction &amp; Interiors
            </span>
          </div>
        </Link>

        {/* Desktop 5-Item Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center space-x-6 lg:space-x-8"
        >
          {primaryNavItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Language Switcher & CTA Button */}
        <div className="hidden md:flex items-center space-x-4">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white bg-foreground hover:bg-neutral-800 transition-colors duration-200 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {t("nav.startProject")}
          </Link>
        </div>

        {/* Mobile Actions: Language Switcher + Hamburger */}
        <div className="flex md:hidden items-center space-x-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close main menu" : "Open main menu"}
            className="p-2 text-foreground hover:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="md:hidden fixed inset-x-0 top-20 bottom-0 bg-background border-t border-border z-50 flex flex-col justify-between px-6 py-8 overflow-y-auto"
        >
          <nav
            aria-label="Mobile primary navigation"
            className="flex flex-col space-y-6"
          >
            {primaryNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg uppercase tracking-[0.2em] font-heading font-normal transition-colors py-2 border-b border-border/50 ${
                    isActive ? "text-foreground font-medium" : "text-muted"
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white bg-foreground hover:bg-neutral-800 transition-colors rounded-none"
            >
              {t("nav.startProject")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
