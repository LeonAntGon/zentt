"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CTA_TEXTO, WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import { LUGARES_TEXTO, PRECIO_DESDE, formatPesos } from "@/config/oferta";
import { cn } from "@/lib/utils";

/**
 * Barra fija inferior (solo celular). Aparece al pasar el hero (#inicio) y se
 * oculta al llegar al CTA final (#empezar) y de ahí para abajo.
 */
export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const cta = document.getElementById("empezar");
    if (!hero || !cta) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      const atFinalCta = cta.getBoundingClientRect().top < window.innerHeight;
      setVisible(pastHero && !atFinalCta);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(10,35,66,0.12)] backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      data-sticky-cta={visible ? "visible" : "hidden"}
      aria-hidden={!visible}
    >
      <a
        href={waHref(WA_MESSAGES.muestra)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp font-heading text-base font-semibold text-[#06281A] shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-5 w-5" title="" />
        {CTA_TEXTO}
      </a>
      <p className="mt-1.5 text-center text-xs font-medium text-[#0A2342]">
        Desde {formatPesos(PRECIO_DESDE)}, pago único
        {LUGARES_TEXTO ? `. ${LUGARES_TEXTO}` : null}
      </p>
    </div>
  );
}
