import type { ReactNode } from "react";

type Props = {
  /** Heading text. Use \n-free strings; the layout wraps long titles itself. */
  title: ReactNode;
  /** Short line under the heading. Optional. */
  body?: string;
  /** Use "left" (default) or "split" to put extra content (like a link) on the right. */
  action?: ReactNode;
  /** Heading level. Use 2 for sections; the page has one h1 in the hero. */
  as?: "h2";
  id?: string;
};

/**
 * Title + intro line used at the top of most sections.
 * Matches the Figma "Heading 2" style: Playfair Display 40px, with a 17px intro.
 */
export function SectionHeading({ title, body, action, id }: Props) {
  const heading = (
    <div className="flex max-w-[672px] flex-col gap-2">
      <h2
        id={id}
        className="font-display text-[32px] leading-[40px] font-semibold tracking-[-0.5px] text-charcoal lg:text-[40px] lg:leading-[48px]"
      >
        {title}
      </h2>
      {body ? (
        <p className="text-[16px] leading-[26px] text-body lg:text-[17px] lg:leading-[28px]">{body}</p>
      ) : null}
    </div>
  );

  if (!action) {
    return heading;
  }

  return (
    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
      {heading}
      {action}
    </div>
  );
}
