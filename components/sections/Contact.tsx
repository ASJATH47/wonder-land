import { ContactForm, type ContactFormLabels } from "@/components/contact/ContactForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

type Props = {
  dict: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    addressTitle: string;
    emailTitle: string;
    phoneTitle: string;
    whatsappCta: string;
    whatsappMessage: string;
    whatsappNotSet: string;
    form: ContactFormLabels;
  };
  categories: { id: string; title: string }[];
  locale: Locale;
};

/**
 * "Let's Plan Your Next Adventure": contact details, WhatsApp button, and the enquiry form.
 * The form is for enquiries only. It does not take bookings or payments.
 */
export function ContactSection({ dict, categories, locale }: Props) {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-offwhite py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: details and WhatsApp */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <h2
              id="contact-title"
              className="font-display text-[32px] leading-[40px] font-semibold tracking-[-0.5px] text-charcoal lg:text-[40px] lg:leading-[48px]"
            >
              <span className="block">{dict.titleLine1}</span>
              <span className="block">{dict.titleLine2}</span>
            </h2>
            <p className="text-[16px] leading-[26px] text-body lg:text-[17px] lg:leading-[28px]">{dict.body}</p>
          </div>

          <ul className="flex flex-col gap-5">
            <li className="flex gap-4">
              <MapPinIcon className="mt-0.5 size-[22px] shrink-0 text-forest" />
              <div className="flex flex-col gap-0.5">
                <p className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">{dict.addressTitle}</p>
                <p className="text-[15px] leading-[24px] tracking-[0.1px] text-body">{siteConfig.address}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <MailIcon className="mt-0.5 size-[22px] shrink-0 text-forest" />
              <div className="flex flex-col gap-0.5">
                <p className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">{dict.emailTitle}</p>
                <a href={`mailto:${siteConfig.email}`} className="rounded-md text-[15px] leading-[24px] tracking-[0.1px] text-body hover:text-forest hover:underline">
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <PhoneIcon className="mt-0.5 size-[22px] shrink-0 text-forest" />
              <div className="flex flex-col gap-0.5">
                <p className="text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-charcoal">{dict.phoneTitle}</p>
                <a href={phoneHref} className="rounded-md font-mono text-[13px] leading-[18px] font-medium text-body hover:text-forest hover:underline">
                  {siteConfig.phone}
                </a>
              </div>
            </li>
          </ul>

          <div>
            <WhatsAppButton
              label={dict.whatsappCta}
              message={dict.whatsappMessage}
              notSetLabel={dict.whatsappNotSet}
            />
          </div>
        </div>

        {/* Right: enquiry form */}
        <div className="rounded-2xl border border-line/60 bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:p-8 lg:col-span-7">
          <ContactForm labels={dict.form} categories={categories} locale={locale} />
        </div>
      </div>
    </section>
  );
}
