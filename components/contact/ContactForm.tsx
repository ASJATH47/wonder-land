"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { validateEnquiry } from "@/lib/contact-validation";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export type ContactFormLabels = {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  interest: string;
  interestPlaceholder: string;
  notSure: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  requiredField: string;
  invalidEmail: string;
  messageTooShort: string;
  /** Consent sentence. Contains the text "{privacyLink}", which becomes a link. */
  consent: string;
  privacyLink: string;
  consentRequired: string;
};

type Props = {
  labels: ContactFormLabels;
  categories: { id: string; title: string }[];
  locale: Locale;
};

type FieldErrors = Partial<Record<"name" | "email" | "message" | "consent", string>>;
type Status = "idle" | "sending" | "success" | "error";

type FormValues = {
  name: string;
  email: string;
  interest: string;
  message: string;
  consent: boolean;
  website: string;
};

const EMPTY_VALUES: FormValues = { name: "", email: "", interest: "", message: "", consent: false, website: "" };

const inputClass =
  "w-full rounded-none border border-line bg-offwhite px-4 py-3 text-[15px] leading-[24px] tracking-[0.1px] text-charcoal placeholder:text-body/70 focus:border-forest focus:outline-none";

/** Puts the privacy link into the consent sentence, where "{privacyLink}" appears. */
function consentContent(text: string, linkText: string): ReactNode {
  const [before, after = ""] = text.split("{privacyLink}");
  return (
    <>
      {before}
      <a href={siteConfig.privacyNoticeUrl} className="text-forest underline underline-offset-2">
        {linkText}
      </a>
      {after}
    </>
  );
}

/**
 * The enquiry form. It checks the fields in the browser first, then sends them to
 * /api/contact, which saves them to Google Sheets (see google-apps-script/Code.gs).
 * The success message only appears when the server confirms the enquiry was saved.
 */
export function ContactForm({ labels, categories, locale }: Props) {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const check = validateEnquiry({ ...values, locale });
    if (!check.ok) {
      const messages: FieldErrors = {};
      for (const [field, key] of Object.entries(check.errors)) {
        messages[field as keyof FieldErrors] = labels[key as keyof ContactFormLabels];
      }
      setErrors(messages);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.data),
      });
      // The route only returns ok: true after Google Sheets confirms the row was saved.
      const payload = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (!response.ok || payload?.ok !== true) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setValues(EMPTY_VALUES);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5" aria-label={labels.submit}>
      {/* Honeypot: hidden from people, visible to some bots. Must stay empty. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-name" className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">
            {labels.name}
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={`${inputClass} ${errors.name ? "border-red-700" : ""}`}
          />
          {errors.name ? (
            <p id="enquiry-name-error" className="text-[13px] leading-[18px] text-red-700">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-email" className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">
            {labels.email}
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={`${inputClass} ${errors.email ? "border-red-700" : ""}`}
          />
          {errors.email ? (
            <p id="enquiry-email-error" className="text-[13px] leading-[18px] text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="enquiry-interest" className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">
          {labels.interest}
        </label>
        <select
          id="enquiry-interest"
          name="interest"
          value={values.interest}
          onChange={(event) => update("interest", event.target.value)}
          className={`${inputClass} appearance-none bg-[length:16px] bg-[right_16px_center] bg-no-repeat`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23404944' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            {labels.interestPlaceholder}
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
          <option value="not-sure">{labels.notSure}</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="enquiry-message" className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">
          {labels.message}
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          placeholder={labels.messagePlaceholder}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={`${inputClass} resize-y ${errors.message ? "border-red-700" : ""}`}
        />
        {errors.message ? (
          <p id="enquiry-message-error" className="text-[13px] leading-[18px] text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3">
          <input
            id="enquiry-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "enquiry-consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-forest"
          />
          <label htmlFor="enquiry-consent" className="text-[14px] leading-[22px] text-body">
            {consentContent(labels.consent, labels.privacyLink)}
          </label>
        </div>
        {errors.consent ? (
          <p id="enquiry-consent-error" className="text-[13px] leading-[18px] text-red-700">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col items-start gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${buttonStyles.primary} disabled:cursor-wait disabled:opacity-70`}
        >
          {status === "sending" ? labels.sending : labels.submit}
        </button>

        {status === "success" ? (
          <p role="status" className="text-[15px] leading-[24px] text-forest">
            {labels.success}
          </p>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="text-[15px] leading-[24px] text-red-700">
            {labels.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
