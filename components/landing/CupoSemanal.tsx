"use client";

import { useEffect, useState } from "react";
import {
  cupos,
  cuposLibres,
  formatFecha,
  hoyEnArgentina,
  semanaSiguiente,
} from "@/config/cupos";
import { cn } from "@/lib/utils";

function fechasDeHoy() {
  const hoy = hoyEnArgentina();
  return { semana: semanaSiguiente(hoy), actualizado: formatFecha(hoy) };
}

/**
 * Semana y fecha calculadas con el día de hoy. El primer render usa la fecha
 * del servidor (la página puede ser estática); al montar se recalcula con la
 * fecha real del visitante, así nunca queda una fecha vieja.
 */
function useCuposFechas() {
  const [fechas, setFechas] = useState<ReturnType<typeof fechasDeHoy> | null>(null);
  useEffect(() => {
    setFechas(fechasDeHoy());
  }, []);
  // Antes de montar: fecha del render (servidor o build). Los nodos que la
  // muestran llevan suppressHydrationWarning; el efecto la corrige enseguida.
  return fechas ?? fechasDeHoy();
}

type CupoSemanalProps = {
  variant?: "compact" | "full";
  className?: string;
};

/**
 * Cupos de la semana, en una línea sin caja. Todo sale de config/cupos.ts:
 * sin aleatorios ni contadores. Punto relleno = tomado, punto vacío = libre.
 * El texto repite la información, así que los puntos son solo un refuerzo.
 * - compact: centrado (hero) · full: alineado a la izquierda (tarjeta de precios).
 */
export function CupoSemanal({ variant = "full", className }: CupoSemanalProps) {
  const { tomados, total } = cupos;
  const { semana, actualizado } = useCuposFechas();
  const libres = cuposLibres();
  const completa = libres === 0;
  const taken = Math.min(total, Math.max(0, tomados));
  const centered = variant === "compact";

  const mensaje = completa
    ? "Esta semana está completa. Reservá para la semana siguiente."
    : `Semana del ${semana}: quedan ${libres} de ${total} lugares`;

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <p
        className="text-balance text-[15px] font-semibold leading-snug text-[#0A2342]"
        suppressHydrationWarning
      >
        <span
          className="mr-2.5 inline-flex gap-1.5 align-[0.05em]"
          role="img"
          aria-label={`${taken} de ${total} lugares tomados`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-2.5 w-2.5 rounded-full border-2 border-[#F59E0B]",
                i < taken ? "bg-[#F59E0B]" : "bg-transparent",
              )}
            />
          ))}
        </span>
        {mensaje}
      </p>
      <p className="text-xs text-slate-500" suppressHydrationWarning>
        Actualizado el {actualizado}
      </p>
    </div>
  );
}

/** Texto corto para la barra fija en celular. */
export function cuposResumen(): string {
  const libres = cuposLibres();
  if (libres === 0) return "Semana completa · reservá la siguiente";
  return `Quedan ${libres} de ${cupos.total} lugares esta semana`;
}
