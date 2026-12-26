"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Respeta prefers-reduced-motion en toda la landing: motion desactiva los
 * desplazamientos/escalas (solo quedan fundidos) sin cambiar el árbol de DOM.
 */
export function LandingMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
