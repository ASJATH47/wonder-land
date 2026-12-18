"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, localeLabels, locales, type Locale } from "@/lib/i18n";

type Props = {
  current: Locale;
  label: string;
  /** Visual size: "header" for the desktop bar, "menu" for the mobile menu. */
  variant?: "header" | "menu";
};

/**
 * Switches between English, Tamil and Sinhala.
 * The page stays the same; only the language part of the URL changes (for example /en/about -> /ta/about).
 * The choice is saved in a cookie so the next visit opens in the same language.
 */
export function LanguageSwitcher({ current, label, variant = "header" }: Props) {
  const pathname = usePathname() ?? `/${current}`;

  // Remove the current language from the path, then add the chosen one.
  const restOfPath = pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "") || "";

  function remember(locale: Locale) {
    // One year, for the whole site.
    document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center rounded-full border border-line/70 bg-pill p-[5px] ${
        variant === "menu" ? "w-full justify-between" : ""
      }`}
    >
      {locales.map((locale) => {
        const isActive = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}${restOfPath}`}
            hrefLang={locale}
            lang={locale}
            aria-current={isActive ? "true" : undefined}
            onClick={() => remember(locale)}
            className={`rounded-full px-3 py-1 text-[12px] leading-[16px] font-semibold tracking-[0.5px] transition-colors ${
              isActive ? "bg-forest text-white" : "text-body hover:text-forest"
            }`}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
