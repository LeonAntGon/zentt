"use client";

import { useEffect, useRef, useState } from "react";
import { PANTALLAS } from "@/components/landing/PantallasRecorrido";
import { cn } from "@/lib/utils";

const PASOS = [
  { titulo: "El huésped toca tu link", texto: "Te encuentra en Instagram, en Google Maps o por el QR, y entra a tu web." },
  { titulo: "Elige cabaña y fechas", texto: "Ve qué días están libres y cuánto sale la estadía, sin tener que preguntarte." },
  { titulo: "Te escribe con todo listo", texto: "Te llega a WhatsApp la cabaña, las fechas, las personas y el total. Vos cerrás la reserva como siempre." },
  { titulo: "Las fechas quedan ocupadas", texto: "La reserva aparece en tu calendario, junto con las de Airbnb y Booking, para que no se te superpongan." },
];

/**
 * El camino del huésped. En pantallas grandes el celular queda fijo y cambia
 * con el paso que se está leyendo; en celular cada paso trae su pantalla.
 */
export function Recorrido() {
  const lista = useRef<HTMLOListElement>(null);
  const [activo, setActivo] = useState(0);

  useEffect(() => {
    const items = Array.from(lista.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActivo(items.indexOf(e.target)); }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-12 lg:mt-4 lg:grid lg:grid-cols-[1fr_420px] lg:gap-20">
      <ol ref={lista} className="grid gap-16 lg:block lg:pb-20">
        {PASOS.map((paso, i) => {
          const Pantalla = PANTALLAS[i];
          return (
            <li key={paso.titulo} className="lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center">
              <div className={cn("flex gap-5 transition-opacity duration-500 motion-reduce:transition-none", activo === i ? "lg:opacity-100" : "lg:opacity-45")}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A2342] font-heading text-lg font-bold text-white" aria-hidden>{i + 1}</span>
                <div>
                  <h3 className="pt-1.5 font-heading text-2xl font-bold leading-tight tracking-tight text-[#0A2342] lg:pt-0.5 lg:text-[2rem]">{paso.titulo}</h3>
                  <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-slate-700">{paso.texto}</p>
                </div>
              </div>
              <div className="mt-8 rounded-3xl bg-[#E8F0F6] px-5 py-8 lg:hidden"><Pantalla /></div>
            </li>
          );
        })}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-330px)] rounded-[40px] bg-[#E8F0F6] py-10" style={{ marginTop: "calc(31vh - 340px)" }}>
          <div className="grid">
            {PANTALLAS.map((Pantalla, i) => (
              <div key={i} data-activa={activo === i} className={cn("col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none", activo === i ? "opacity-100" : i < activo ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0")}>
                <Pantalla />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
