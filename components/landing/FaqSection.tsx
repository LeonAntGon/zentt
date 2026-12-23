import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { DeliveryDaysPlaceholder } from "@/components/landing/DeliveryDaysPlaceholder";
import { Reveal } from "@/components/landing/Reveal";
import {
  CANTIDAD_PAGOS,
  GARANTIA,
  PLANES,
  TEXTO_PAGO_UNICO,
  formatPesos,
} from "@/config/oferta";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "¿Cuánto tarda?",
    a: (
      <>
        <DeliveryDaysPlaceholder /> días hábiles desde que me pasás fotos y
        datos.
      </>
    ),
  },
  {
    q: "¿Y si no me gusta?",
    a: GARANTIA,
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
    q: "¿Cuánto cuesta?",
    a: `${PLANES.map((p) => `${p.etiqueta}: ${formatPesos(p.precio)}`).join(". ")}. Se paga en ${CANTIDAD_PAGOS} partes iguales. ${TEXTO_PAGO_UNICO}`,
  },
  {
    q: "¿Hay que pagar todos los meses?",
    a: "No. Tu web se paga una sola vez y el primer año de dominio está incluido. Después, lo único que renovás es el dominio, que es la dirección de tu página en internet.",
  },
];

export function FaqSection() {
  return (
    <section id="preguntas" className="scroll-mt-20 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            FAQ
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Preguntas frecuentes
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-3xl">
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="space-y-3"
          >
            {faqs.map(({ q, a }, i) => (
              <AccordionItem
                key={q}
                value={`faq-${i}`}
                className="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm data-[state=open]:border-[#184E77]/40"
              >
                <AccordionTrigger className="min-h-14 font-heading text-base font-semibold text-[#0A2342] hover:no-underline [&>svg]:text-[#184E77]">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-slate-800">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export default FaqSection;
