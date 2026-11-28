import { describe, it, expect } from "vitest";
import { buildWhatsAppLink, shouldShowWhatsAppButton } from "@/lib/nepal/whatsapp";

describe("WhatsApp Link Generator and Display Logic (F-004)", () => {
  it("prefixes 977 for 10-digit Nepal mobile numbers", () => {
    const url = buildWhatsAppLink("9812345678", "Hello CATWALL");
    expect(url).toContain("https://wa.me/9779812345678");
  });

  it("handles numbers already formatted with country code and symbols", () => {
    const url = buildWhatsAppLink("+977 9812-345678", "Hello CATWALL");
    expect(url).toContain("https://wa.me/9779812345678");
  });

  it("properly encodes special characters and spaces in message", () => {
    const message = "Hello CATWALL, I would like to discuss a project!";
    const url = buildWhatsAppLink("9800000000", message);
    expect(url).toContain(encodeURIComponent(message));
  });

  it("shows WhatsApp button on public routes", () => {
    expect(shouldShowWhatsAppButton("/")).toBe(true);
    expect(shouldShowWhatsAppButton("/about")).toBe(true);
    expect(shouldShowWhatsAppButton("/services")).toBe(true);
    expect(shouldShowWhatsAppButton("/projects")).toBe(true);
    expect(shouldShowWhatsAppButton("/contact")).toBe(true);
    expect(shouldShowWhatsAppButton("/cost-calculator")).toBe(true);
    expect(shouldShowWhatsAppButton("/insights/sample-guide")).toBe(true);
  });

  it("hides WhatsApp button on all /admin routes", () => {
    expect(shouldShowWhatsAppButton("/admin")).toBe(false);
    expect(shouldShowWhatsAppButton("/admin/login")).toBe(false);
    expect(shouldShowWhatsAppButton("/admin/enquiries")).toBe(false);
    expect(shouldShowWhatsAppButton("/admin/pricing")).toBe(false);
  });
});
