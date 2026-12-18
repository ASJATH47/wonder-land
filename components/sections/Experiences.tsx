import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

type Props = {
  dict: {
    title: string;
    body: string;
    items: { label: string; title: string; description: string; alt: string }[];
  };
};

/**
 * "Explore Experiences": four cards with a small label, title and description.
 * The Figma calls these "premium cards". The site uses neutral wording because
 * "premium" can suggest pricing, and this is an information platform.
 */
export function Experiences({ dict }: Props) {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-title"
      className="bg-sand/45 py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-6 lg:px-8">
        <SectionHeading id="experiences-title" title={dict.title} body={dict.body} />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.items.map((item, index) => (
            <li key={item.title} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-line/40 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <div className="relative h-52 w-full overflow-hidden bg-sand">
                  <SafeImage
                    src={images.experiences[index] ?? images.placeholder}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 286px, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-6">
                  <p className="text-[12px] leading-[16px] font-semibold tracking-[0.6px] text-forest uppercase">
                    {item.label}
                  </p>
                  <h3 className="font-display text-[22px] leading-[28px] font-semibold text-charcoal">{item.title}</h3>
                  <p className="text-[15px] leading-[24px] tracking-[0.1px] text-body">{item.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
