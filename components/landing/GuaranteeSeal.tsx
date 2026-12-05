import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sello de garantía completo (tarjeta de precios). Texto aprobado: no editar.
 * Verde esmeralda: #059669 en bordes e íconos, #ECFDF5 de fondo. La etiqueta
 * usa #047857 porque el texto blanco sobre #059669 no llega a AA.
 */
export function GuaranteeSeal({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] p-5 pt-6",
        className,
      )}
    >
      <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm">
        <ShieldCheck size={14} aria-hidden />
        Garantía
      </span>
      <div className="flex items-start gap-4">
        <span
          className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#059669] bg-white text-[#059669] sm:flex"
          aria-hidden
        >
          <ShieldCheck size={28} strokeWidth={2.2} />
        </span>
        <p className="text-sm leading-relaxed text-slate-800">
          No pagás nada hasta que tu web esté terminada. Después de la entrega
          tenés 48 horas para pedirme todos los cambios que quieras. Si no
          quedás conforme, no pagás.
        </p>
      </div>
    </div>
  );
}
