import { Cabana } from "@/components/landing/Paisaje";
import { CLIENTES_ACTUALES, CUPO_TOTAL, LUGARES_RESTANTES, TEXTO_LANZAMIENTO } from "@/config/oferta";

/** Una casita por lugar: con luz las ocupadas, en contorno las libres. */
export function Lugares() {
  const ocupados = Math.min(CUPO_TOTAL, CLIENTES_ACTUALES);
  return (
    <div>
      <div className="grid max-w-[380px] grid-cols-10 gap-1.5" role="img" aria-label={`${ocupados} de ${CUPO_TOTAL} lugares ocupados, ${LUGARES_RESTANTES} libres`}>
        {Array.from({ length: CUPO_TOTAL }, (_, i) =>
          i < ocupados ? (
            <svg key={i} viewBox="-36 -60 72 62" className="h-auto w-full"><Cabana pared="#184E77" techo="#0A2342" /></svg>
          ) : (
            <svg key={i} viewBox="-36 -60 72 62" className="h-auto w-full" fill="none" stroke="#5D7F98" strokeWidth="4" strokeLinejoin="round"><path d="M-26-1V-27L0-51 26-27V-1Z" /></svg>
          ),
        )}
      </div>
      <p className="mt-3 text-lg font-semibold leading-snug text-[#0A2342]">{TEXTO_LANZAMIENTO}</p>
    </div>
  );
}
