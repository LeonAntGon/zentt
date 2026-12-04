"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const formatEsAr = (n: number) => Math.round(n).toLocaleString("es-AR");

type NumberTickerProps = {
  value: number;
  className?: string;
  format?: (n: number) => string;
};

/**
 * Magic UI NumberTicker (versión liviana). Anima desde el valor anterior al
 * nuevo; con prefers-reduced-motion muestra el valor directo. Solo muestra
 * números que recibe por props (nunca inventa valores).
 */
export function NumberTicker({
  value,
  className,
  format = formatEsAr,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced) {
      node.textContent = format(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = format(v);
      },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, reduced, format]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(value)}
    </span>
  );
}
