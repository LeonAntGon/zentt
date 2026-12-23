import { CtaButton } from "@/components/landing/CtaButton";
import { SierraPhoto } from "@/components/landing/SierraPhoto";

/** Cierre. La barra fija de celular se oculta al llegar a #empezar. */
export function FinalCtaSection() {
  return (
    <section id="empezar" className="relative isolate scroll-mt-16 overflow-hidden bg-[#0A2342]">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <SierraPhoto className="h-full w-full object-cover object-[50%_20%]" />
        <div className="absolute inset-0 bg-[#0A2342]/35" />
      </div>
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 lg:py-36">
        <div className="max-w-xl rounded-3xl border border-white/25 bg-[#0A2342]/75 p-7 backdrop-blur-md sm:p-10">
          <h2 className="text-balance font-heading text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
            Mirá cómo quedaría la tuya
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white">
            Mandame fotos de tu alojamiento y te preparo una muestra gratis.
          </p>
          <CtaButton className="mt-7 w-full focus-visible:outline-white sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
