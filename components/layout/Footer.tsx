import { Logo } from "@/components/layout/Logo";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";

type Props = {
  dict: {
    tagline: string;
    quickLinks: string;
    categories: string;
    followUs: string;
    followBody: string;
    copyright: string;
    crafted: string;
    social: { instagram: string; facebook: string; youtube: string; notSet: string };
  };
  nav: {
    home: string;
    destinations: string;
    experiences: string;
    gallery: string;
    about: string;
    contact: string;
  };
  categories: { id: string; title: string }[];
};

/** Site footer on forest green. Four columns on desktop, stacked on phones. */
export function Footer({ dict, nav, categories }: Props) {
  const quickLinks = [
    { href: "#home", label: nav.home },
    { href: "#destinations", label: nav.destinations },
    { href: "#experiences", label: nav.experiences },
    { href: "#gallery", label: nav.gallery },
    { href: "#about", label: nav.about },
    { href: "#contact", label: nav.contact },
  ];

  const socials = [
    { label: dict.social.instagram, url: siteConfig.social.instagram, Icon: InstagramIcon },
    { label: dict.social.facebook, url: siteConfig.social.facebook, Icon: FacebookIcon },
    { label: dict.social.youtube, url: siteConfig.social.youtube, Icon: YouTubeIcon },
  ];

  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <Logo tone="light" />
            <p className="max-w-[280px] text-[15px] leading-[24px] tracking-[0.1px] text-white/80">
              {dict.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[14px] leading-[20px] font-semibold tracking-[0.7px] text-sand uppercase">
              {dict.quickLinks}
            </h3>
            <ul className="flex flex-col gap-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block rounded-md py-0.5 text-[15px] leading-[24px] tracking-[0.1px] text-white/85 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories (same six as the homepage) */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[14px] leading-[20px] font-semibold tracking-[0.7px] text-sand uppercase">
              {dict.categories}
            </h3>
            <ul className="flex flex-col gap-1">
              {categories.map((category) => (
                <li key={category.id}>
                  <a
                    href="#categories"
                    className="inline-block rounded-md py-0.5 text-[15px] leading-[24px] tracking-[0.1px] text-white/85 hover:text-white"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[14px] leading-[20px] font-semibold tracking-[0.7px] text-sand uppercase">
              {dict.followUs}
            </h3>
            <p className="text-[15px] leading-[24px] tracking-[0.1px] text-white/80">{dict.followBody}</p>
            <ul className="mt-2 flex items-center gap-2">
              {socials.map(({ label, url, Icon }) => (
                <li key={label}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-10 items-center justify-center rounded-full border border-white/30 hover:bg-white/10"
                    >
                      <Icon className="size-4" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title={dict.social.notSet}
                      aria-label={`${label}: ${dict.social.notSet}`}
                      className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/40"
                    >
                      <Icon className="size-4" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/20 pt-6 md:flex-row md:items-center">
          <p className="text-[12px] leading-[16px] font-semibold tracking-[0.5px] text-white/75">{dict.copyright}</p>
          <p className="text-[12px] leading-[16px] font-semibold tracking-[0.5px] text-white/75">{dict.crafted}</p>
        </div>
      </div>
    </footer>
  );
}
