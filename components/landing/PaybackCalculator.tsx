"use client";

import { useId, useState } from "react";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import { Reveal } from "@/components/landing/Reveal";
import { PRECIO_LANZAMIENTO } from "@/config/lanzamiento";
import { cn } from "@/lib/utils";

const NOCHES_ESTADIA = 3;
const COMISION_DEFAULT = 15;

/** "90000" → "90.000" (solo dígitos, miles con punto). */
function formatPesosInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9);
  return digits ? Number(digits).toLocaleString("es-AR") : "";
}

function parsePesos(formatted: string): number {
  const n = Number(formatted.replace(/\D/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const formatMoney = (n: number) => `$${Math.round(n).toLocaleString("es-AR")}`;

/** Calculadora "¿Cuánto tarda en pagarse?". Solo usa los números del usuario. */
export function PaybackCalculator() {
  const priceId = useId();
  const commissionId = useId();
  const [precioTxt, setPrecioTxt] = useState("");
  const [usaPlataformas, setUsaPlataformas] = useState(false);
  const [comisionTxt, setComisionTxt] = useState(String(COMISION_DEFAULT));

  const precio = parsePesos(precioTxt);
  const noches = precio > 0 ? Math.ceil(PRECIO_LANZAMIENTO / precio) : 0;
  const comision = Math.min(100, Math.max(0, Number(comisionTxt.replace(",", ".")) || 0));
  const comisionEstadia = precio * NOCHES_ESTADIA * (comision / 100);

  return (
    <section
      id="calculadora"
      className="scroll-mt-20 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            CALCULADORA
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            ¿Cuánto tarda en pagarse?
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-[#0A2342]/5 sm:p-8">
            <label
              htmlFor={priceId}
              className="block font-heading text-base font-bold text-[#0A2342]"
            >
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
                className="h-14 w-full rounded-xl border-2 border-slate-300 bg-white pl-9 pr-4 font-body text-lg font-semibold text-[#0A2342] placeholder:font-normal placeholder:text-slate-500 focus:border-[#184E77] focus:outline-none focus:ring-4 focus:ring-[#184E77]/15"
              />
            </div>

            {/* Resultado: altura mínima fija para que no salte el layout */}
            <div
              className="mt-5 flex min-h-[88px] items-center rounded-2xl bg-[#0A2342] px-5 py-4 text-white"
              aria-live="polite"
            >
              {noches > 0 ? (
                <p className="text-lg leading-snug">
                  Tu web se paga con{" "}
                  <NumberTicker
                    value={noches}
                    className="font-heading text-3xl font-bold"
                  />{" "}
                  {noches === 1 ? "noche reservada" : "noches reservadas"}{" "}
                  directo.
                </p>
              ) : (
                <p className="flex items-center gap-2 text-base text-white/85">
                  <Calculator size={18} aria-hidden />
                  Ingresá tu precio por noche para ver el resultado.
                </p>
              )}
            </div>

            {/* Toggle Booking / Airbnb */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <button
                type="button"
                role="switch"
                aria-checked={usaPlataformas}
                onClick={() => setUsaPlataformas((v) => !v)}
                className="flex w-full items-center justify-between gap-4 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="font-body text-sm font-semibold text-[#0A2342]">
                  Hoy uso Booking o Airbnb
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors motion-reduce:transition-none",
                    usaPlataformas ? "bg-[#184E77]" : "bg-slate-400",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none",
                      usaPlataformas ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </span>
              </button>

              {usaPlataformas ? (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor={commissionId}
                      className="text-sm text-slate-800"
                    >
                      Comisión
                    </label>
                    <div className="relative w-24">
                      <input
                        id={commissionId}
                        type="text"
                        inputMode="decimal"
                        value={comisionTxt}
                        onChange={(e) =>
                          setComisionTxt(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))
                        }
                        className="h-11 w-full rounded-lg border-2 border-slate-300 pl-3 pr-7 font-body text-base font-semibold text-[#0A2342] focus:border-[#184E77] focus:outline-none focus:ring-4 focus:ring-[#184E77]/15"
                      />
                      <span
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-700"
                        aria-hidden
                      >
                        %
                      </span>
                    </div>
                  </div>
                  {precio > 0 ? (
                    <p className="text-sm text-slate-800" aria-live="polite">
                      En una estadía de {NOCHES_ESTADIA} noches pagás{" "}
                      <strong className="font-semibold text-[#0A2342]">
                        {formatMoney(comisionEstadia)}
                      </strong>{" "}
                      de comisión.
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            <p className="mt-5 text-xs text-slate-700">
              Es una estimación con tus números.
            </p>

            <Button
              variant="whatsapp"
              size="lg"
              className="mt-5 h-[52px] w-full rounded-xl font-heading text-base font-semibold text-[#06281A]"
              asChild
            >
              <a
                href={waHref(WA_MESSAGES.demo)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5" title="" />
                Pedí tu demo por WhatsApp
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PaybackCalculator;
