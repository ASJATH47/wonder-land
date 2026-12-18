import { notFound } from "next/navigation";
import { AboutUs } from "@/components/sections/About";
import { ContactSection } from "@/components/sections/Contact";
import { Destinations } from "@/components/sections/Destinations";
import { Experiences } from "@/components/sections/Experiences";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string }>;
};

/**
 * The homepage. The section order matches the Figma design:
 * Header, Hero, Discover Sri Lanka, Popular Destinations, Explore Experiences,
 * Photo Gallery, About Us, Contact, Footer.
 */
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const lang = locale as Locale;
  const dict = getDictionary(lang);

  return (
    <>
      <Header locale={lang} nav={dict.nav} labels={{ language: dict.language, menuOpen: dict.menuOpen, menuClose: dict.menuClose }} />
      <main id="main">
        <Hero dict={dict.hero} />
        <Categories dict={dict.categories} />
        <Destinations dict={dict.destinations} />
        <Experiences dict={dict.experiences} />
        <Gallery dict={dict.gallery} />
        <AboutUs dict={dict.about} />
        <ContactSection dict={dict.contact} categories={dict.categories.items} locale={lang} />
      </main>
      <Footer dict={dict.footer} nav={dict.nav} categories={dict.categories.items} />
    </>
  );
}
