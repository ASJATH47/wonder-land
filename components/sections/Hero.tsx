import { SafeImage } from "@/components/ui/SafeImage";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { images } from "@/lib/images";

type Props = {
  dict: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
};

/**
 * Full-width hero with the sunrise photo and a dark gradient, so the white text stays readable.
 * Gradient matches the Figma: charcoal at 85% on the left, fading to 45% on the right.
 */
export function Hero({ dict }: Props) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-charcoal lg:min-h-[680px]">
      <div className="absolute inset-0 -z-20">
        <SafeImage src={images.hero} alt={dict.imageAlt} priority sizes="100vw" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(37,37,37,0.85)_0%,rgba(37,37,37,0.65)_50%,rgba(37,37,37,0.45)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1280px] px-6 py-24 lg:px-8 lg:py-24">
        <div className="flex max-w-[672px] flex-col gap-6">
          <h1
            id="hero-title"
            className="font-display text-[40px] leading-[48px] font-semibold tracking-[-0.5px] text-white lg:text-[60px] lg:leading-[68px] lg:tracking-[-0.75px]"
          >
            <span className="block">{dict.titleLine1}</span>
            <span className="block">{dict.titleLine2}</span>
          </h1>

          <p className="max-w-[640px] text-[16px] leading-[26px] text-white/95 lg:text-[17px] lg:leading-[28px]">
            {dict.body}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#destinations" className={buttonStyles.primary}>
              {dict.primaryCta}
            </a>
            <a href="#experiences" className={buttonStyles.secondary}>
              {dict.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
