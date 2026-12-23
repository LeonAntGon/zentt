import Image from "next/image";
import { cn } from "@/lib/utils";

/** Celular con la captura real (1040×1848) del sitio de un cliente. */
export function PhoneFrame({ src, alt, sizes, priority = false, className }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={cn("rounded-[13%/7.6%] bg-[#0A2342] p-[3%] shadow-[0_30px_60px_-20px_rgba(10,35,66,0.55)] ring-1 ring-black/5", className)}>
      <Image
        src={src}
        alt={alt}
        width={1040}
        height={1848}
        sizes={sizes}
        quality={90}
        priority={priority}
        className="block h-auto w-full rounded-[10.5%/6%]"
      />
    </div>
  );
}
