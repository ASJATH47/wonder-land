import { WhatsAppIcon } from "@/components/ui/Icons";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  /** Button label, e.g. "Chat on WhatsApp" */
  label: string;
  /** Pre-filled message the visitor sees in WhatsApp. They can edit it before sending. */
  message: string;
  /** Shown when no WhatsApp number is configured yet. */
  notSetLabel: string;
  className?: string;
};

/**
 * Click-to-chat WhatsApp button.
 * Opens WhatsApp with the message already typed in. No WhatsApp Business API is needed.
 */
export function WhatsAppButton({ label, message, notSetLabel, className = "" }: Props) {
  const url = buildWhatsAppUrl(message);

  if (!url) {
    return (
      <span
        aria-disabled="true"
        title={notSetLabel}
        className={`${buttonStyles.disabled} ${className}`}
      >
        <WhatsAppIcon className="size-[18px]" />
        {label}
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonStyles.primary} ${className}`}
    >
      <WhatsAppIcon className="size-[18px]" />
      {label}
    </a>
  );
}
