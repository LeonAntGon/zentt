import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Título de sección con una bajada opcional. */
export function SectionTitle({
  children,
  intro,
  id,
  className,
  dark = false,
}: {
  children: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className={cn(
          "text-balance font-heading text-3xl font-bold leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-[#0A2342]",
        )}
      >
        {children}
      </h2>
      {intro ? (
        <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-white/85" : "text-slate-700")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
