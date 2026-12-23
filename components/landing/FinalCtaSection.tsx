import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CTA_TEXTO, WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import { Reveal } from "@/components/landing/Reveal";

/** CTA final. El id "empezar" lo usan los botones de precios y la barra fija. */
export function FinalCtaSection() {
  return (
    <section className="bg-white px-4 pb-20 pt-4 lg:pb-28">
      <Reveal>
        <div
          id="empezar"
          className="relative mx-auto max-w-4xl scroll-mt-24 overflow-hidden rounded-3xl bg-[#0A2342] px-6 py-12 text-center sm:px-10 sm:py-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#184E77] opacity-60 blur-3xl"
          />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white md:text-4xl">
              ¿Arrancamos con tu alojamiento?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Te preparo la muestra, definimos los detalles y me encargo de dejarla
              andando: dominio, calendario y WhatsApp.
            </p>
            <Button
              size="lg"
              className="mt-7 h-[52px] w-full rounded-xl bg-white font-heading text-base font-semibold text-[#0A2342] hover:bg-white/90 sm:w-auto"
              asChild
            >
              <a
                href={waHref(WA_MESSAGES.muestra)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#128C4A]" title="" />
                {CTA_TEXTO}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default FinalCtaSection;
