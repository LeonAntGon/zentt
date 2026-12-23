import Image from "next/image";
import { ArrowDown, Lock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CtaButton } from "@/components/landing/CtaButton";
import { PaisajeFondo, PaisajeFrente } from "@/components/landing/Paisaje";
import { PhoneFrame } from "@/components/landing/PhoneFrame";
import { PRECIO_DESDE, formatPesos } from "@/config/oferta";
import { perfil } from "@/config/perfil";

/** Bandera argentina simplificada. */
function Bandera() {
  return (
    <svg viewBox="0 0 24 16" width={24} height={16} className="shrink-0 rounded-[3px] ring-1 ring-[#0A2342]/15" aria-hidden>
      <path fill="#fff" d="M0 0h24v16H0z" />
      <path fill="#74ACDF" d="M0 0h24v5.300H0zM0 10.700h24V16H0z" />
      <circle cx="12" cy="8" r="1.900" fill="#E9A23B" />
    </svg>
  );
}

export function Hero() {
  return (
    <header id="inicio" className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F8FB] to-[#E3EDF5] pt-16">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pt-10 text-center sm:pt-16 lg:pt-20">
        <p className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#184E77]">
          <Bandera />
          Webs hechas en Argentina
        </p>
        <h1 className="mt-5 max-w-4xl text-balance font-heading text-[2.1rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A2342] sm:text-5xl lg:text-[4.1rem]">
          Que te reserven directo,{" "}
          <span className="text-[#184E77]">sin perder consultas ni pagar comisiones.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-700 sm:text-xl">
          Te armo la web de tu alojamiento. El huésped ve fechas y precios, y te
          escribe por WhatsApp listo para reservar.
        </p>
        <CtaButton className="mt-7 w-full max-w-sm sm:w-auto sm:px-9" />
        <p className="mt-4 text-base font-semibold text-[#0A2342]">
          Desde {formatPesos(PRECIO_DESDE)}, por única vez. Pagás cuando tu web está online.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 text-base text-slate-700">
          <span className="inline-flex min-h-11 items-center gap-2.5">
            {perfil.foto ? (
              <Image src="/landing/leonardo.webp" alt="" width={64} height={64} sizes="32px" className="h-8 w-8 rounded-full object-cover object-[50%_25%]" />
            ) : null}
            {perfil.nombre}, Tucumán
          </span>
          <a href="#casos" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#184E77] underline decoration-[#D98A3D] decoration-2 underline-offset-[6px] hover:decoration-[#184E77]">
            Ver webs que ya hice
            <ArrowDown size={16} aria-hidden />
          </a>
        </div>
      </div>

      {/* La web de La Norita, parada sobre el paisaje */}
      <div className="relative mt-8 sm:mt-10">
        <PaisajeFondo className="absolute inset-x-0 bottom-0 h-[115%]" />
        <div className="relative mx-auto max-w-[1060px] px-5 pb-10 sm:pb-16 lg:pb-20">
          <div className="mr-[5%] overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgba(10,35,66,0.55)] ring-1 ring-[#0A2342]/10 sm:ml-[5%] sm:rounded-2xl">
            <div className="flex h-7 items-center justify-center gap-1.5 bg-[#EEF3F7] text-[11px] font-medium text-slate-600 sm:h-10 sm:text-sm">
              <Lock size={12} aria-hidden />
              cabañaslanorita.com
            </div>
            <Image
              src="/landing/norita-web.webp"
              alt="Web de Cabañas La Norita, hecha por Zentt"
              width={2160}
              height={1350}
              sizes="(max-width: 1060px) 92vw, 920px"
              quality={85}
              priority
              className="block h-auto w-full"
            />
          </div>
          <div className="absolute bottom-3 right-4 w-[27%] max-w-[235px] sm:bottom-8 lg:bottom-10">
            <PhoneFrame
              src="/landing/norita-movil.webp"
              alt="La misma web en un celular"
              sizes="(max-width: 1060px) 27vw, 235px"
              priority
            />
          </div>
          <div className="hero-aviso absolute bottom-24 left-0 hidden w-[290px] rounded-2xl bg-white p-4 text-left shadow-[0_24px_50px_-18px_rgba(10,35,66,0.45)] ring-1 ring-[#0A2342]/10 md:block lg:bottom-52" aria-hidden>
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0A2342]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-[18px] w-[18px]" title="" /></span>
              Nueva consulta
              <span className="ml-auto text-xs font-normal text-slate-600">ahora</span>
            </p>
            <p className="mt-2.5 text-[15px] leading-snug text-slate-800">
              Hola, quiero reservar la cabaña del 14 al 17 de enero. Somos dos.
            </p>
          </div>
        </div>
        <PaisajeFrente suelo="#F8FAFC" className="absolute inset-x-0 -bottom-px h-[84px] sm:h-[130px] lg:h-[180px]" />
      </div>
    </header>
  );
}
