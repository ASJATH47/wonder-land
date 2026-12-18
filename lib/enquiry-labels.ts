import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * Turns the travel interest id from the form (for example "beaches") into the
 * readable labels saved to the Google Sheet:
 * - English, so the team can sort and filter in one language
 * - the visitor's selected website language, as they saw it on screen
 *
 * Runs on the server only. The labels come from content/*.json, so they always
 * match what the visitor saw.
 */
export function interestLabels(locale: Locale, interestId: string): { english: string; localised: string } {
  const english = getDictionary("en");
  const selected = getDictionary(locale);

  if (!interestId) {
    return { english: "", localised: "" };
  }

  if (interestId === "not-sure") {
    return { english: english.contact.form.notSure, localised: selected.contact.form.notSure };
  }

  const englishItem = english.categories.items.find((item) => item.id === interestId);
  const localisedItem = selected.categories.items.find((item) => item.id === interestId);

  return {
    english: englishItem?.title ?? interestId,
    localised: localisedItem?.title ?? interestId,
  };
}
