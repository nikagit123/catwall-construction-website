/**
 * Nepal Phone Number Validation Utility
 * Supports mobile numbers (NTC, Ncell, Smart Cell) and landlines
 * Mobile format: 98XXXXXXXX, 97XXXXXXXX (10 digits)
 * Optional country code +977 or 977
 */

// Mobile: exactly 10 digits starting with 98, 97, or 96 (optionally with +977 or 977 prefix)
export const NEPAL_MOBILE_REGEX = /^(?:\+?977[- ]?)?9[6-8]\d{8}$/;

// Landlines in Nepal:
// Kathmandu: (01 or +977 1) followed by exactly 7 digits
// Other districts: (0XX or +977 XX) followed by 6-7 digits
export const NEPAL_LANDLINE_REGEX = /^(?:\+?977[- ]?)?(?:(?:01|1)\d{7}|0[2-9]\d{6,7})$/;

export function isValidNepalPhone(phone: string): boolean {
  if (!phone || typeof phone !== "string") return false;
  const cleanPhone = phone.trim().replace(/[\s-]/g, "");

  // Must have reasonable length
  if (cleanPhone.length < 8 || cleanPhone.length > 14) return false;

  // Check mobile first
  if (NEPAL_MOBILE_REGEX.test(cleanPhone)) return true;

  // Check landline
  if (NEPAL_LANDLINE_REGEX.test(cleanPhone)) return true;

  return false;
}

export function formatNepalPhone(phone: string): string {
  if (!phone) return "";
  const clean = phone.trim().replace(/[^\d+]/g, "");

  // If 10 digits starting with 97/98, prefix with +977
  if (/^9[78]\d{8}$/.test(clean)) {
    return `+977 ${clean}`;
  }

  return clean;
}
