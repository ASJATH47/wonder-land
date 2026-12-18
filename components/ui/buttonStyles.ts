/**
 * Button looks shared by the header, hero, destinations, and contact form.
 * Matches the Figma buttons: fully rounded, 14px semibold text, 0.25px letter spacing.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-[14px] leading-[20px] font-semibold tracking-[0.25px] whitespace-nowrap transition-colors duration-200";

export const buttonStyles = {
  primary: `${base} bg-forest px-8 py-3.5 text-white hover:bg-forest/90`,
  secondary: `${base} bg-sand px-8 py-3.5 text-charcoal hover:bg-sand/80`,
  /** Smaller button used in the header */
  compact: `${base} bg-forest px-6 py-2.5 text-white hover:bg-forest/90`,
  disabled: `${base} cursor-not-allowed bg-forest/40 px-8 py-3.5 text-white`,
} as const;
