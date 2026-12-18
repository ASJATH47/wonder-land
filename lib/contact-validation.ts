import { locales, type Locale } from "@/lib/i18n";

/**
 * Shared rules for the contact form.
 * Used in the browser (to show errors early) and on the server (to protect the
 * Google Sheet from bad or spam data). The server check is the one that matters.
 *
 * The Google Apps Script repeats the length limits below as a second line of defence.
 * If you change a limit here, change it in google-apps-script/Code.gs too.
 */

/** The only travel interest values the form can send. "" means no choice. */
export const INTEREST_IDS = [
  "beaches",
  "mountains",
  "heritage",
  "wildlife",
  "adventure",
  "entertainment",
  "not-sure",
] as const;

export type EnquiryInput = {
  name: string;
  email: string;
  /** One of INTEREST_IDS, or "" when the visitor did not choose. */
  interest: string;
  message: string;
  locale: Locale;
  /** True only when the visitor ticked the privacy consent checkbox. */
  consent: boolean;
  /** Hidden "honeypot" field. Real visitors leave it empty; bots often fill it in. */
  website: string;
};

export type FieldErrorKey = "requiredField" | "invalidEmail" | "messageTooShort" | "consentRequired";

export type ValidationResult =
  | { ok: true; data: EnquiryInput }
  | { ok: false; errors: Partial<Record<"name" | "email" | "message" | "consent", FieldErrorKey>> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ENQUIRY_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  message: { min: 5, max: 2000 },
  website: { max: 200 },
} as const;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Checks a raw form submission. Returns cleaned data or the error keys to show.
 */
export function validateEnquiry(input: unknown): ValidationResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  const name = text(raw.name, ENQUIRY_LIMITS.name.max);
  const email = text(raw.email, ENQUIRY_LIMITS.email.max);
  const message = text(raw.message, ENQUIRY_LIMITS.message.max);
  const website = text(raw.website, ENQUIRY_LIMITS.website.max);
  const consent = raw.consent === true;

  const requestedInterest = text(raw.interest, 40);
  const interest = (INTEREST_IDS as readonly string[]).includes(requestedInterest) ? requestedInterest : "";

  const locale = (locales as readonly string[]).includes(String(raw.locale))
    ? (raw.locale as Locale)
    : "en";

  const errors: Extract<ValidationResult, { ok: false }>["errors"] = {};

  if (name.length < ENQUIRY_LIMITS.name.min) {
    errors.name = "requiredField";
  }
  if (!email) {
    errors.email = "requiredField";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "invalidEmail";
  }
  if (!message) {
    errors.message = "requiredField";
  } else if (message.length < ENQUIRY_LIMITS.message.min) {
    errors.message = "messageTooShort";
  }
  if (!consent) {
    errors.consent = "consentRequired";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { name, email, interest, message, locale, consent, website },
  };
}
