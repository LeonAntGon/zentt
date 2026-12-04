import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/landing/Reveal";
import { perfil } from "@/config/perfil";

type Review = {
  name: string;
  /** Rol público con el que aparece la reseña en Google. */
  role?: string;
  text: string;
};

/** Reseñas reales de Google. Los textos son literales: no editar. */
const reviews: Review[] = [
  {
    name: "Luciana Andrada",
    text: "Muchas gracias por el trabajo realizado de página web, súper recomendable, trabajo prolijo, rápido y profesional. Recomiendo.",
  },
  {
    name: "Karla Mayorga",
    text: "Excelente profesional. Aplicado, aporta ideas al proyecto, cumple en tiempo y forma los proyectos. Recomendado 100%.",
  },
  {
    name: "Ale",
    role: "Local Guide",
    text: "Gracias por el trabajo de desarrollo web que han realizado. La atención profesional constante y la responsabilidad.",
  },
];

/**
 * PLACEHOLDER: link a tu perfil de Google (config/perfil.ts → googleResenasUrl).
 * Mientras sea null, "Ver en Google" apunta a esta misma sección.
 */
const googleUrl = perfil.googleResenasUrl;

function Stars() {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} className="fill-[#F4B400] text-[#F4B400]" aria-hidden />
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TestimonialsSection() {
  return (
    <section id="resenas" className="scroll-mt-20 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            RESEÑAS
          </Badge>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Lo que dicen mis clientes
          </h2>
          <p className="text-lg text-slate-700">
            Opiniones reales publicadas en Google por personas con las que ya
            trabajé.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-7"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <Quote size={22} className="text-[#184E77]/30" aria-hidden />
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-800">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#184E77]/10 text-xs font-bold text-[#184E77]">
                  {initials(review.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-snug text-foreground">
                    {review.name}
                    {review.role ? (
                      <span className="font-normal text-slate-700">
                        {" "}
                        · {review.role}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-700">
                    Reseña de Google
                  </span>
                </span>
                <a
                  href={googleUrl ?? "#resenas"}
                  {...(googleUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={`Ver en Google la reseña de ${review.name}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-1 text-sm font-semibold text-[#184E77] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Ver en Google
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
