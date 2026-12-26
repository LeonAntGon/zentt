import {
  CLIENTES_ACTUALES,
  CUPO_TOTAL,
  LUGARES_TEXTO,
  SUBA_PORCENTAJE,
} from "@/config/oferta";
import { cn } from "@/lib/utils";

type LaunchOfferProps = {
  /** compact: centrado (hero) · full: alineado a la izquierda (precios). */
  variant?: "compact" | "full";
  className?: string;
};

/**
 * Lugares con precio de lanzamiento (config/oferta.ts).
 * Punto relleno = tomado, punto vacío = libre. El texto repite la
 * información, así que los puntos son solo un refuerzo.
 */
export function LaunchOffer({ variant = "full", className }: LaunchOfferProps) {
  const tomados = Math.min(CUPO_TOTAL, Math.max(0, CLIENTES_ACTUALES));

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        variant === "compact" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span
        className="inline-flex gap-1.5"
        role="img"
        aria-label={`${tomados} de ${CUPO_TOTAL} lugares tomados`}
      >
        {Array.from({ length: CUPO_TOTAL }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-2.5 w-2.5 rounded-full border-2 border-[#F59E0B]",
              i < tomados ? "bg-[#F59E0B]" : "bg-transparent",
            )}
          />
        ))}
      </span>
      <p className="text-balance text-[15px] font-semibold leading-snug text-[#0A2342]">
        {LUGARES_TEXTO
          ? `${LUGARES_TEXTO} de ${CUPO_TOTAL} con precio de lanzamiento`
          : `Los ${CUPO_TOTAL} lugares con precio de lanzamiento ya se completaron`}
      </p>
      {LUGARES_TEXTO ? (
        <p className="text-sm text-slate-700">
          Después, los precios suben un {SUBA_PORCENTAJE}% o más.
        </p>
      ) : null}
    </div>
  );
}
