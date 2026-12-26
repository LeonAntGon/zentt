import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";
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

const avatarColors = ["#2E6B2E", "#1A73E8", "#B3261E", "#7B1FA2", "#E8710A"];

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" width={24} height={24} role="img" aria-label="Google">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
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
          {reviews.map((review, index) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-2xl bg-[#F1F1F1] p-6 shadow-sm lg:p-7"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-medium text-white"
                  style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
                  aria-hidden
                >
                  {review.name.charAt(0).toLowerCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold leading-snug text-slate-900">
                    {review.name}
                  </span>
                  {review.role ? (
                    <span className="block text-sm text-slate-600">{review.role}</span>
                  ) : null}
                </span>
                <a
                  href={googleUrl ?? "#resenas"}
                  {...(googleUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={`Ver en Google la reseña de ${review.name}`}
                  className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <GoogleLogo />
                </a>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Stars />
                <BadgeCheck size={18} className="fill-[#4285F4] text-white" aria-label="Reseña verificada" />
              </div>
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-slate-900">
                {review.text}
              </blockquote>
            </figure>
          ))}
        </div>
        {googleUrl ? (
          <div className="mt-10 text-center">
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#184E77] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Ver todas las reseñas en Google Maps
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default TestimonialsSection;
