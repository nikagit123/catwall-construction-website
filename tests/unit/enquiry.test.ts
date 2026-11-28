import { describe, it, expect } from "vitest";
import { enquirySchema } from "@/lib/validation/enquiry";

describe("Enquiry Schema & Validation (F-021)", () => {
  const validPayload = {
    projectType: "residential-construction",
    locationArea: "Budhanilkantha, Kathmandu",
    projectStatus: "Planning",
    description: "Looking to build a 3-storey contemporary residential villa with seismic specifications.",
    fullName: "Aayush Sharma",
    email: "aayush@example.com",
    phone: "+977 9824000053",
    preferredContactMethod: "PHONE" as const,
    submissionTimeMs: 4500,
  };

  it("accepts valid enquiry data", () => {
    const res = enquirySchema.safeParse(validPayload);
    expect(res.success).toBe(true);
  });

  it("rejects honeypot bot submissions when website is filled", () => {
    const res = enquirySchema.safeParse({
      ...validPayload,
      website: "http://spam-bot.xyz",
    });
    expect(res.success).toBe(false);
  });

  it("rejects submissions that are too fast (< 3000ms)", () => {
    const res = enquirySchema.safeParse({
      ...validPayload,
      submissionTimeMs: 1200,
    });
    expect(res.success).toBe(false);
  });

  it("rejects invalid Nepal phone format", () => {
    const res = enquirySchema.safeParse({
      ...validPayload,
      phone: "123456",
    });
    expect(res.success).toBe(false);
  });
});
