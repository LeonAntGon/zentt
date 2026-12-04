import { Clock } from "lucide-react";
import { DeliveryDaysPlaceholder } from "@/components/landing/DeliveryDaysPlaceholder";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/landing/Reveal";

const steps = [
  "Me escribís y te muestro cómo quedaría tu web con tus fotos.",
  "Me pasás fotos, precios y datos de tu alojamiento; yo armo todo.",
  "Te la entrego, tenés 48 horas para pedir cambios, y recién ahí pagás.",
];

export function HowWeWorkSection() {
  return (
    <section id="como-trabajamos" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            PROCESO
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Cómo trabajamos
          </h2>
        </Reveal>

        <ol className="relative mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {/* Línea que une los pasos (escritorio) */}
          <span
            aria-hidden
            className="absolute left-[16.6%] right-[16.6%] top-11 hidden h-0.5 bg-[#184E77]/20 md:block"
          />
          {steps.map((step, i) => (
            <li key={step} className="relative">
              <Reveal delay={i * 0.08} className="h-full">
                <Card className="h-full gap-0 rounded-2xl border-slate-200 bg-[#F8FAFC] p-6 shadow-none">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0A2342] font-heading text-lg font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-slate-800">
                    {step}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 text-center text-sm text-slate-700">
          <Clock size={16} className="shrink-0 text-[#184E77]" aria-hidden />
          <span>
            <span className="font-semibold text-[#0A2342]">
              Plazo de entrega:
            </span>{" "}
            <DeliveryDaysPlaceholder /> días hábiles desde que me pasás fotos y
            datos.
          </span>
        </p>
      </div>
    </section>
  );
}

export default HowWeWorkSection;
