import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, locales, type Locale } from "@/lib/i18n";

/*
  FONTS
  Loaded from Google Fonts as a normal stylesheet in the browser, not downloaded
  during the build. This means the build does not depend on Google being reachable.
  Font names are used directly in app/globals.css (--font-display, --font-body, etc.).

  Playfair Display: English headings
  Raleway: English body text
  Source Code Pro: numbers and the phone number
  Noto Sans Tamil: Tamil text
  Noto Sans Sinhala: Sinhala text

  Google serves each script in small pieces (unicode-range), so Tamil and Sinhala
  files are only downloaded on pages that contain that script.
*/
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?" +
  [
    "family=Playfair+Display:wght@400;600;700",
    "family=Raleway:wght@400;500;600;700",
    "family=Source+Code+Pro:wght@400;500;600",
    "family=Noto+Sans+Tamil:wght@400;500;600;700",
    "family=Noto+Sans+Sinhala:wght@400;500;600;700",
  ].join("&") +
  "&display=swap";

/* Build one page per language: /en, /ta, /si. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

/**
 * The root layout for every page. It sets <html lang="..."> so browsers,
 * screen readers and search engines know the page language.
 */
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="font-body min-h-screen bg-offwhite text-body antialiased">
        {children}
      </body>
    </html>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const dictionary = getDictionary(locale as Locale);

  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    alternates: {
      languages: {
        en: "/en",
        ta: "/ta",
        si: "/si",
      },
    },
    openGraph: {
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      locale,
      type: "website",
    },
  };
}
