/**
 * File upload validation rules
 * Whitelist: PDF, JPG, JPEG, PNG, WEBP, DWG
 * Max 10MB per file
 */

export const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/acad",
  "application/x-dwg",
  "image/vnd.dwg",
];

export const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png", ".webp", ".dwg"];

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateUploadFile(file: { name: string; size: number; type: string }): {
  valid: boolean;
  error?: string;
} {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: "File exceeds 10MB size limit" };
  }

  const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return { valid: false, error: `Invalid file extension '${ext}'. Allowed: .pdf, .jpg, .png, .webp, .dwg` };
  }

  // If MIME is provided and not generic octet-stream, check against whitelist
  if (file.type && file.type !== "application/octet-stream" && !ALLOWED_MIME_TYPES.includes(file.type)) {
    return { valid: false, error: `Invalid MIME type '${file.type}'` };
  }

  return { valid: true };
}
