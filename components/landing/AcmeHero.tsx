"use client";

import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { SaasVideoShowcase } from "@/components/landing/SaasVideoShowcase";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WA_MESSAGES, waHref } from "@/components/landing/whatsapp";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { CupoSemanal } from "@/components/landing/CupoSemanal";

export function AcmeHero() {
  // Con prefers-reduced-motion, <LandingMotion> quita el desplazamiento.
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="relative overflow-x-clip bg-white pt-16">
      {/* Halo de marca, sutil, detrás del título */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(60%_55%_at_50%_0%,rgba(24,78,119,0.10),transparent_70%)]"
      />
      <main className="container relative mx-auto max-w-5xl px-4">
        <section
          id="inicio"
          className="w-full pb-12 pt-10 sm:pt-14 md:pb-20 md:pt-20 lg:pt-24"
        >
          <div className="flex flex-col items-center text-center">
            <motion.h1
              className="max-w-4xl text-balance text-[2rem] font-bold leading-[1.1] tracking-tighter text-[#0A2342] sm:text-5xl md:text-[3.25rem] lg:text-6xl"
              {...enter(0.1)}
            >
              Que te reserven directo,{" "}
              <span className="text-[#184E77]">
                sin perder consultas ni pagar comisiones.
              </span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-700 sm:text-xl"
              {...enter(0.2)}
            >
              Te armo la página de reservas de tu alojamiento: el huésped ve
              fechas y precios y te escribe por WhatsApp listo para reservar.
              Lista antes de enero. Pago único, y pagás recién cuando está
              terminada.
            </motion.p>

            <motion.div
              className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-5"
              {...enter(0.3)}
            >
              <Button
                variant="whatsapp"
                className="h-[52px] w-full rounded-xl px-6 font-heading text-base font-semibold text-[#06281A] shadow-lg shadow-whatsapp/25 sm:w-auto"
                size="lg"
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
              <a
                href="#casos"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-heading text-sm font-semibold text-[#184E77] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Ver webs que ya hice
                <ArrowDown size={16} aria-hidden />
              </a>
            </motion.div>

            <motion.div
              className="mt-7 flex w-full flex-col items-center gap-4"
              {...enter(0.4)}
            >
              <TrustStrip />
              <CupoSemanal variant="compact" className="w-full max-w-md" />
            </motion.div>

            <motion.div className="mt-10 w-full sm:mt-12" {...enter(0.5)}>
              <SaasVideoShowcase />
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
