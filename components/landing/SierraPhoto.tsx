import { getImageProps } from "next/image";

/**
 * Foto real de Cabañas Luz de Cielo (Mina Clavero), usada con permiso.
 * Recorte vertical en celular y horizontal en pantallas grandes.
 */
export function SierraPhoto({ priority = false, className }: { priority?: boolean; className?: string }) {
  const common = { alt: "", sizes: "100vw", quality: 70 };
  const movil = getImageProps({ ...common, src: "/landing/sierra-movil.webp", width: 1080, height: 1440, sizes: "(max-width: 767px) 135vw" }).props;
  const { srcSet, ...compu } = getImageProps({
    ...common,
    src: "/landing/sierra.webp",
    width: 1600,
    height: 1200,
  }).props;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={movil.srcSet} sizes={movil.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt vacío: decorativa */}
      <img
        {...compu}
        srcSet={srcSet}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
