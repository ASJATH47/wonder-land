import type { ReactNode } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

type Props = {
  dict: {
    title: string;
    body: string;
    items: { alt: string }[];
  };
};

/**
 * "Photo Gallery": same layout as the Figma.
 *   Phones:   images stacked one per row.
 *   Desktop:  tall image left, two stacked in the middle, tall image right.
 * Images are not clickable yet. A lightbox can be added later if needed.
 */
export function Gallery({ dict }: Props) {
  const [first, second, third, fourth] = dict.items;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-offwhite py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-6 lg:px-8">
        <SectionHeading id="gallery-title" title={dict.title} body={dict.body} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Figure className="h-64 lg:col-span-4 lg:h-[440px]">
            <SafeImage src={images.gallery[0]} alt={first?.alt ?? ""} sizes="(min-width: 1024px) 384px, 100vw" />
          </Figure>

          <div className="flex flex-col gap-4 lg:col-span-4 lg:h-[440px]">
            <Figure className="h-64 lg:h-auto lg:flex-1">
              <SafeImage src={images.gallery[1]} alt={second?.alt ?? ""} sizes="(min-width: 1024px) 384px, 100vw" />
            </Figure>
            <Figure className="h-64 lg:h-auto lg:flex-1">
              <SafeImage src={images.gallery[2]} alt={third?.alt ?? ""} sizes="(min-width: 1024px) 384px, 100vw" />
            </Figure>
          </div>

          <Figure className="h-64 lg:col-span-4 lg:h-[440px]">
            <SafeImage src={images.gallery[3]} alt={fourth?.alt ?? ""} sizes="(min-width: 1024px) 384px, 100vw" />
          </Figure>
        </div>
      </div>
    </section>
  );
}

function Figure({ className, children }: { className: string; children: ReactNode }) {
  return (
    <figure className={`relative overflow-hidden rounded-2xl bg-sand ${className}`}>{children}</figure>
  );
}
