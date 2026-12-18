# WONDER LAND

A discovery platform for Sri Lanka's beaches, highlands, wildlife, heritage and family attractions.
Built for local and international travellers. Available in **English**, **Tamil** and **Sinhala**.

This is an **information and discovery platform**, not a booking marketplace. There is no payment or booking.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Google Sheets + Apps Script (contact form) · Vercel

---

## 1. Requirements

- Node.js **20.9 or newer** (Next.js 15 requirement). Check with `node -v`.
- npm (comes with Node.js).

## 2. Run the project locally

```bash
# 1. Go into the project folder
cd wonder-land

# 2. Install dependencies (one time)
npm install

# 3. Create your environment file (one time)
cp .env.example .env.local        # Windows: copy .env.example .env.local

# 4. Start the development server
npm run dev
```

Open **http://localhost:3000**. The site redirects to `/en`. Also try:

- http://localhost:3000/ta (Tamil)
- http://localhost:3000/si (Sinhala)

Other commands:

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build (run this before deploying) |
| `npm run start` | Serves the production build locally |
| `npm run typecheck` | Checks TypeScript types without building |

## 3. Add the photos

The photos are not included yet. Follow **`public/images/README.md`** to export them from Figma with the exact file names.
Until then, the site shows a neutral placeholder image.

## 4. Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Never commit `.env.local`.

| Variable | Purpose | Status |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits only, country code first (Sri Lanka = 94) | Placeholder. Required for the WhatsApp button to work. |
| `NEXT_PUBLIC_INSTAGRAM_URL` / `..._FACEBOOK_URL` / `..._YOUTUBE_URL` | Social links | Optional. Shows "link not set yet" when empty. |
| `GOOGLE_APPS_SCRIPT_URL` | Web app URL from Apps Script (ends in `/exec`) | Needed for the contact form. |
| `GOOGLE_APPS_SCRIPT_SECRET` | Shared secret, must match Apps Script | Needed for the contact form. |

Contact details (email, phone, address) are in `lib/site-config.ts`. They come from the Figma sample and must be confirmed.

## 5. Connect the contact form to Google Sheets

Full steps are in the comments at the top of **`google-apps-script/Code.gs`**. In short:

1. **Use the project team's Google account** to create the Sheet, so the team owns the data.
2. Copy the Sheet's ID from its URL.
3. Open **Extensions → Apps Script** from that Sheet, paste `Code.gs`.
4. Add two **Script properties**: `SHEET_ID` and `SHARED_SECRET` (a long random string). Never write the secret into code or into GitHub.
5. Run `setupSheet()` once and approve permissions. This creates the **Enquiries** tab with its headings. Headings are also created automatically if the tab is empty.
6. **Deploy → New deployment → Web app** (Execute as: Me, Who has access: Anyone).
7. Put the web app URL in `GOOGLE_APPS_SCRIPT_URL` and the secret in `GOOGLE_APPS_SCRIPT_SECRET` (in `.env.local` locally, and in Vercel's environment settings).

**Columns in the Enquiries tab**

| Column | Content |
|---|---|
| Received at (sheet time zone) | When the row was written, shown in the Sheet's time zone |
| Enquiry ID | Unique ID made by the website; used to block duplicate rows |
| Name, Email, Message | As typed by the visitor |
| Travel interest (English) | For example "Beaches & Coastal Escapes" or "Not sure yet" |
| Travel interest (selected language) | The same choice in the language the visitor was using |
| Website language | `en`, `ta` or `si` |
| Consent given | "Yes" when the privacy checkbox was ticked (always "Yes" for a saved row) |
| Source | `wonderland-website` |
| Submitted at (website clock, ISO) | The time the browser sent it, in ISO format |

**Upgrading an existing Sheet:** the earlier version used 8 columns. If the Enquiries tab already has the old headings, rename it (for example "Enquiries (old)") and run `setupSheet()` so a new tab with the new headings is created. Do not add the new columns under the old ones.

**How it works:** the visitor's browser sends the form to `/api/contact` on your site. The server checks the data, removes spam, adds the English and selected-language interest labels, then forwards it to Apps Script. Apps Script checks the data again, writes one row (with a lock, so simultaneous submissions do not clash) and replies with `status: "saved"` and the same ID. The website shows the thank-you message **only** after that reply. If the save cannot be confirmed, the visitor sees the error message instead. The URL and secret are never sent to the browser.

**Test it (after deploying a new version of the script):**

1. Open the web app URL (`/exec`) in a browser. It should show `{"service":"WONDER LAND enquiries","status":"ready"}`. This only confirms the script is running, not that rows are saved.
2. Submit the form on the local site with a valid name, email, message and ticked consent. You should see the thank-you message, and one new row in **Enquiries** with the English and selected-language interest labels.
3. Submit the form with the consent box unticked. The browser should show the consent message and no row should be added.
4. Submit with a wrong secret (change `GOOGLE_APPS_SCRIPT_SECRET` temporarily). The site should show the error message, not the thank-you message, and no row should be added.
5. Temporarily set a wrong `GOOGLE_APPS_SCRIPT_URL`. The site should show the error message.
6. Check that the time in "Received at" matches the Sheet's time zone (File → Settings).

**Not yet included (planned before launch):** Cloudflare Turnstile (bot check), a confirmation email (not planned), and the Privacy Notice page itself.

## 6. WhatsApp

The WhatsApp button uses a **click-to-chat** link (`https://wa.me/<number>?text=...`).
It opens WhatsApp with a greeting already typed in, and the visitor presses send.
No WhatsApp Business API is needed. The message text is translated in each language file.

## 7. Languages

- Language files: `content/en.json`, `content/ta.json`, `content/si.json`.
- Each file must have the same keys. TypeScript reports an error if one is missing.
- Pages are at `/en`, `/ta` and `/si`. The visitor's choice is remembered in a cookie.
- Tamil and Sinhala use the Noto Sans fonts. Playfair Display and Raleway are used for English only.
- **The Tamil and Sinhala text was drafted without a native-speaker review. Have it checked before launch.**

## 8. Deploy to Vercel

1. Push this project to GitHub (or GitLab / Bitbucket).
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Framework preset: **Next.js** (detected automatically). Leave build settings as they are.
4. Under **Environment Variables**, add everything from `.env.example` with your real values.
5. Click **Deploy**. Vercel gives you a preview URL; each push to the main branch redeploys.

## 9. Project structure

```
wonder-land/
├─ app/
│  ├─ [locale]/             language-prefixed pages (/en, /ta, /si)
│  │  ├─ layout.tsx          fonts, <html lang>, page metadata
│  │  └─ page.tsx            homepage: assembles the sections in order
│  ├─ api/contact/route.ts   server endpoint for the enquiry form
│  └─ globals.css            design tokens (colours, fonts) from the Figma
├─ components/
│  ├─ layout/                Header, Footer, Logo, LanguageSwitcher
│  ├─ sections/              Hero, Categories, Destinations, Experiences,
│  │                         Gallery, About, Contact (one file per Figma section)
│  ├─ contact/ContactForm.tsx
│  └─ ui/                    Icons, SafeImage, SectionHeading, WhatsAppButton, buttonStyles
├─ content/                  en.json, ta.json, si.json (all visible text)
├─ lib/
│  ├─ i18n.ts                language list and cookie name
│  ├─ dictionaries.ts        loads the right language file
│  ├─ images.ts              photo file paths
│  ├─ site-config.ts         contact details and social links
│  ├─ whatsapp.ts            builds the WhatsApp link
│  ├─ contact-validation.ts  form rules (used in browser and server)
│  └─ enquiry-labels.ts      turns the interest choice into the labels saved to the Sheet
├─ middleware.ts             sends / to /en (or the saved language)
├─ google-apps-script/Code.gs  paste into Google Apps Script
├─ public/images/            photos (see its README)
└─ .env.example              list of environment variables
```

## 10. Placeholders and items to confirm before launch

| Item | Where | Status |
|---|---|---|
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER` | PLACEHOLDER, not set |
| Social media links | `NEXT_PUBLIC_*_URL` | PLACEHOLDER, not set |
| Email, phone, address | `lib/site-config.ts` | From the Figma sample, confirm |
| Statistics (25+, 120+, 3) | Removed | Removed until real figures are available. To restore, add a `stats` list to the About section. |
| "Curated Experiences" (was "Verified Experiences") | `content/*.json` | Changed so the site does not claim verification that has not happened |
| Photos | `public/images/` | To be exported from Figma; 2 photos have no source in the file |
| Privacy Notice link | `lib/site-config.ts` (`privacyNoticeUrl`) | PLACEHOLDER (`#privacy-notice`). Write the Privacy Notice and replace the link before launch. The consent checkbox links to it. |
| Google account for the Sheet and Apps Script | Google Workspace / Google account | To be set up by the project team. Not yet created. |
| Google credentials and secrets | Vercel and `.env.local` only | Not yet configured. Never commit them. |
| Tamil and Sinhala text | `content/ta.json`, `content/si.json` | Needs native-speaker review (includes the new consent wording) |
| Destination, experience and category pages | — | Later phase, as agreed |
| Tablet and mobile designs | — | Built to sensible breakpoints; check against the design when available |

## 11. Accessibility and performance notes

- Keyboard focus is visible on every link and button.
- Every photo has descriptive alt text, translated in each language.
- Images load lazily, except the hero, which loads first.
- Motion is reduced automatically for visitors who ask for less motion.
- Run Lighthouse (Chrome DevTools → Lighthouse) after deploying to check scores.
