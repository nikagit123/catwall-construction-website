"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Upload,
  User,
  MapPin,
  FileText,
  Building,
  Check,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ProvinceOption {
  id: string;
  name: string;
}

interface DistrictOption {
  id: string;
  name: string;
  provinceId: string;
}

interface ServiceOption {
  slug: string;
  title: string;
}

interface EnquiryFormProps {
  provinces: ProvinceOption[];
  districts: DistrictOption[];
  services: ServiceOption[];
}

export function EnquiryForm({ provinces, districts, services }: EnquiryFormProps) {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();

  const isFromCalculator = searchParams.get("from") === "calculator";
  const refCode = searchParams.get("ref") || "";
  const initialCategory = searchParams.get("category") || searchParams.get("service") || "residential-construction";

  const [currentStep, setCurrentStep] = useState(1);
  const [mountTime] = useState(Date.now());
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ referenceNumber: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [selectedProvince, setSelectedProvince] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    preferredContact: "phone",
    projectType: initialCategory,
    provinceId: "",
    districtId: "",
    locationArea: "",
    projectStatus: "Planning Phase",
    description: "",
    additionalNotes: "",
    website: "", // honeypot
  });

  const availableDistricts = districts.filter(
    (d) => !selectedProvince || d.provinceId === selectedProvince
  );

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const pId = e.target.value;
    setSelectedProvince(pId);
    setFormData((prev) => ({ ...prev, provinceId: pId, districtId: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (!e.target.files || e.target.files.length === 0) {
      setUploadedFile(null);
      return;
    }
    const file = e.target.files[0];
    if (file.size > 10 * 1024 * 1024) {
      setFileError("File exceeds 10MB limit");
      return;
    }
    setUploadedFile(file);
  };

  const validateStep = (step: number): boolean => {
    setErrorMessage(null);
    if (step === 1) {
      if (!formData.fullName.trim()) {
        setErrorMessage(locale === "ne" ? "कृपया आफ्नो पूरा नाम लेख्नुहोस्।" : "Please enter your full name.");
        return false;
      }
      if (!formData.phone.trim()) {
        setErrorMessage(locale === "ne" ? "कृपया फोन नम्बर लेख्नुहोस्।" : "Please enter your phone number.");
        return false;
      }
    } else if (step === 2) {
      if (!formData.locationArea.trim()) {
        setErrorMessage(locale === "ne" ? "कृपया स्थान वा टोलको नाम लेख्नुहोस्।" : "Please specify your location or municipality area.");
        return false;
      }
    } else if (step === 3) {
      if (!formData.description.trim()) {
        setErrorMessage(locale === "ne" ? "कृपया आफ्नो परियोजनाको विवरण लेख्नुहोस्।" : "Please provide a brief description of your project.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handlePrev = () => {
    setErrorMessage(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("phone", formData.phone);
      data.append("email", formData.email || "");
      data.append("preferredContact", formData.preferredContact);
      data.append("projectType", formData.projectType);
      data.append("provinceId", formData.provinceId || "");
      data.append("districtId", formData.districtId || "");
      data.append("locationArea", formData.locationArea);
      data.append("projectStatus", formData.projectStatus);
      data.append("description", formData.description);
      data.append("additionalNotes", formData.additionalNotes || "");
      data.append("website", formData.website);
      data.append("submitDuration", String(Date.now() - mountTime));

      if (isFromCalculator && refCode) {
        data.append("estimateRef", refCode);
      }

      if (uploadedFile) {
        data.append("file", uploadedFile);
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: data,
      });

      let json: any = {};
      try {
        json = await res.json();
      } catch {
        throw new Error("Unable to parse server response. Please try again.");
      }

      if (!res.ok) {
        throw new Error(json.error || "Failed to submit enquiry. Please review your inputs.");
      }

      setSuccessData({
        referenceNumber: json.referenceNumber || json.enquiry?.referenceNumber || "ENQ-CONFIRMED",
      });
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="p-8 sm:p-12 bg-surface border border-border text-center space-y-6 animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-sm bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Enquiry Reference:
          </span>
          <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-wider text-foreground">
            {successData.referenceNumber}
          </div>
        </div>
        <div className="max-w-md mx-auto space-y-3">
          <h3 className="text-2xl sm:text-3xl font-light font-heading text-foreground">
            Thank You for Contacting CATWALL.
          </h3>
          <p className="text-sm sm:text-base text-muted font-body max-w-lg mx-auto leading-relaxed">
            Our engineering and interior design advisory team has received your enquiry and will review your project parameters within 24 business hours.
          </p>
        </div>
        <div className="pt-4">
          <button
            onClick={() => {
              setSuccessData(null);
              setCurrentStep(1);
              setFormData({
                fullName: "",
                phone: "",
                email: "",
                preferredContact: "phone",
                projectType: initialCategory,
                provinceId: "",
                districtId: "",
                locationArea: "",
                projectStatus: "Planning Phase",
                description: "",
                additionalNotes: "",
                website: "",
              });
            }}
            className="px-6 py-2.5 bg-foreground text-background text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
          >
            Submit Another Project Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border p-6 sm:p-10 shadow-sm">
      {/* Honeypot field (hidden from real users) */}
      <div className="hidden" aria-hidden="true">
        <input
          id="hp-website"
          type="text"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Modern Interactive Step Progress Indicator */}
      <div className="mb-10">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
          {[
            { num: 1, title: locale === "ne" ? "व्यक्तिगत विवरण" : "Your Details", icon: User },
            { num: 2, title: locale === "ne" ? "परियोजना र स्थान" : "Project & Site", icon: MapPin },
            { num: 3, title: locale === "ne" ? "आवश्यकता तथा फाइल" : "Scope & Blueprint", icon: FileText },
          ].map((s) => {
            const Icon = s.icon;
            const isCompleted = currentStep > s.num;
            const isCurrent = currentStep === s.num;
            return (
              <div
                key={s.num}
                onClick={() => {
                  if (s.num < currentStep) setCurrentStep(s.num);
                }}
                className={`p-3 border transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : isCompleted
                    ? "bg-background text-foreground border-border hover:border-foreground"
                    : "bg-surface/50 text-muted border-border cursor-not-allowed opacity-60"
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                  <span className="text-[10px] uppercase font-mono tracking-widest hidden sm:inline">
                    Step {s.num}
                  </span>
                </div>
                <div className="text-xs font-heading font-medium tracking-wide mt-1 truncate">
                  {s.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Calculator Attached Reference Banner */}
      {isFromCalculator && (
        <div className="mb-6 p-4 bg-background border border-border flex items-center gap-3 text-xs font-mono text-foreground">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            Attached Cost Estimate: <strong className="font-semibold">{refCode || "Active Session"}</strong>
          </span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-600 rounded text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* STEP 1: YOUR DETAILS */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted block mb-1">
                Personal &amp; Contact Details
              </span>
              <h2 className="text-2xl font-light font-heading text-foreground">
                Who should our engineering team contact?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.fullName")} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={locale === "ne" ? "उदाहरण: रमेश श्रेष्ठ" : "e.g. Ramesh Shrestha"}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.phone")} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder={locale === "ne" ? "उदाहरण: ९८XXXXXXXX" : "e.g. +977 98XXXXXXXX"}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.email")}
                </label>
                <input
                  type="email"
                  placeholder="e.g. client@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.preferredMethod")}
                </label>
                <select
                  value={formData.preferredContact}
                  onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                >
                  <option value="phone">Direct Phone Call</option>
                  <option value="whatsapp">WhatsApp Consultation</option>
                  <option value="email">Formal Email Proposal</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: PROJECT & LOCATION */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted block mb-1">
                Typology &amp; Geography
              </span>
              <h2 className="text-2xl font-light font-heading text-foreground">
                Where is your site located?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.projectType")} <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                >
                  {services.map((svc) => (
                    <option key={svc.slug} value={svc.slug}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="custom">Bespoke Turnkey Project</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.projectStatus")}
                </label>
                <select
                  value={formData.projectStatus}
                  onChange={(e) => setFormData({ ...formData, projectStatus: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                >
                  <option value="Planning Phase">Initial Planning &amp; Concept</option>
                  <option value="Drawings Ready">Architectural Drawings Ready</option>
                  <option value="Permit Received">Municipal Permit Received</option>
                  <option value="Ready to Build">Ready for Immediate Mobilization</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.province")}
                </label>
                <select
                  value={selectedProvince}
                  onChange={handleProvinceChange}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                >
                  <option value="">{locale === "ne" ? "प्रदेश छान्नुहोस्" : "Select Province"}</option>
                  {provinces.map((prov) => (
                    <option key={prov.id} value={prov.id}>
                      {prov.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.district")}
                </label>
                <select
                  value={formData.districtId}
                  onChange={(e) => setFormData({ ...formData, districtId: e.target.value })}
                  disabled={!selectedProvince}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
                >
                  <option value="">{locale === "ne" ? "जिल्ला छान्नुहोस्" : "Select District"}</option>
                  {availableDistricts.map((dist) => (
                    <option key={dist.id} value={dist.id}>
                      {dist.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.locationArea")} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={locale === "ne" ? "उदाहरण: सानेपा, ललितपुर / गोल्फुटार, काठमाडौँ" : "e.g. Sanepa-2, Lalitpur or Golfutar, Kathmandu"}
                  value={formData.locationArea}
                  onChange={(e) => setFormData({ ...formData, locationArea: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SCOPE & BLUEPRINTS */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted block mb-1">
                Scope &amp; Technical Needs
              </span>
              <h2 className="text-2xl font-light font-heading text-foreground">
                Describe your project vision and requirements
              </h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.description")} <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder={
                    locale === "ne"
                      ? "तपाईंको क्षेत्रफल आवश्यकता, लक्षित तल्ला सङ्ख्या, डिजाइन रोजाइ वा विशेष प्राविधिक मापदण्डबारे उल्लेख गर्नुहोस्..."
                      : "Tell us about your space requirements, target number of floors, preferred aesthetic, or specific engineering constraints..."
                  }
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3.5 bg-background border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground transition-colors leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
                  {t("contact.attachment")}
                </label>
                <div className="p-4 bg-background border border-dashed border-border rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-muted" />
                    <div>
                      <span className="text-xs font-mono text-foreground block">
                        {uploadedFile
                          ? uploadedFile.name
                          : locale === "ne"
                          ? "नक्सा वा सन्दर्भ फाइल संलग्न गर्नुहोस् (अधिकतम १० MB)"
                          : "Attach site blueprint or reference document (Max 10MB)"}
                      </span>
                      <span className="text-[10px] font-mono text-muted">
                        {locale === "ne"
                          ? "स्वीकृत ढाँचाहरू: PDF, JPG, PNG, WEBP, DWG"
                          : "Accepted: PDF, JPG, PNG, WEBP, DWG"}
                      </span>
                    </div>
                  </div>
                  <label className="px-3 py-1.5 bg-surface border border-border text-xs font-mono rounded cursor-pointer hover:border-foreground/40 text-foreground transition-colors">
                    {t("contact.browse")}
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                {fileError && <p className="text-xs text-red-600 font-mono mt-1">{fileError}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Step Navigation Buttons */}
        <div className="pt-6 border-t border-border flex items-center justify-between gap-4">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="px-6 py-3.5 border border-border text-foreground hover:bg-background text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {currentStep < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-widest font-heading font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-foreground text-background text-xs uppercase tracking-widest font-heading font-medium hover:bg-neutral-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> {t("common.submitting")}
                </>
              ) : (
                <>
                  {t("common.submit")} <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
