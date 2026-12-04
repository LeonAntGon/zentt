"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { diasRestantes } from "@/config/lanzamiento";

/**
 * Estado del precio de lanzamiento, calculado SIEMPRE contra la fecha real
 * (config/lanzamiento.ts). undefined = aún no montado (el HTML estático no
 * sabe la fecha de hoy); null = vencido.
 */
function useDiasRestantes() {
  const [dias, setDias] = useState<number | null | undefined>(undefined);
  useEffect(() => {
    const update = () => setDias(diasRestantes());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return dias;
}

/** Cinta superior de la tarjeta. Se oculta pasado el 31/12/2026 23:59 (AR). */
export function LaunchRibbon() {
  const dias = useDiasRestantes();
  if (dias === null) return null;
  return (
    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0A2342] px-5 py-1 font-heading text-xs font-semibold text-white shadow-md">
      PRECIO DE LANZAMIENTO · HASTA EL 31/12
    </span>
  );
}

/** Bloque "Precio de lanzamiento..." con los días que faltan. */
export function LaunchDeadline() {
  const dias = useDiasRestantes();
  if (dias === null) return null;

  const label =
    dias === undefined
      ? "Quedan 00 días" // reserva el espacio hasta montar (sin salto de layout)
      : dias === 0
        ? "Último día"
        : `Quedan ${dias} ${dias === 1 ? "día" : "días"}`;

  return (
    <div className="mt-3 flex flex-col items-start gap-2">
      <span
        className="inline-flex items-center gap-1.5 rounded-full bg-[#184E77]/10 px-3 py-1 text-sm font-semibold text-[#184E77]"
        aria-live="polite"
      >
        <Clock size={14} aria-hidden />
        <span className={dias === undefined ? "invisible" : undefined}>
          {label}
        </span>
      </span>
      <p className="text-sm font-semibold text-[#0A2342]">
        Precio de lanzamiento hasta el 31/12/2026. Desde el 1/1/2027:
        $350.000.
      </p>
    </div>
  );
}
