/**
 * WhatsApp link generator for Nepal.
 * Ensures Nepal phone numbers have proper country code (+977) and text is properly URL-encoded.
 */
export function buildWhatsAppLink(
  phoneNumber: string,
  message: string
): string {
  // Strip non-digits
  let cleanNumber = phoneNumber.replace(/\D/g, "");

  // If number starts with 98 or 97 and is 10 digits, prefix 977
  if (cleanNumber.length === 10 && (cleanNumber.startsWith("98") || cleanNumber.startsWith("97"))) {
    cleanNumber = `977${cleanNumber}`;
  }

  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function shouldShowWhatsAppButton(pathname: string | null): boolean {
  if (!pathname) return true;
  return !pathname.startsWith("/admin");
}
