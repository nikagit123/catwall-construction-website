import { z } from "zod";
import { isValidNepalPhone } from "@/lib/nepal/phone";

export const enquirySchema = z.object({
  projectType: z.string().min(1, "Please select a project type"),
  provinceId: z.string().optional().nullable(),
  districtId: z.string().optional().nullable(),
  locationArea: z.string().min(2, "Please provide your project location or area").max(100),
  areaValue: z.number().positive("Area must be greater than 0").optional().nullable(),
  areaUnit: z.enum(["sq_ft", "sq_m"]).default("sq_ft"),
  projectStatus: z.string().min(1, "Please select the current stage of your project"),
  description: z.string().min(10, "Please describe your project requirements (min 10 characters)").max(2000),
  preferredStyle: z.string().max(100).optional().nullable(),
  budgetRange: z.string().max(100).optional().nullable(),
  expectedStartDate: z.string().max(50).optional().nullable(),
  floorsCount: z.number().int().positive().optional().nullable(),
  fullName: z.string().min(2, "Please enter your full name").max(80),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().refine(isValidNepalPhone, "Please enter a valid Nepal phone number (e.g. +977 98XXXXXXXX)"),
  company: z.string().max(100).optional().nullable(),
  preferredContactMethod: z.enum(["PHONE", "WHATSAPP", "EMAIL"]).default("PHONE"),
  estimateRecordId: z.string().optional().nullable(),
  // Honeypot field - must remain empty
  website: z.string().max(0, "Spam detected").optional().nullable(),
  // Bot timing check
  submissionTimeMs: z.number().min(3000, "Submission too fast").optional().nullable(),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
