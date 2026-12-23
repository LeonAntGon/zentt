import { CtaButton } from "@/components/landing/CtaButton";
import { PaisajeFondo, PaisajeFrente } from "@/components/landing/Paisaje";

const ESTRELLAS = [[6, 18], [14, 42], [22, 12], [31, 30], [39, 9], [58, 14], [66, 34], [74, 10], [83, 26], [92, 14], [48, 5], [96, 44], [3, 52]];

/** Cierre: el mismo paisaje de la portada, de noche. La barra fija se oculta acá. */
export function FinalCtaSection() {
  return (
    <section id="empezar" className="relative scroll-mt-16 overflow-hidden bg-[#0A2342]">
      <div aria-hidden>
        {ESTRELLAS.map(([x, y]) => <span key={`${x}-${y}`} className="absolute h-[3px] w-[3px] rounded-full bg-white/70" style={{ left: `${x}%`, top: `${y}%` }} />)}
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-20 text-center lg:pt-28">
        <h2 className="text-balance font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">Mirá cómo quedaría la tuya</h2>
        <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-white/90 sm:text-xl">Mandame fotos de tu alojamiento y te preparo una muestra gratis.</p>
        <CtaButton className="mt-8 w-full max-w-sm focus-visible:outline-white sm:w-auto sm:px-9" />
      </div>
      <div className="relative -mt-6 h-[260px] sm:h-[340px] lg:-mt-16 lg:h-[440px]" aria-hidden>
        <PaisajeFondo tono="noche" className="absolute inset-x-0 bottom-0 h-full" />
        <PaisajeFrente tono="noche" suelo="#081C36" className="absolute inset-x-0 -bottom-px h-[110px] lg:h-[180px]" />
      </div>
    </section>
  );
}
