"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Phone, MessageSquare, Mail, MapPin } from "lucide-react";

interface ContactViewProps {
  officialPhone: string;
  whatsappNum: string;
  whatsappUrl: string;
  officeAddress: string;
  emailAddr: string;
  googleMapsUrl: string;
  children: React.ReactNode;
}

export function ContactView({
  officialPhone,
  whatsappNum,
  whatsappUrl,
  officeAddress,
  emailAddr,
  googleMapsUrl,
  children,
}: ContactViewProps) {
  const { t, locale } = useLanguage();

  return (
    <div className="w-full bg-background text-foreground">
      {/* SECTION A — Sophisticated Contact Hero */}
      <section className="py-20 lg:py-28 bg-surface border-b border-border relative overflow-hidden">
        {/* Subtle architectural brand watermark */}
        <div className="absolute right-4 -top-8 w-80 h-52 opacity-[0.035] pointer-events-none select-none">
          <Image
            src="/brand/cat-head-mark.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-widest font-mono text-muted">
              {locale === "ne" ? "सम्पर्क तथा परामर्श" : "Start Your Journey"}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light font-heading tracking-tight text-foreground leading-[1.15]">
              {t("contact.heroHeading")}
            </h1>
            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              {t("contact.heroSubtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#enquiry-form"
                className="px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-widest font-heading font-medium hover:bg-neutral-800 transition-colors shadow-sm"
              >
                {locale === "ne" ? "सोधपुछ फारम भर्नुहोस् ↓" : "Start a Project Enquiry ↓"}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 border border-border text-foreground text-xs uppercase tracking-widest font-heading font-medium hover:bg-surface transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-green-600" />
                {t("contact.whatsappChat")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — Quick Interactive Contact Cards */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Call Us */}
            <div className="p-6 bg-surface border border-border rounded flex flex-col justify-between space-y-4 hover:border-foreground/30 transition-colors">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-background border border-border rounded flex items-center justify-center text-foreground">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading font-medium text-foreground">{t("contact.callUs")}</h3>
                <p className="text-xs text-muted font-body leading-relaxed">
                  {locale === "ne" ? "कार्यालय समयमा हाम्रा वरिष्ठ इन्जिनियरसँग सिधै कुरा गर्नुहोस्।" : "Speak directly with a senior project coordinator during business hours."}
                </p>
                <p className="text-sm font-mono font-medium text-foreground pt-1">{officialPhone}</p>
              </div>
              <a
                href={`tel:${officialPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-foreground hover:underline pt-2"
              >
                {t("contact.callNow")} &rarr;
              </a>
            </div>

            {/* 2. WhatsApp */}
            <div className="p-6 bg-surface border border-border rounded flex flex-col justify-between space-y-4 hover:border-foreground/30 transition-colors">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-background border border-border rounded flex items-center justify-center text-green-600">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading font-medium text-foreground">{t("contact.whatsappChat")}</h3>
                <p className="text-xs text-muted font-body leading-relaxed">
                  {locale === "ne" ? "नक्सा, फोटो वा तत्काल प्रश्नहरू सिधै ह्वाट्सएपमा पठाउनुहोस्।" : "Send sketches, project locations, or quick questions for immediate assistance."}
                </p>
                <p className="text-sm font-mono font-medium text-foreground pt-1">+977 {whatsappNum}</p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-green-700 hover:underline pt-2"
              >
                {t("contact.whatsappChat")} &rarr;
              </a>
            </div>

            {/* 3. Email */}
            <div className="p-6 bg-surface border border-border rounded flex flex-col justify-between space-y-4 hover:border-foreground/30 transition-colors">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-background border border-border rounded flex items-center justify-center text-foreground">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading font-medium text-foreground">{t("contact.emailInquiries")}</h3>
                <p className="text-xs text-muted font-body leading-relaxed">
                  {locale === "ne" ? "बोलपत्र, संरचनात्मक विनिर्देश वा विस्तृत कागजात पठाउनुहोस्।" : "Submit tender documents, structural requirements, or RFP details."}
                </p>
                <p className="text-sm font-mono font-medium text-foreground pt-1 truncate">{emailAddr}</p>
              </div>
              <a
                href={`mailto:${emailAddr}`}
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-foreground hover:underline pt-2"
              >
                {locale === "ne" ? "इमेल पठाउनुहोस्" : "Send Email"} &rarr;
              </a>
            </div>

            {/* 4. Office Location */}
            <div className="p-6 bg-surface border border-border rounded flex flex-col justify-between space-y-4 hover:border-foreground/30 transition-colors">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-background border border-border rounded flex items-center justify-center text-foreground">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading font-medium text-foreground">{t("contact.headOffice")}</h3>
                <p className="text-xs text-muted font-body leading-relaxed">
                  {locale === "ne" ? "काठमाडौं स्टुडियोमा प्राविधिक समीक्षा र सामग्री छनोट उपलब्ध छ।" : "Our central studio in Kathmandu hosts technical reviews and material selection."}
                </p>
                <p className="text-sm font-mono font-medium text-foreground pt-1">{officeAddress}</p>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-foreground hover:underline pt-2"
              >
                {locale === "ne" ? "नक्सामा हेर्नुहोस्" : "Open in Maps"} &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C — Main Interactive Enquiry Container */}
      <section id="enquiry-form" className="py-20 lg:py-28 bg-background scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-mono text-muted">
              {locale === "ne" ? "परियोजना आवेदन" : "Project Intake Form"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-light font-heading text-foreground">
              {t("contact.formTitle")}
            </h2>
            <p className="text-sm sm:text-base text-muted font-body max-w-xl mx-auto leading-relaxed">
              {t("contact.formSubtitle")}
            </p>
          </div>

          <div className="bg-surface p-8 sm:p-12 border border-border rounded">
            {children}
          </div>
        </div>
      </section>

      {/* SECTION D — "What Happens Next?" 3-Step Process */}
      <section className="py-20 bg-surface border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-3 mb-14">
            <span className="text-xs uppercase tracking-widest font-mono text-muted">
              {locale === "ne" ? "कार्य प्रक्रिया" : "Engagement Lifecycle"}
            </span>
            <h2 className="text-3xl font-light font-heading text-foreground">
              {locale === "ne" ? "यसपछि के हुन्छ?" : "What Happens Next?"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Desktop connecting lines */}
            <div className="hidden md:block absolute top-[32px] left-[calc(33.333%-16px)] w-[calc(33.333%+32px)] border-t border-dashed border-border z-0" aria-hidden="true" />
            <div className="hidden md:block absolute top-[32px] left-[calc(66.666%-16px)] w-[calc(33.333%+32px)] border-t border-dashed border-border z-0" aria-hidden="true" />
            <div className="p-8 bg-background border border-border rounded-sm space-y-4 relative z-10">
              <div className="w-10 h-10 rounded-sm bg-surface border border-border flex items-center justify-center font-mono text-xs font-semibold text-foreground">
                01
              </div>
              <h3 className="text-lg font-heading font-medium text-foreground">{t("contact.nextStep1Title")}</h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                {t("contact.nextStep1Desc")}
              </p>
            </div>

            <div className="p-8 bg-background border border-border rounded-sm space-y-4 relative z-10">
              <div className="w-10 h-10 rounded-sm bg-surface border border-border flex items-center justify-center font-mono text-xs font-semibold text-foreground">
                02
              </div>
              <h3 className="text-lg font-heading font-medium text-foreground">{t("contact.nextStep2Title")}</h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                {t("contact.nextStep2Desc")}
              </p>
            </div>

            <div className="p-8 bg-background border border-border rounded-sm space-y-4 relative z-10">
              <div className="w-10 h-10 rounded-sm bg-surface border border-border flex items-center justify-center font-mono text-xs font-semibold text-foreground">
                03
              </div>
              <h3 className="text-lg font-heading font-medium text-foreground">{t("contact.nextStep3Title")}</h3>
              <p className="text-xs text-muted font-body leading-relaxed">
                {t("contact.nextStep3Desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E — Service Coverage Summary */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest font-mono text-muted">
              {locale === "ne" ? "कार्यक्षेत्र" : "Regional Operations"}
            </span>
            <h3 className="text-2xl font-light font-heading text-foreground">
              {t("contact.coverageHeading")}
            </h3>
            <p className="text-xs sm:text-sm text-muted font-body leading-relaxed">
              {t("contact.coverageBody")}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION F — Final Inviting CTA */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light font-heading text-foreground leading-[1.15]">
            {t("contact.closingTitle")}
          </h2>
          <p className="text-sm sm:text-base text-muted font-body max-w-xl mx-auto leading-relaxed">
            {t("contact.closingSubtitle")}
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#enquiry-form"
              className="px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-widest font-heading font-medium hover:bg-neutral-800 transition-colors"
            >
              {locale === "ne" ? "सोधपुछ पठाउनुहोस् →" : "Start Your Enquiry →"}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-border bg-background text-foreground text-xs uppercase tracking-widest font-heading font-medium hover:bg-surface transition-colors flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-green-600" />
              {t("contact.whatsappChat")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
