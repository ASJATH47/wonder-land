import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie, locales } from "@/lib/i18n";

/**
 * Sends visitors to a language-prefixed URL.
 *   "/"          -> "/en" (or the language they chose before, or their browser language)
 *   "/about"     -> "/en/about"
 *   "/ta"        -> left alone (already has a language)
 *
 * Requests for /api, Next.js internals and files with an extension (images, fonts)
 * are skipped by the matcher below.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) {
    return NextResponse.next();
  }

  const savedLocale = request.cookies.get(localeCookie)?.value;
  const locale =
    savedLocale && isLocale(savedLocale)
      ? savedLocale
      : detectFromBrowser(request.headers.get("accept-language")) ?? defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

/** Picks the first supported language from the Accept-Language header, e.g. "ta-LK,en;q=0.8". */
function detectFromBrowser(header: string | null) {
  if (!header) return null;
  const requested = header
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase().split("-")[0])
    .filter(Boolean);
  return requested.find((code): code is (typeof locales)[number] => isLocale(code)) ?? null;
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
};
