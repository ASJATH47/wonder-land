import { SafeImage } from "@/components/ui/SafeImage";
import { images } from "@/lib/images";

type Props = {
  dict: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    imageAlt: string;
  };
};

/**
 * "About Us": photo on the left, title and story on the right.
 * The Figma's statistics (25+, 120+, 3) were removed on the client's instruction
 * until real figures are available.
 */
export function AboutUs({ dict }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line/40 bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <figure className="relative h-80 w-full overflow-hidden rounded-2xl bg-sand shadow-[0_1px_2px_rgba(0,0,0,0.05)] lg:col-span-6 lg:h-[440px]">
          <SafeImage src={images.about} alt={dict.imageAlt} sizes="(min-width: 1024px) 592px, 100vw" />
        </figure>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <h2
            id="about-title"
            className="font-display text-[32px] leading-[40px] font-semibold tracking-[-0.5px] text-charcoal lg:text-[40px] lg:leading-[48px]"
          >
            <span className="block">{dict.titleLine1}</span>
            <span className="block">{dict.titleLine2}</span>
          </h2>

          <p className="text-[16px] leading-[26px] text-body lg:text-[17px] lg:leading-[28px]">{dict.body}</p>
        </div>
      </div>
    </section>
  );
}
