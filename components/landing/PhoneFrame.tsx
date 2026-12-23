import Image from "next/image";
import { cn } from "@/lib/utils";

/** Celular con la captura real (720×1280) del sitio de un cliente. */
export function PhoneFrame({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[13%/7.6%] bg-[#0A2342] p-[3%] shadow-[0_24px_60px_-12px_rgba(10,35,66,0.5)] ring-1 ring-white/20",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={720}
        height={1280}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full rounded-[10.5%/6%]"
      />
    </div>
  );
}
