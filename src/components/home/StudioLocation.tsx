"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { MapPin, Navigation, Clock, ExternalLink } from "lucide-react";

export function StudioLocation() {
  const { locale } = useLanguage();
  const mapsUrl = "https://maps.app.goo.gl/Xub3oaZRFrMjXfS39";
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=26.6423563,87.989073";
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10851!2d87.989073!3d26.6423563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e5bbcf6f51d1c1%3A0x63114510b55cf929!2sCATWALL%20construction%20%26%20Interiors!5e0!3m2!1sen!2snp!4v1717000000000!5m2!1sen!2snp";

  return (
    <section className="py-24 lg:py-32 bg-background border-b border-border relative overflow-hidden">
      {/* Subtle brand watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-64 opacity-[0.025] pointer-events-none select-none">
        <Image
          src="/brand/cat-head-mark.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted font-heading">
            {locale === "ne" ? "स्थल तथा कार्यालय" : "Location & Studio"}
          </span>
          <div className="w-12 h-px bg-border" aria-hidden="true" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light font-heading tracking-tight text-foreground">
            {locale === "ne"
              ? "हाम्रो स्टुडियो तथा कार्यालय"
              : "Visit Our Studio & Engineering Office"}
          </h2>
          <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
            {locale === "ne"
              ? "हाम्रा वरिष्ठ इन्जिनियरहरूसँग निर्माण परियोजना, ३डी वास्तुकला र आन्तरिक डिजाइनबारे प्रत्यक्ष भेटेर छलफल गर्नुहोस्।"
              : "Experience material specifications, examine architectural models, and review engineering blueprints in person with our advisory team."}
          </p>
        </div>

        {/* Big Interactive Map Container */}
        <div className="border border-border bg-surface overflow-hidden rounded-sm shadow-sm">
          <div className="relative w-full h-[440px] sm:h-[500px] lg:h-[580px] bg-neutral-100">
            <iframe
              src={embedUrl}
              title="CATWALL construction & Interiors Location Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter contrast-[1.02] grayscale-[0.15]"
            />
          </div>

          {/* Location Information Card Bar */}
          <div className="p-6 sm:p-8 bg-background border-t border-border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {/* 1. Office Identity */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-surface border border-border rounded-sm flex items-center justify-center flex-shrink-0 text-foreground">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-muted font-mono block">
                  Office / Studio
                </span>
                <h3 className="text-sm font-semibold text-foreground font-heading">
                  CATWALL construction &amp; Interiors
                </h3>
                <p className="text-xs text-muted font-body">Nepal</p>
              </div>
            </div>

            {/* 2. Coordinates & Status */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-surface border border-border rounded-sm flex items-center justify-center flex-shrink-0 text-foreground">
                <Navigation className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-muted font-mono block">
                  Coordinates
                </span>
                <p className="text-xs font-mono font-medium text-foreground">
                  26.6424° N, 87.9891° E
                </p>
                <p className="text-[11px] text-emerald-600 font-medium">Verified Location</p>
              </div>
            </div>

            {/* 3. Hours */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-surface border border-border rounded-sm flex items-center justify-center flex-shrink-0 text-foreground">
                <Clock className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-muted font-mono block">
                  Consultation Hours
                </span>
                <p className="text-xs font-body text-foreground">
                  Sun – Fri: 9:00 AM – 6:00 PM
                </p>
                <p className="text-[11px] text-muted">Saturday Closed</p>
              </div>
            </div>

            {/* 4. Action CTAs */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 justify-center">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition-colors rounded-sm"
              >
                <span>{locale === "ne" ? "गुगल नक्सामा खोल्नुहोस्" : "Open in Google Maps"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border bg-surface text-foreground text-xs uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-colors rounded-sm"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{locale === "ne" ? "दिशा निर्देशन" : "Get Directions"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
