import { Clock } from "lucide-react";
import { DeliveryDaysPlaceholder } from "@/components/landing/DeliveryDaysPlaceholder";

const steps = [
  "Me escribís y te muestro cómo quedaría tu web con tus fotos.",
  "Me pasás fotos, precios y datos de tu alojamiento; yo armo todo.",
  "Te la entrego, tenés 48 horas para pedir cambios, y recién ahí pagás.",
];

export function HowWeWorkSection() {
  return (
    <section id="como-trabajamos" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 font-heading text-xs font-semibold tracking-wide text-primary">
            PROCESO
          </span>
          <h2 className="text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
            Cómo trabajamos
          </h2>
        </div>

        <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step}
              className="rounded-2xl border border-border/60 bg-background p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-heading text-lg font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <Clock size={16} className="shrink-0 text-primary" />
          <span>
            <span className="font-semibold text-foreground">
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
