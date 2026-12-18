import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/contact-validation";
import { interestLabels } from "@/lib/enquiry-labels";

/**
 * POST /api/contact
 *
 * 1. Checks the form data on the server (never trust the browser alone).
 * 2. Ignores submissions that filled in the hidden "website" field (spam bots).
 * 3. Sends the enquiry to the Google Apps Script web app, which writes it to a Google Sheet.
 * 4. Only answers ok: true when Apps Script confirms it saved THIS enquiry (same id).
 *
 * The Apps Script URL and secret stay on the server, so visitors never see them.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  // Honeypot: checked first, so bots that fill the hidden field always get the silent success,
  // whether or not they also ticked the consent box.
  const honeypot = typeof body === "object" && body !== null ? (body as { website?: unknown }).website : undefined;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "validation", errors: result.errors }, { status: 400 });
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;
  if (!scriptUrl || !secret) {
    // Configuration problem: log it for the developer, tell the visitor only that it failed.
    console.error("Contact form: GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_SECRET is not set.");
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 500 });
  }

  const { website: _ignored, ...enquiry } = result.data;
  const id = randomUUID();
  const labels = interestLabels(enquiry.locale, enquiry.interest);

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        name: enquiry.name,
        email: enquiry.email,
        message: enquiry.message,
        interest: enquiry.interest,
        interestEnglish: labels.english,
        interestLocalised: labels.localised,
        locale: enquiry.locale,
        consent: enquiry.consent,
        source: "wonderland-website",
        submittedAt: new Date().toISOString(),
        secret,
      }),
      redirect: "follow",
      cache: "no-store",
    });

    // A save counts only when the script answers with status "saved" and the same id.
    // Anything else (a login page, an error, the old script version) is a failure.
    const payload = (await response.json().catch(() => null)) as { status?: string; id?: string } | null;
    const confirmed = response.ok && payload?.status === "saved" && payload?.id === id;
    if (!confirmed) {
      console.error("Contact form: Apps Script did not confirm the save.", response.status, payload?.status);
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Apps Script.", error);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
