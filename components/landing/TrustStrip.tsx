import Image from "next/image";
import { MapPin, UserRound } from "lucide-react";
import { perfil } from "@/config/perfil";
import { GuaranteeSealShort } from "@/components/landing/GuaranteeSeal";
import { Placeholder } from "@/components/landing/Placeholder";

/** Logos de webs publicadas (ver ClientSitesSection). */
const thumbs = [
  {
    src: "/icono-de-guarida-del-zorro.png",
    alt: "Guarida del Zorro",
    // Ícono transparente: entero, con aire, sobre blanco.
    imgClass: "object-contain p-1",
  },
  {
    src: "/lanorita-logo.jpg",
    alt: "Cabañas La Norita",
    // Logo con fondo propio: ampliado para que llene el círculo.
    imgClass: "object-cover scale-[1.35]",
  },
];

/** Franja de confianza bajo el botón del hero. */
export function TrustStrip() {
  return (
    <ul className="flex w-full max-w-3xl flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3">
      <li className="order-first sm:order-none">
        <GuaranteeSealShort />
      </li>

      <li className="flex items-center gap-2.5">
        <span className="flex -space-x-2.5" aria-hidden>
          {thumbs.map((t) => (
            <span
              key={t.src}
              className="relative h-9 w-9 overflow-hidden rounded-full bg-white ring-2 ring-white shadow-sm"
            >
              <Image
                src={t.src}
                alt=""
                fill
                sizes="36px"
                className={t.imgClass}
              />
            </span>
          ))}
        </span>
        <a
          href="#casos"
          className="text-sm font-semibold text-slate-800 underline-offset-4 hover:underline"
        >
          Webs funcionando hoy
        </a>
      </li>

      <li className="flex items-center gap-2.5">
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 ring-2 ring-white">
          {perfil.foto ? (
            <Image
              src={perfil.foto}
              alt={perfil.nombre ?? ""}
              fill
              sizes="36px"
              className="object-cover object-[50%_35%]"
            />
          ) : (
            // PLACEHOLDER: foto del dueño (config/perfil.ts → foto)
            <span
              className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-amber-500 bg-amber-100 text-amber-900"
              title="Placeholder: tu foto"
            >
              <UserRound size={18} aria-hidden />
              <span className="sr-only">Foto pendiente</span>
            </span>
          )}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800">
          {perfil.nombre ?? <Placeholder>[mi nombre]</Placeholder>}
          <span className="text-slate-500" aria-hidden>
            ·
          </span>
          <MapPin size={14} className="text-[#184E77]" aria-hidden />
          Hecho en Tucumán
        </span>
      </li>
    </ul>
  );
}
