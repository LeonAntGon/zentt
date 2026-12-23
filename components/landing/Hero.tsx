import { CtaButton } from "@/components/landing/CtaButton";
import { PhoneFrame } from "@/components/landing/PhoneFrame";
import { SierraPhoto } from "@/components/landing/SierraPhoto";
import { PRECIO_DESDE, formatPesos } from "@/config/oferta";

export function Hero() {
  return (
    <header id="inicio" className="relative isolate bg-[#0A2342] pt-16">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <SierraPhoto priority className="h-full w-full object-cover object-top md:object-[50%_8%]" />
        {/* Velo navy: garantiza la lectura del texto sobre el cielo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2342]/65 via-[#0A2342]/60 to-[#0A2342]/10 md:bg-gradient-to-r md:from-[#0A2342]/80 md:via-[#0A2342]/60 md:to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-10 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-12 md:px-8 md:pt-16 lg:min-h-[660px] lg:pt-16">
        <div className="md:pb-20">
          <h1 className="max-w-[12ch] text-balance font-heading text-[2.6rem] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
            Que te reserven directo
          </h1>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-white sm:text-xl">
            Te armo la web de tu alojamiento. El huésped ve fechas y precios, y
            te escribe por WhatsApp.
          </p>
          <CtaButton className="mt-7 w-full focus-visible:outline-white sm:w-auto" />
          <p className="mt-5 max-w-[26rem] rounded-2xl border border-white/25 bg-[#0A2342]/60 px-5 py-3.5 text-[15px] leading-snug text-white backdrop-blur-md">
            Desde {formatPesos(PRECIO_DESDE)}, por única vez. Pagás recién
            cuando tu web está online.
          </p>
        </div>

        <figure className="mx-auto -mb-16 w-[62%] max-w-[250px] md:-mb-24 md:w-full md:max-w-[300px]">
          <PhoneFrame
            src="/landing/luz-celular.webp"
            alt="Web de Cabañas Luz de Cielo abierta en un celular"
            sizes="(max-width: 767px) 235px, 285px"
            priority
          />
        </figure>
      </div>
    </header>
  );
}
