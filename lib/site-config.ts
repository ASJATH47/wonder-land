/**
 * Contact details and links.
 *
 * IMPORTANT: Only put real, confirmed details here.
 * - Values marked PLACEHOLDER are not confirmed yet. Replace them before launch.
 * - Values marked FROM FIGMA came from the sample text in the Figma design.
 *   Confirm them with the client before launch.
 * - Social links and the WhatsApp number come from environment variables
 *   (see .env.example). When a value is empty, the site shows the item as
 *   "not set yet" instead of linking to a fake address.
 */
export const siteConfig = {
  /** WhatsApp number, digits only, country code first, e.g. 94771234567. PLACEHOLDER. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",

  /** FROM FIGMA. Confirm before launch. */
  email: "hello@wonderland.lk",
  /** FROM FIGMA. Confirm before launch. */
  phone: "+94 11 245 8890",
  /** FROM FIGMA. Confirm before launch. */
  address: "42 Galle Face Terrace, Colombo 03, Sri Lanka",

  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
  },

  /**
   * PLACEHOLDER. The Privacy Notice has not been written yet.
   * Replace with the real page address (for example "/en/privacy" or a full URL) before launch.
   */
  privacyNoticeUrl: "#privacy-notice",
} as const;
