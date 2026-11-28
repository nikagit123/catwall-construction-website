import { describe, it, expect } from "vitest";
import { validateUploadFile, MAX_FILE_SIZE_BYTES } from "@/lib/storage/validate";

describe("Upload Validation (F-023)", () => {
  it("accepts valid PDF and CAD/image formats under 10MB", () => {
    expect(validateUploadFile({ name: "floor_plan.pdf", size: 2 * 1024 * 1024, type: "application/pdf" }).valid).toBe(true);
    expect(validateUploadFile({ name: "site_elevation.dwg", size: 5 * 1024 * 1024, type: "application/octet-stream" }).valid).toBe(true);
    expect(validateUploadFile({ name: "render.jpg", size: 1 * 1024 * 1024, type: "image/jpeg" }).valid).toBe(true);
    expect(validateUploadFile({ name: "elevation.png", size: 4 * 1024 * 1024, type: "image/png" }).valid).toBe(true);
  });

  it("rejects files larger than 10MB", () => {
    const res = validateUploadFile({
      name: "heavy_drawing.pdf",
      size: MAX_FILE_SIZE_BYTES + 1024,
      type: "application/pdf",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("10MB");
  });

  it("rejects disallowed file extensions (e.g. executable, script, html)", () => {
    expect(validateUploadFile({ name: "malicious.exe", size: 1000, type: "application/octet-stream" }).valid).toBe(false);
    expect(validateUploadFile({ name: "script.sh", size: 1000, type: "text/x-sh" }).valid).toBe(false);
    expect(validateUploadFile({ name: "index.html", size: 1000, type: "text/html" }).valid).toBe(false);
  });
});
