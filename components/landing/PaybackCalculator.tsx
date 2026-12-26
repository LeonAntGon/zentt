"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/landing/Reveal";
import { formatPesos, nochesParaPagar, planPara } from "@/config/oferta";

const MAX_ALOJAMIENTOS = 99;

/** "90000" → "90.000" (solo dígitos, miles con punto). */
function formatPesosInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9);
  return digits ? formatPesos(Number(digits)).slice(1) : "";
}

const stepClass =
  "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-slate-300 text-[#0A2342] transition-colors hover:border-[#184E77] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#184E77]/40";

/** "Se paga con X noches": cantidad de alojamientos + precio por noche. */
export function PaybackCalculator() {
  const cantidadId = useId();
  const priceId = useId();
  const [cantidad, setCantidad] = useState(1);
  const [precioTxt, setPrecioTxt] = useState("");

  const precio = Number(precioTxt.replace(/\D/g, ""));
  const noches = nochesParaPagar(cantidad, precio);
  const plan = planPara(cantidad);

  return (
    <section id="calculadora" className="scroll-mt-20 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            CALCULADORA
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            ¿Con cuántas noches se paga?
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
            <p id={cantidadId} className="font-heading text-base font-bold text-[#0A2342]">
              ¿Cuántos alojamientos tenés?
            </p>
            <div role="group" aria-labelledby={cantidadId} className="mt-3 flex items-center gap-3">
              <button
                type="button"
                className={stepClass}
                aria-label="Un alojamiento menos"
                disabled={cantidad <= 1}
                onClick={() => setCantidad((c) => Math.max(1, c - 1))}
              >
                <Minus size={20} aria-hidden />
              </button>
              <output className="min-w-12 text-center font-heading text-2xl font-bold tabular-nums text-[#0A2342]">
                {cantidad}
              </output>
              <button
                type="button"
                className={stepClass}
                aria-label="Un alojamiento más"
                disabled={cantidad >= MAX_ALOJAMIENTOS}
                onClick={() => setCantidad((c) => Math.min(MAX_ALOJAMIENTOS, c + 1))}
              >
                <Plus size={20} aria-hidden />
              </button>
            </div>

            <label htmlFor={priceId} className="mt-6 block font-heading text-base font-bold text-[#0A2342]">
              ¿Cuánto cobrás la noche?
            </label>
            <div className="relative mt-3">
              <span
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-slate-700"
                aria-hidden
              >
                $
              </span>
              <input
                id={priceId}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="Ej: 90.000"
                value={precioTxt}
                onChange={(e) => setPrecioTxt(formatPesosInput(e.target.value))}
                className="h-14 w-full rounded-xl border-2 border-slate-500 bg-white pl-9 pr-4 font-body text-lg font-semibold text-[#0A2342] placeholder:font-normal placeholder:text-slate-500 focus:border-[#184E77] focus:outline-none focus:ring-4 focus:ring-[#184E77]/40"
              />
            </div>

            {/* Altura mínima fija para que el resultado no mueva la página */}
            <div
              className="mt-6 flex min-h-[112px] flex-col justify-center rounded-2xl bg-[#0A2342] px-5 py-4 text-white"
              aria-live="polite"
            >
              {noches > 0 ? (
                <>
                  <p className="font-heading text-2xl font-bold leading-snug">
                    Se paga con {noches} {noches === 1 ? "noche" : "noches"}
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    Tu web cuesta {formatPesos(plan.precio)} por única vez.
                  </p>
                </>
              ) : (
                <p className="text-base text-white/85">
                  Poné tu precio por noche para ver el resultado.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PaybackCalculator;
