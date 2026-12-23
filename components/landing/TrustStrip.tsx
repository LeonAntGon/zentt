import Image from "next/image";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { perfil } from "@/config/perfil";

/** Separador "·" solo en desktop: en celular la fila se parte en líneas sin puntos sueltos. */
function Sep() {
  return (
    <li aria-hidden className="hidden text-slate-400 sm:block">
      ·
    </li>
  );
}

/** Fila de confianza bajo el botón del hero. */
export function TrustStrip() {
  return (
    <ul className="flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[15px] leading-snug text-[#334155] sm:gap-x-2.5">
      <li className="inline-flex items-center gap-1.5">
        <ShieldCheck size={17} className="shrink-0 text-[#059669]" aria-hidden />
        Pagás cuando tu web está online
      </li>

      <Sep />

      <li className="inline-flex items-center gap-2">
        {perfil.foto ? (
          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-200">
            <Image
              src={perfil.foto}
              alt=""
              fill
              sizes="24px"
              className="object-cover object-[50%_35%]"
            />
          </span>
        ) : null}
        {perfil.nombre}, Tucumán
      </li>

      <Sep />

      <li>
        <a
          href="#casos"
          className="inline-flex min-h-6 items-center gap-1 font-semibold text-[#184E77] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Ver webs que ya hice
          <ArrowDown size={15} aria-hidden />
        </a>
      </li>
    </ul>
  );
}
