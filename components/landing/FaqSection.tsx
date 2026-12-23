import { ChevronDown } from "lucide-react";
import { SectionTitle } from "@/components/landing/SectionTitle";
import { CANTIDAD_PAGOS, GARANTIA, PLANES, TEXTO_PAGO_UNICO, formatPesos } from "@/config/oferta";

/** Plazo de entrega en días hábiles. */
const DIAS_HABILES = 4;

export const faqs: { q: string; a: string }[] = [
  {
    q: "¿Cómo arrancamos?",
    a: "Me escribís por WhatsApp y te preparo una muestra gratis con tus fotos. Si te gusta, me pasás los precios y los datos que falten, y yo armo todo.",
  },
  {
    q: "¿Cuánto tarda?",
    a: `${DIAS_HABILES} días hábiles desde que me pasás fotos y datos.`,
  },
  {
    q: "¿Cuánto cuesta?",
    a: `${PLANES.map((p) => `${p.etiqueta}: ${formatPesos(p.precio)}`).join(". ")}. Se paga en ${CANTIDAD_PAGOS} partes iguales. ${TEXTO_PAGO_UNICO}`,
  },
  { q: "¿Y si no me gusta?", a: GARANTIA },
  {
    q: "¿Hay que pagar todos los meses?",
    a: "No. La web se paga una sola vez y seguís usando el panel con todos tus alojamientos. El primer año de dominio está incluido; después, lo único que renovás es el dominio, que es la dirección de tu página en internet.",
  },
  {
    q: "¿Y si no sé usar estas cosas?",
    a: "No tenés que usar nada técnico: el huésped te escribe por WhatsApp como siempre, pero con la consulta armada. Además te dejo un video tutorial.",
  },
  {
    q: "¿Tengo que dejar Booking o Airbnb?",
    a: "No. Podés seguir y sumar reservas directas; el calendario se sincroniza para evitar superposiciones.",
  },
];

/** Datos estructurados: mismas preguntas y respuestas que se ven en la página. */
export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export function FaqSection() {
  return (
    <section id="preguntas" className="scroll-mt-16 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionTitle>Preguntas frecuentes</SectionTitle>
        <div className="border-b border-slate-300">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group border-t border-slate-300">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold text-[#0A2342] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#184E77] [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  size={22}
                  className="shrink-0 text-[#184E77] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden
                />
              </summary>
              <p className="max-w-prose pb-6 text-base leading-relaxed text-slate-800">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
