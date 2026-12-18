import { CompassIcon } from "@/components/ui/Icons";

type Props = {
  /** Colour of the icon and the words. Header uses forest green, footer uses sand and white. */
  tone?: "forest" | "light";
  href?: string;
};

/** WONDER LAND brand mark: compass icon + wordmark. */
export function Logo({ tone = "forest", href = "#home" }: Props) {
  const iconColour = tone === "forest" ? "text-forest" : "text-sand";
  const wordColour = tone === "forest" ? "text-forest" : "text-white";

  return (
    <a href={href} aria-label="WONDER LAND, back to top" className="flex items-center gap-2 rounded-md">
      <CompassIcon className={`size-7 ${iconColour}`} />
      <span className={`font-display text-[20px] leading-[28px] font-semibold tracking-[0.55px] ${wordColour} lg:text-[22px]`}>
        WONDER LAND
      </span>
    </a>
  );
}
