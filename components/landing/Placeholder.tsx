import { cn } from "@/lib/utils";

/**
 * PLACEHOLDER VISIBLE: marca un dato que falta completar. Buscá
 * "<Placeholder" en el proyecto para encontrarlos todos.
 */
export function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <mark
      className={cn(
        "rounded bg-amber-200 px-1 font-semibold text-amber-950",
        className,
      )}
    >
      {children}
    </mark>
  );
}
