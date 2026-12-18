/**
 * Language settings used across the site.
 * To add a language later: add its code here, add content/<code>.json,
 * and add its font in app/[locale]/layout.tsx.
 */
export const locales = ["en", "ta", "si"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Short labels shown in the language switcher, in the language's own script. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  ta: "தமிழ்",
  si: "සිංහල",
};

/** Cookie that remembers the visitor's language choice. */
export const localeCookie = "wonderland-locale";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
