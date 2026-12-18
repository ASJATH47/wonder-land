import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

type Props = {
  dict: {
    title: string;
    body: string;
    items: { id: string; title: string; description: string; alt: string }[];
  };
};

/**
 * "Discover Sri Lanka": six category cards in a 3 x 2 grid on desktop.
 * Cards are the same height in each row (the Figma had two slightly different heights).
 * The cards are not links yet, because the category pages are not part of this first phase.
 */
export function Categories({ dict }: Props) {
  return (
    <section id="categories" aria-labelledby="categories-title" className="bg-offwhite py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-6 lg:px-8">
        <SectionHeading id="categories-title" title={dict.title} body={dict.body} />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dict.items.map((item) => (
            <li key={item.id} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-line/40 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <div className="relative h-56 w-full overflow-hidden bg-sand">
                  <SafeImage
                    src={images.categories[item.id as keyof typeof images.categories]}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-6">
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
