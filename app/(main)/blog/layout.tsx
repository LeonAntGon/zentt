import type { ReactNode } from "react";
import { Analytics } from "@/components/analytics/Analytics";

/** Analítica y banner de cookies para todo /blog (listado, categorías, etiquetas y posts). */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Analytics />
      {children}
    </>
  );
}
