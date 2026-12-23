import type { ReactNode } from "react";
import Image from "next/image";
import { CalendarConfirm } from "@/components/landing/CalendarConfirm";
import { SectionTitle } from "@/components/landing/SectionTitle";

function Pantalla({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={716}
      height={830}
      sizes="(max-width: 767px) 90vw, 340px"
      className="block h-auto w-full rounded-2xl border border-slate-200"
    />
  );
}

const pasos: { titulo: string; texto: string; visual: ReactNode }[] = [
  {
    titulo: "El huésped entra a tu web",
    texto: "Mira tus cabañas, los precios y las fechas libres.",
    visual: <Pantalla src="/landing/paso-web.webp" alt="Lista de cabañas en la web de La Norita" />,
  },
  {
    titulo: "Te llega la consulta armada",
    texto: "Con nombre, cabaña y fechas. Respondés por WhatsApp, como siempre.",
    visual: <Pantalla src="/landing/paso-consulta.webp" alt="Consulta de ejemplo en el panel, con el botón Confirmar reserva" />,
  },
  {
    titulo: "Confirmás y se bloquean las fechas",
    texto: "La reserva entra al calendario y nadie más puede pedir esos días.",
    visual: <CalendarConfirm />,
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="scroll-mt-16 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle>Así funciona</SectionTitle>
        <ol className="mt-12 grid gap-14 md:grid-cols-3 md:grid-rows-[auto_auto_auto] md:gap-x-8 md:gap-y-0 lg:gap-x-12">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="flex flex-col md:row-span-3 md:grid md:grid-rows-subgrid">
              <h3 className="flex gap-3 font-heading text-xl font-bold leading-snug text-[#0A2342]">
                <span className="border-b-[3px] border-[#E09F4F] self-start tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                {paso.titulo}
              </h3>
              <p className="mb-6 mt-2 text-base leading-relaxed text-slate-700">{paso.texto}</p>
              {paso.visual}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-slate-600">
          Pantallas reales. Las reservas del panel son de ejemplo.
        </p>
      </div>
    </section>
  );
}
