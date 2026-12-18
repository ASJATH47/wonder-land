import { ArrowRightIcon } from "@/components/ui/Icons";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

type Props = {
  dict: {
    title: string;
    body: string;
    cta: string;
    explore: string;
    items: { id: string; name: string; description: string; alt: string }[];
  };
};

/**
 * "Popular Destinations": four destination cards in a row.
 * "Explore More" sends visitors to the enquiry form for now.
 * Destination detail pages come later, as agreed in the scope.
 */
export function Destinations({ dict }: Props) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="border-y border-line/40 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-6 lg:px-8">
        <SectionHeading
          id="destinations-title"
          title={dict.title}
          body={dict.body}
          action={
            <a
              href="#contact"
              className="group inline-flex items-center gap-1 rounded-md text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-forest hover:underline"
            >
              {dict.cta}
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-0.5" />
            </a>
          }
        />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.items.map((item) => (
            <li key={item.id} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-line/40 bg-offwhite shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <div className="relative h-56 w-full overflow-hidden bg-sand">
                  <SafeImage
                    src={images.destinations[item.id as keyof typeof images.destinations]}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 286px, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 px-6 pt-6">
                  <h3 className="font-display text-[22px] leading-[28px] font-semibold text-charcoal">{item.name}</h3>
                  <p className="text-[15px] leading-[24px] tracking-[0.1px] text-body">{item.description}</p>
                </div>
                <div className="px-6 pt-4 pb-6">
                  <a
                    href="#contact"
                    aria-label={`${dict.explore}: ${item.name}`}
                    className="group inline-flex items-center gap-1 rounded-md text-[14px] leading-[20px] font-semibold tracking-[0.25px] text-forest hover:underline"
                  >
                    {dict.explore}
                    <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
