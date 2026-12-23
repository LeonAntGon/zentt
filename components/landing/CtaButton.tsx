import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CTA_TEXTO, WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import { cn } from "@/lib/utils";

/** Única acción de la landing: pedir la muestra gratis por WhatsApp. */
export function CtaButton({ className, tabIndex }: { className?: string; tabIndex?: number }) {
  return (
    <a
      href={waHref(WA_MESSAGES.muestra)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      className={cn(
        "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 font-heading text-base font-semibold text-[#06281A] transition-colors hover:bg-[#2BD96B] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#0A2342]",
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5" title="" />
      {CTA_TEXTO}
    </a>
  );
}
