import type { Metadata } from "next";
import {
  Noto_Sans_Sinhala,
  Noto_Sans_Tamil,
  Playfair_Display,
  Raleway,
  Source_Code_Pro,
} from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, locales, type Locale } from "@/lib/i18n";

/* Fonts. Each one becomes a CSS variable used in app/globals.css. */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

/* Used in the Figma for numbers and the phone number. */
const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-code",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-tamil",
  display: "swap",
  preload: false,
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sinhala",
  display: "swap",
  preload: false,
});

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

  const fontVariables = [
    playfair.variable,
    raleway.variable,
    sourceCodePro.variable,
    notoTamil.variable,
    notoSinhala.variable,
  ].join(" ");

  return (
    <html lang={locale} className={fontVariables}>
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
