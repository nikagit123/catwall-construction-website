"use client";

import { useState } from "react";
import { Loader2, Check, AlertCircle } from "lucide-react";

interface SiteSettings {
  id: string;
  businessName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  officeAddress: string;
  operatingLocations: string;
  socialLinks: string;
  calculatorDisclaimer: string;
}

interface SiteSettingsManagerProps {
  initialSettings: SiteSettings | null;
}

export function SiteSettingsManager({ initialSettings }: SiteSettingsManagerProps) {
  const [formData, setFormData] = useState({
    businessName: initialSettings?.businessName || "CATWALL",
    tagline: initialSettings?.tagline || "Construction & Interiors",
    phone: initialSettings?.phone || "+977 9824000053",
    whatsappNumber: initialSettings?.whatsappNumber || "9824000053",
    whatsappMessage:
      initialSettings?.whatsappMessage ||
      "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project.",
    email: initialSettings?.email || "info@catwall.com.np",
    officeAddress: initialSettings?.officeAddress || "Kathmandu, Nepal",
    operatingLocations: initialSettings?.operatingLocations || "[\"Kathmandu\", \"Lalitpur\", \"Bhaktapur\", \"Pokhara\"]",
    calculatorDisclaimer:
      initialSettings?.calculatorDisclaimer ||
      "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL.",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update settings");
      }

      setFeedback({ type: "success", msg: "Site configuration saved and cached pages revalidated." });
      setTimeout(() => setFeedback(null), 4000);
    } catch (err: any) {
      setFeedback({ type: "error", msg: err.message || "An error occurred" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-medium text-foreground">
            Brand &amp; Contact Metadata
          </h2>
          <p className="text-xs text-muted font-mono mt-0.5">
            Synchronized across headers, footers, contact views and WhatsApp integrations.
          </p>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 text-xs font-mono flex items-center gap-2 border ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600"
              : "bg-red-500/10 border-red-500/20 text-red-600"
          }`}
        >
          {feedback.type === "success" ? (
            <Check className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{feedback.msg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-6 bg-background border border-border space-y-6 text-xs font-mono">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">Business Name</label>
            <input
              type="text"
              required
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">Tagline</label>
            <input
              type="text"
              required
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">Official Phone</label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">WhatsApp Direct Line Number</label>
            <input
              type="text"
              required
              value={formData.whatsappNumber}
              onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">Official Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-muted block uppercase tracking-wider">Office Physical Address</label>
            <input
              type="text"
              required
              value={formData.officeAddress}
              onChange={(e) => setFormData({ ...formData, officeAddress: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-muted block uppercase tracking-wider">Default WhatsApp Inquiry Message</label>
          <input
            type="text"
            required
            value={formData.whatsappMessage}
            onChange={(e) => setFormData({ ...formData, whatsappMessage: e.target.value })}
            className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground"
          />
        </div>

        <div className="space-y-1">
          <label className="text-muted block uppercase tracking-wider">Cost Calculator Disclaimer</label>
          <textarea
            rows={2}
            value={formData.calculatorDisclaimer}
            onChange={(e) => setFormData({ ...formData, calculatorDisclaimer: e.target.value })}
            className="w-full px-3 py-2 bg-surface border border-border text-foreground focus:outline-none focus:border-foreground resize-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
}
