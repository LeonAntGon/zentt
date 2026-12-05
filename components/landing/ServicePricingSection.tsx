import { Check, Landmark, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/magicui/border-beam";
import { CupoSemanal } from "@/components/landing/CupoSemanal";
import { GuaranteeSeal } from "@/components/landing/GuaranteeSeal";
import { LaunchDeadline, LaunchRibbon } from "@/components/landing/LaunchDeadline";
import { Reveal } from "@/components/landing/Reveal";

const included = [
  "Página de reservas personalizada para tu alojamiento",
  "Sistema de calendario conectado a WhatsApp",
  "Dominio y puesta en producción",
];

const extras = [
  "Tu ficha de Google Maps actualizada con el link de reservas",
  "Respuestas rápidas de WhatsApp Business listas para usar",
  "QR imprimible para que el huésped que vuelve reserve directo",
  "Video tutorial de 10 minutos",
];

const custom = [
  "Varias unidades o complejo",
  "Diseño 100% propio",
  "Presupuesto sin compromiso",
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
          {/* Plan destacado */}
          <Reveal>
            <article className="relative rounded-3xl border-2 border-[#0A2342] bg-white p-6 shadow-2xl shadow-[#0A2342]/10 sm:p-8">
              <BorderBeam size={260} duration={14} />
              <LaunchRibbon />

              <h3 className="font-heading text-xl font-bold text-[#0A2342]">
                Temporada – Pago único
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                Para dueños que quieren dejar de pagar comisiones esta
                temporada.
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-heading text-[2.75rem] font-bold leading-none tracking-tight text-[#0A2342] sm:text-6xl">
                  $200.000
                </span>
                <span className="font-heading text-lg font-semibold text-slate-700">
                  · pago único
                </span>
              </div>
              <LaunchDeadline />

              <ul className="mt-7 space-y-3">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-slate-800"
                  >
                    <Check size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200">
                <Landmark size={18} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                <p className="text-sm text-slate-800">
                  Pagás al final, cuando tu web está terminada. Por
                  transferencia en pesos, desde cualquier banco o billetera.
                </p>
              </div>

              <GuaranteeSeal className="mt-8" />

              <div className="mt-7">
                <p className="font-heading text-sm font-bold text-[#0A2342]">
                  Incluye además
                </p>
                <ul className="mt-3 space-y-3">
                  {extras.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-800"
                    >
                      <Plus size={16} className="mt-0.5 shrink-0 text-[#184E77]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <CupoSemanal variant="full" className="mt-8" />

              <Button
                size="lg"
                className="mt-4 h-[52px] w-full rounded-xl bg-[#0A2342] font-heading text-base font-semibold text-white hover:bg-[#184E77]"
                asChild
              >
                <a href="#empezar">Reservá tu cupo</a>
              </Button>

              <p className="mt-3 text-center text-xs text-slate-700">
                Renovación anual opcional (hosting y dominio): $180.000.
              </p>
            </article>
          </Reveal>

          {/* A medida: más baja que la principal y fija al costado en escritorio */}
          <Reveal delay={0.08} className="lg:sticky lg:top-24">
            <article className="flex flex-col rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#184E77]/10">
                <Sparkles size={20} className="text-[#184E77]" aria-hidden />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-[#0A2342]">
                A medida
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
                Complejos o varias unidades
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-800">
                Si tenés un complejo o varias unidades, armamos una propuesta
                según tu caso: lo charlamos por WhatsApp y te paso el
                presupuesto sin compromiso.
              </p>

              <ul className="mt-5 space-y-2.5">
                {custom.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                  >
                    <Check size={16} className="shrink-0 text-[#184E77]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                variant="hero-outline"
                size="lg"
                className="mt-7 h-12 w-full rounded-xl"
                asChild
              >
                <a href="#empezar">Pedí tu presupuesto</a>
              </Button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ServicePricingSection;
