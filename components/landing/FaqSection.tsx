import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { DeliveryDaysPlaceholder } from "@/components/landing/DeliveryDaysPlaceholder";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "¿Cuánto tarda?",
    a: (
      <>
        <DeliveryDaysPlaceholder /> días hábiles desde que me pasás fotos y
        datos. Tomo 4 webs por semana.
      </>
    ),
  },
  {
    q: "¿Y si no me gusta?",
    a: "No pagás nada hasta que esté terminada. Tenés 48 horas después de la entrega para pedir cambios; si no quedás conforme, no pagás.",
  },
  {
    q: "¿Y si no sé usar estas cosas?",
    a: "No tenés que usar nada técnico: el huésped te escribe por WhatsApp como siempre, pero con la consulta armada.",
  },
  {
    q: "¿Tengo que dejar Booking o Airbnb?",
    a: "No. Podés seguir y sumar reservas directas; el calendario se sincroniza para evitar superposiciones.",
  },
  {
    q: "¿Hay que pagar todos los meses?",
    a: "No. Pago único. Desde el segundo año, una renovación anual opcional de hosting y dominio.",
  },
];

export function FaqSection() {
  return (
    <section id="preguntas" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 font-heading text-xs font-semibold tracking-wide text-primary">
            FAQ
          </span>
          <h2 className="text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-2xl border border-border/60 bg-background px-5 py-4 shadow-sm open:border-primary/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
