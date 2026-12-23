import { TEXTO_LANZAMIENTO } from "@/config/oferta";
import { cn } from "@/lib/utils";

/** Precio de lanzamiento y lugares restantes (config/oferta.ts). */
export function LaunchOffer({ className }: { className?: string }) {
  return (
    <p className={cn("text-balance text-[15px] font-semibold leading-snug text-[#0A2342]", className)}>
      {TEXTO_LANZAMIENTO}
    </p>
  );
}
