"use client";

import { useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  nav: {
    home: string;
    destinations: string;
    experiences: string;
    gallery: string;
    about: string;
    contact: string;
    exploreNow: string;
  };
  labels: {
    language: string;
    menuOpen: string;
    menuClose: string;
  };
};

/**
 * Top navigation bar.
 * Desktop (1024px and up): logo, six links, language switcher, "Explore Now".
 * Tablet and mobile: logo, language switcher, and a menu button that opens the links.
 */
export function Header({ locale, nav, labels }: Props) {
  const [open, setOpen] = useState(false);

  // The six links from the Figma header. Each one jumps to a section on the homepage.
  const links = [
    { href: "#home", label: nav.home, active: true },
    { href: "#destinations", label: nav.destinations, active: false },
    { href: "#experiences", label: nav.experiences, active: false },
    { href: "#gallery", label: nav.gallery, active: false },
    { href: "#about", label: nav.about, active: false },
    { href: "#contact", label: nav.contact, active: false },
  ];

  return (
    <header className="relative z-40 border-b border-line/40 bg-offwhite">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.active ? "location" : undefined}
                  className={`rounded-md text-[14px] leading-[20px] font-semibold tracking-[0.25px] transition-colors hover:text-forest ${
                    link.active ? "text-forest" : "text-charcoal"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop controls */}
        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher current={locale} label={labels.language} />
          <a href="#categories" className={buttonStyles.compact}>
            {nav.exploreNow}
          </a>
        </div>

        {/* Mobile and tablet controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher current={locale} label={labels.language} />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.menuClose : labels.menuOpen}
            onClick={() => setOpen((value) => !value)}
            className="flex size-11 items-center justify-center rounded-full text-charcoal hover:bg-sand/50"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line/40 bg-offwhite lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-[1280px] flex-col gap-1 px-6 py-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-2 py-3 text-[16px] font-semibold ${
                link.active ? "text-forest" : "text-charcoal"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#categories"
            onClick={() => setOpen(false)}
            className={`${buttonStyles.compact} mt-4 self-start`}
          >
            {nav.exploreNow}
          </a>
        </nav>
      </div>
    </header>
  );
}
