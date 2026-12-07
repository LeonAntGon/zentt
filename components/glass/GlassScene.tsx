"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import styles from "./glass.module.css";
import { GlassCardBody } from "./GlassCards";
import type { GlassCardItem } from "./types";

export type GlassSceneProps = {
  /** Foto de fondo (se recorta con object-fit: cover) */
  image: { src: string; alt: string; priority?: boolean };
  /** Máximo 4: backdrop-filter es caro. */
  cards: GlassCardItem[];
  /** Entrada escalonada + deriva sutil. Por defecto true. */
  animate?: boolean;
  /** Muestra la etiqueta "Ejemplo ilustrativo". Por defecto true. */
  illustrative?: boolean;
  /** Descripción accesible de la interfaz mostrada */
  label?: string;
  className?: string;
};

const MAX_CARDS = 4;
const STAGGER = 0.08; // 80 ms entre tarjetas

const ALIGN = {
  left: "self-start",
  center: "self-center",
  right: "self-end",
} as const;

export function GlassScene({
  image,
  cards,
  animate = true,
  illustrative = true,
  label,
  className,
}: GlassSceneProps) {
  const reduce = useReducedMotion();
  const shown = cards.slice(0, MAX_CARDS);
  const motionOn = animate && !reduce;

  const variants: Variants = motionOn
    ? {
        hidden: { opacity: 0, y: 28, scale: 0.97 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: "spring",
            stiffness: 260,
            damping: 22,
            delay: i * STAGGER,
          },
        }),
      }
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: animate ? 0.2 : 0 } },
      };

  return (
    <div
      role="group"
      aria-label={label ?? "Ejemplo ilustrativo de la interfaz de Zentt"}
      className={cn(styles.scene, "aspect-[4/5] w-full", className)}
      data-animate={motionOn ? "true" : "false"}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        priority={image.priority}
        className="object-cover"
      />
      <div className={styles.veil} aria-hidden />

      <div className="absolute inset-0 z-10 flex flex-col justify-center gap-3 px-[5%] pb-6 pt-14 md:px-8">
        {shown.map((card, i) => (
          <div
            key={card.id}
            className={cn(
              styles.drift,
              "w-[90%] md:w-[88%]",
              ALIGN[card.align ?? "center"]
            )}
            style={{ ["--drift-delay" as string]: `${0.9 + i * STAGGER + i * 0.4}s` }}
          >
            <motion.div
              className={cn(styles.glass, "p-3.5 md:p-4")}
              variants={variants}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <GlassCardBody card={card} />
            </motion.div>
          </div>
        ))}
      </div>

      {illustrative ? (
        <span
          className={cn(
            styles.chip,
            "absolute top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap px-3 py-1 text-[13px] font-medium leading-[1.4] text-[#0f172a]"
          )}
        >
          Ejemplo ilustrativo · datos ficticios
        </span>
      ) : null}
    </div>
  );
}
