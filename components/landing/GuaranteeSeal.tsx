import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/** Sello de garantía completo (tarjeta de precios). Texto aprobado: no editar. */
export function GuaranteeSeal({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border-2 border-sunset bg-sunset-soft p-5 pt-6",
        className,
      )}
    >
      <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-sunset-ink px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm">
        <ShieldCheck size={14} aria-hidden />
        Garantía
      </span>
      <div className="flex items-start gap-4">
        <span
          className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-sunset bg-white text-sunset-ink sm:flex"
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

/** Versión corta del sello (franja de confianza del hero). */
export function GuaranteeSealShort({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border-2 border-sunset bg-sunset-soft py-1 pl-1 pr-3.5",
        className,
      )}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sunset-ink text-white"
        aria-hidden
      >
        <ShieldCheck size={16} />
      </span>
      <span className="text-sm font-semibold text-sunset-ink">
        Pagás recién cuando está terminada
      </span>
    </span>
  );
}
