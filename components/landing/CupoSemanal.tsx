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
 * Cupos de la semana. Todo sale de config/cupos.ts: sin aleatorios ni
 * contadores. Casilleros rellenos = tomados, vacíos = libres.
 */
export function CupoSemanal({ variant = "full", className }: CupoSemanalProps) {
  const { tomados, total } = cupos;
  const { semana, actualizado } = useCuposFechas();
  const libres = cuposLibres();
  const completa = libres === 0;
  const taken = Math.min(total, Math.max(0, tomados));
  const compact = variant === "compact";

  const mensaje = completa
    ? "Esta semana está completa. Reservá para la semana siguiente."
    : `Semana del ${semana}: quedan ${libres} de ${total} lugares`;

  return (
    <div
      className={cn(
        "rounded-2xl border border-sunset/40 bg-sunset-soft",
        compact ? "px-4 py-3" : "p-4 sm:p-5",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center",
          compact ? "gap-3" : "flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4",
        )}
      >
        <div
          className="flex shrink-0 gap-1.5"
          role="img"
          aria-label={`${taken} de ${total} lugares tomados`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={cn(
                "rounded-md border-2 border-sunset",
                compact ? "h-5 w-5" : "h-8 w-8",
                i < taken ? "bg-sunset" : "bg-white",
              )}
            />
          ))}
        </div>
        <p
          className={cn(
            "font-semibold text-sunset-ink",
            compact ? "text-left text-sm leading-snug" : "text-base leading-snug",
          )}
          suppressHydrationWarning
        >
          {mensaje}
        </p>
      </div>
      <p
        className={cn(
          "text-slate-700",
          compact ? "mt-1.5 text-left text-xs" : "mt-3 text-xs",
        )}
        suppressHydrationWarning
      >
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
