"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const common = { width: 716, height: 830, sizes: "(max-width: 767px) 90vw, 340px" };

/**
 * Dos capturas reales del calendario: la reserva del 14 al 16 pasa de
 * pendiente (amarillo) a confirmada (verde) al entrar en pantalla, una vez.
 * Sin JavaScript o con prefers-reduced-motion se ve directamente confirmada.
 */
export function CalendarConfirm() {
  const ref = useRef<HTMLDivElement>(null);
  const [fase, setFase] = useState<"final" | "pendiente" | "confirmada">("final");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setFase("pendiente");
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setFase("confirmada"), 700);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <Image {...common} src="/landing/paso-pendiente.webp" alt="" className="block h-auto w-full" />
      <Image
        {...common}
        src="/landing/paso-confirmada.webp"
        // Recortada al 0 % el navegador no la cargaría en modo lazy
        loading="eager"
        fetchPriority="low"
        alt="Calendario del panel con la reserva del 14 al 16 de enero confirmada en verde"
        className="absolute inset-0 h-full w-full"
        style={{
          clipPath: fase === "pendiente" ? "inset(0 100% 0 0)" : "inset(0 0 0 0)",
          transition: fase === "confirmada" ? "clip-path 900ms cubic-bezier(0.22,1,0.36,1)" : "none",
        }}
      />
    </div>
  );
}
