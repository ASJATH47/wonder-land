import { siteConfig } from "@/lib/site-config";

/**
 * Builds a WhatsApp "click to chat" link.
 *
 * Example result:
 *   https://wa.me/94771234567?text=Hello%20WONDER%20LAND
 *
 * Returns null when no WhatsApp number has been configured yet, so the
 * button can show a "not set yet" state instead of a broken link.
 */
export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
