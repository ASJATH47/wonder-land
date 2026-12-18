import en from "@/content/en.json";
import ta from "@/content/ta.json";
import si from "@/content/si.json";
import type { Locale } from "@/lib/i18n";

/**
 * The shape every language file must follow. TypeScript checks that
 * content/ta.json and content/si.json have exactly the same keys as content/en.json.
 */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, ta, si };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
