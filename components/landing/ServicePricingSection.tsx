import { Check, Landmark, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BorderBeam } from "@/components/magicui/border-beam";
import { GuaranteeSeal } from "@/components/landing/GuaranteeSeal";
import { LaunchOffer } from "@/components/landing/LaunchOffer";
import { Reveal } from "@/components/landing/Reveal";
import { CTA_TEXTO, WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import {
  CANTIDAD_PAGOS,
  LUGARES_TEXTO,
  PLANES,
  PRECIO_DESDE,
  TAMBIEN_LISTO,
  formatPesos,
} from "@/config/oferta";

const included = [
  "Página de reservas personalizada para tu alojamiento",
  "Sistema de calendario conectado a WhatsApp",
  "Dominio del primer año y puesta en producción",
];

const ServicePricingSection = () => {
  return (
    <section id="precios" className="scroll-mt-20 overflow-x-clip bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            PRECIOS
          </Badge>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Un pago. Tu web lista para la temporada.
          </h2>
          <p className="text-lg text-slate-700">
            Sin mensualidades y sin comisiones por reserva. Pagás en pesos, por
            transferencia desde el banco o la billetera que ya usás.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Oferta destacada */}
          <Reveal>
            <article className="relative rounded-3xl border-2 border-[#0A2342] bg-white p-6 pt-8 shadow-2xl shadow-[#0A2342]/10 sm:p-8">
              <BorderBeam size={260} duration={14} />
              {LUGARES_TEXTO ? (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0A2342] px-5 py-1 font-heading text-xs font-semibold text-white shadow-md">
                  PRECIO DE LANZAMIENTO
                </span>
              ) : null}

              <h3 className="font-heading text-xl font-bold text-[#0A2342]">
                Tu web de reservas
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                Para dueños que quieren dejar de pagar comisiones esta
                temporada.
              </p>

              <p className="mt-6 text-sm font-semibold text-slate-700">Desde</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-heading text-[2.75rem] font-bold leading-none tracking-tight text-[#0A2342] sm:text-6xl">
                  {formatPesos(PRECIO_DESDE)}
                </span>
                <span className="font-heading text-lg font-semibold text-slate-700">
                  · pago único
                </span>
              </p>

              <table className="mt-6 w-full border-collapse text-left">
                <caption className="pb-3 text-left text-sm font-semibold text-[#0A2342]">
                  Según cuántos alojamientos tenés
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
                        className="py-3 pr-3 text-[15px] font-medium text-slate-800"
                      >
                        {plan.etiqueta}
                      </th>
                      <td className="py-3 text-right">
                        <span className="block font-heading text-xl font-bold leading-tight text-[#0A2342]">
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

              <GuaranteeSeal className="mt-9" />

              <LaunchOffer className="mt-8" />

              <Button
                variant="whatsapp"
                size="lg"
                className="mt-5 h-[52px] w-full rounded-xl font-heading text-base font-semibold text-[#06281A]"
                asChild
              >
                <a href={waHref(WA_MESSAGES.muestra)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" title="" />
                  {CTA_TEXTO}
                </a>
              </Button>

              <p className="mt-3 text-center text-xs text-slate-700">
                Después, lo único que renovás cada tanto es tu dominio.
              </p>
            </article>
          </Reveal>

          {/* Qué incluye: fija al costado en escritorio */}
          <Reveal delay={0.08} className="lg:sticky lg:top-24">
            <article className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-[#0A2342]">
                Todas incluyen lo mismo
              </h3>
              <ul className="mt-5 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-800">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 font-heading text-base font-bold text-[#0A2342]">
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

              <div className="mt-7 flex items-start gap-2.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <Landmark size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                <p className="text-sm text-slate-800">
                  Por transferencia en pesos, desde cualquier banco o billetera.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ServicePricingSection;
