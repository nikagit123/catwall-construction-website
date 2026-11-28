"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, Upload } from "lucide-react";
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
      setUploadedFile(null);
      return;
    }
    const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    const allowed = [".pdf", ".jpg", ".jpeg", ".png", ".webp", ".dwg"];
    if (!allowed.includes(ext)) {
      setFileError("Allowed file types: PDF, JPG, PNG, WEBP, DWG");
      setUploadedFile(null);
      return;
    }
    setUploadedFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const payload: any = {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        preferredContact: formData.preferredContact,
        projectType: formData.projectType,
        provinceId: formData.provinceId,
        districtId: formData.districtId,
        locationArea: formData.locationArea,
        projectStatus: formData.projectStatus,
        description: formData.description,
        additionalNotes: formData.additionalNotes,
        website: formData.website, // honeypot check
        submissionDurationMs: Date.now() - mountTime,
      };

      if (refCode) {
        payload.estimateRef = refCode;
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry. Please verify your details.");
      }

      setSuccessData({ referenceNumber: data.referenceNumber });
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="p-8 sm:p-12 border border-border bg-surface text-center space-y-6">
        <div className="w-16 h-16 bg-green-500/10 text-green-700 mx-auto rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Enquiry Reference: {successData.referenceNumber}
          </span>
          <h3 className="text-2xl sm:text-3xl font-light font-heading text-foreground">
            Thank You for Contacting CATWALL.
          </h3>
          <p className="text-sm sm:text-base text-muted font-body max-w-lg mx-auto leading-relaxed">
            Our engineering and interior design advisory team has received your enquiry and will review your project parameters within 24 business hours.
          </p>
          <p className="text-xs text-muted font-nepali pt-2">
            CATWALL लाई सम्पर्क गर्नुभएकोमा धन्यवाद। तपाईंको जानकारी प्राप्त भएको छ। हाम्रो टोली छिट्टै तपाईंलाई सम्पर्क गर्नेछ।
          </p>
        </div>
        <div className="pt-4">
          <button
            onClick={() => {
              setSuccessData(null);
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
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Honeypot field (hidden from real users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          id="hp-website"
          type="text"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Calculator Handoff Notification Banner */}
      {isFromCalculator && (
        <div className="p-4 bg-surface border border-border flex items-center gap-3 text-xs font-mono text-foreground">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Attached Cost Estimate: <strong className="font-semibold">{refCode || "Active Session"}</strong></span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-600 rounded text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1: Your Details */}
      <div className="space-y-6">
        <div className="border-b border-border pb-3">
          <span className="text-xs uppercase tracking-widest font-mono text-muted">
            {locale === "ne" ? "चरण १ / ३" : "Step 1 of 3"}
          </span>
          <h2 className="text-xl font-light font-heading text-foreground mt-0.5">
            {t("contact.step1")}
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
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.phone")} <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="+977 98XXXXXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            />
            <span className="text-[11px] text-muted font-mono mt-1 block">
              {locale === "ne" ? "ढाँचा: +977 98XXXXXXXX वा 98XXXXXXXX" : "Format: +977 98XXXXXXXX or 98XXXXXXXX"}
            </span>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.email")} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="ramesh@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.preferredContact")}
            </label>
            <select
              value={formData.preferredContact}
              onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            >
              <option value="phone">{locale === "ne" ? "फोन कल" : "Direct Phone Call"}</option>
              <option value="whatsapp">{locale === "ne" ? "ह्वाट्सएप सन्देश" : "WhatsApp Message"}</option>
              <option value="email">{locale === "ne" ? "इमेल" : "Email"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* STEP 2: Project Details */}
      <div className="space-y-6">
        <div className="border-b border-border pb-3">
          <span className="text-xs uppercase tracking-widest font-mono text-muted">
            {locale === "ne" ? "चरण २ / ३" : "Step 2 of 3"}
          </span>
          <h2 className="text-xl font-light font-heading text-foreground mt-0.5">
            {t("contact.step2")}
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
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            >
              {services.map((srv) => (
                <option key={srv.slug} value={srv.slug}>{srv.title}</option>
              ))}
              <option value="other">{locale === "ne" ? "अन्य वास्तुकला कार्य" : "Other Architectural Work"}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.projectStatus")}
            </label>
            <select
              value={formData.projectStatus}
              onChange={(e) => setFormData({ ...formData, projectStatus: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            >
              <option value="Planning Phase">{locale === "ne" ? "योजना / अवधारणा चरण" : "Planning / Conceptualization"}</option>
              <option value="Land Acquired">{locale === "ne" ? "जग्गा खरिद भइसकेको (डिजाइनका लागि तयार)" : "Land Acquired (Ready for Design)"}</option>
              <option value="Drawings Approved">{locale === "ne" ? "नक्सा पास भइसकेको (निर्माणका लागि तयार)" : "Drawings Approved (Ready for Construction)"}</option>
              <option value="Renovation Needed">{locale === "ne" ? "मर्मत तथा सबलीकरण आवश्यक" : "Existing Structure Ready for Renovation"}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.province")} <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={selectedProvince}
              onChange={handleProvinceChange}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            >
              <option value="">{locale === "ne" ? "प्रदेश छान्नुहोस्" : "Select Province"}</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.district")} <span className="text-red-500">*</span>
            </label>
            <select
              required
              disabled={!selectedProvince}
              value={formData.districtId}
              onChange={(e) => setFormData({ ...formData, districtId: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground disabled:opacity-50"
            >
              <option value="">{selectedProvince ? (locale === "ne" ? "जिल्ला छान्नुहोस्" : "Select District") : (locale === "ne" ? "पहिले प्रदेश छान्नुहोस्" : "Select Province First")}</option>
              {availableDistricts.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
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
              placeholder={locale === "ne" ? "उदाहरण: झम्सीखेल, ललितपुर वडा नं. ३" : "e.g. Jhamsikhel, Lalitpur Ward 3"}
              value={formData.locationArea}
              onChange={(e) => setFormData({ ...formData, locationArea: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            />
          </div>
        </div>
      </div>

      {/* STEP 3: Tell Us About Your Project */}
      <div className="space-y-6">
        <div className="border-b border-border pb-3">
          <span className="text-xs uppercase tracking-widest font-mono text-muted">
            {locale === "ne" ? "चरण ३ / ३" : "Step 3 of 3"}
          </span>
          <h2 className="text-xl font-light font-heading text-foreground mt-0.5">
            {t("contact.step3")}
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
              placeholder={locale === "ne" ? "तपाईंको क्षेत्रफल आवश्यकता, लक्षित तल्ला सङ्ख्या, डिजाइन रोजाइ वा विशेष प्राविधिक मापदण्डबारे उल्लेख गर्नुहोस्..." : "Tell us about your space requirements, target number of floors, preferred aesthetic, or specific engineering constraints..."}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3.5 bg-surface border border-border rounded text-foreground text-sm font-body focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">
              {t("contact.attachment")}
            </label>
            <div className="p-4 bg-surface border border-dashed border-border rounded flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Upload className="w-5 h-5 text-muted" />
                <div>
                  <span className="text-xs font-mono text-foreground block">
                    {uploadedFile ? uploadedFile.name : (locale === "ne" ? "नक्सा वा सन्दर्भ फाइल संलग्न गर्नुहोस् (अधिकतम १० MB)" : "Attach site blueprint or reference document (Max 10MB)")}
                  </span>
                  <span className="text-[10px] font-mono text-muted">
                    {locale === "ne" ? "स्वीकृत ढाँचाहरू: PDF, JPG, PNG, WEBP, DWG" : "Accepted: PDF, JPG, PNG, WEBP, DWG"}
                  </span>
                </div>
              </div>
              <label className="px-3 py-1.5 bg-background border border-border text-xs font-mono rounded cursor-pointer hover:border-foreground/40 text-foreground">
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

      {/* Submission CTA */}
      <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted font-body">
          {t("contact.agreement")}
        </p>
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-4 bg-foreground text-background text-xs uppercase tracking-widest font-heading font-medium hover:bg-neutral-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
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
      </div>
    </form>
  );
}
