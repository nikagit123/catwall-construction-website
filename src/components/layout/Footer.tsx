"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Brand & Tagline with Exact Logo */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black group"
            >
              <div className="relative w-12 h-8 transition-transform duration-200 group-hover:scale-105">
                <Image
                  src="/brand/cat-head-mark.png"
                  alt="CATWALL Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-heading text-2xl font-light tracking-[0.25em] text-foreground uppercase">
                {t("common.brandName")}
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-border" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.25em] text-muted font-medium">
                Construction &amp; Interiors
              </p>
              <div className="w-8 h-px bg-border" aria-hidden="true" />
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-sm pt-2">
              {t("footer.description")}
            </p>
          </div>

          {/* Column 2: Primary Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground">
              {t("footer.navigation")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("nav.projects")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Insights */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground">
              {t("footer.resources")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/insights"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("footer.insights")}
                </Link>
              </li>
              <li>
                <Link
                  href="/cost-calculator"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("footer.costCalculator")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {t("footer.contact")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Terms &amp; Disclaimers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Coverage */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground">
              {t("footer.contact")}
            </h3>
            <div className="space-y-2 text-sm text-muted leading-relaxed">
              <p>Kathmandu, Nepal</p>
              <p>Email: info@catwall.com.np</p>
              <p>Phone: +977 9824000053</p>
              <p className="text-xs text-muted/80 pt-2">
                Coverage: Kathmandu Valley &amp; Selected Districts across Nepal
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            &copy; {currentYear} CATWALL. {t("footer.copyright")}
          </p>
          <p className="tracking-wide">
            Designed with architectural restraint.
          </p>
        </div>
      </div>
    </footer>
  );
}
