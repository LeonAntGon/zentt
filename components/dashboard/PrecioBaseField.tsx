"use client";

import { useState } from "react";
import { CircleHelp } from "lucide-react";
import { sinPrecio } from "@/lib/pricing";
import { cabanaLabelClass } from "./cabana-form-styles";

const AYUDA =
  "Poné 0 si no querés publicar precios. En tu web dirá «Precio a consultar» y el calendario no calculará totales.";

/** Etiqueta del precio base con ayuda: se abre con hover, teclado o toque. */
export function PrecioBaseLabel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-1">
      <label className={cabanaLabelClass} htmlFor="precio">
        Precio base por noche ($) <span className="text-red-500">*</span>
      </label>
      <span
        className="mb-1.5 inline-flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          type="button"
          className="rounded-full p-0.5 text-slate-400 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          aria-label="¿Qué pasa si pongo 0?"
          aria-describedby="precio-ayuda"
          onClick={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <CircleHelp size={15} aria-hidden="true" />
        </button>
      </span>
      <span
        id="precio-ayuda"
        role="tooltip"
        className={`absolute bottom-full left-0 z-30 w-64 max-w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-slate-600 shadow-lg transition-opacity duration-150 motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {AYUDA}
      </span>
    </div>
  );
}

/** Confirmación visible cuando el valor cargado es 0. */
export function PrecioBaseEstado({ value }: { value: string | number }) {
  return (
    <p role="status" className="mt-1.5 text-xs font-medium text-amber-700 empty:hidden">
      {sinPrecio(value)
        ? "Precio a consultar: no se muestran precios ni totales. Los precios especiales quedan guardados."
        : ""}
    </p>
  );
}
