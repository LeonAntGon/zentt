import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { GuaranteeSeal } from "@/components/landing/GuaranteeSeal";
import { LaunchOffer } from "@/components/landing/LaunchOffer";
import { Reveal } from "@/components/landing/Reveal";
import { CTA_TEXTO, WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import {
  CANTIDAD_PAGOS,
  PLANES,
  TAMBIEN_LISTO,
  TEXTO_PAGO_UNICO,
  formatPesos,
} from "@/config/oferta";

const included = [
  "Página de reservas personalizada para tu alojamiento",
  "Sistema de calendario conectado a WhatsApp",
  "Dominio y puesta en producción",
];

const ServicePricingSection = () => {
  return (
    <section id="precios" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            PRECIOS
          </Badge>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            El precio depende de cuántos alojamientos tenés
          </h2>
          <p className="text-lg text-slate-700">{TEXTO_PAGO_UNICO}</p>
        </Reveal>

        <Reveal className="mx-auto max-w-2xl">
          <div className="rounded-3xl border-2 border-[#0A2342] bg-white p-5 sm:p-8">
            <LaunchOffer />

            <table className="mt-5 w-full border-collapse text-left">
              <caption className="sr-only">
                Precio según la cantidad de alojamientos
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Alojamientos</th>
                  <th scope="col">Precio</th>
                </tr>
              </thead>
              <tbody>
                {PLANES.map((plan) => (
                  <tr key={plan.desde} className="border-t border-slate-200">
                    <th
                      scope="row"
                      className="py-4 pr-3 text-base font-semibold text-[#0A2342]"
                    >
                      {plan.etiqueta}
                    </th>
                    <td className="py-4 text-right">
                      <span className="block font-heading text-2xl font-bold leading-tight text-[#0A2342] sm:text-3xl">
                        {formatPesos(plan.precio)}
                      </span>
                      <span className="block whitespace-nowrap text-sm text-slate-700">
                        {CANTIDAD_PAGOS} pagos de{" "}
                        {formatPesos(plan.precio / CANTIDAD_PAGOS)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-heading text-base font-bold text-[#0A2342]">
                Todas incluyen lo mismo
              </h3>
              <ul className="mt-3 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-800">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-heading text-base font-bold text-[#0A2342]">
                También te dejo listo
              </h3>
              <ul className="mt-3 space-y-3">
                {TAMBIEN_LISTO.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-800">
                    <Plus size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <GuaranteeSeal className="mt-9" />

            <Button
              variant="whatsapp"
              size="lg"
              className="mt-6 h-[52px] w-full rounded-xl font-heading text-base font-semibold text-[#06281A]"
              asChild
            >
              <a href={waHref(WA_MESSAGES.muestra)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" title="" />
                {CTA_TEXTO}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicePricingSection;
