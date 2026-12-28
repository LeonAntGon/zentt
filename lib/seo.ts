import type { Metadata } from "next";

/** Imagen OG por defecto (1200x630). Vive en public/assets. */
export const DEFAULT_OG_IMAGE = {
  url: "/assets/zentt-og.jpg",
  width: 1200,
  height: 630,
  alt: "Zentt. Tu web de reservas, lista en 4 días.",
} as const;

export const SITE_NAME = "Zentt";
export const SITE_LOCALE = "es_AR";

type SocialInput = {
  title: string;
  description: string;
  /** Ruta relativa o URL absoluta de la página. */
  url: string;
  /** Imagen propia de la página; si falta se usa DEFAULT_OG_IMAGE. */
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Arma openGraph + twitter con fallback a la imagen por defecto.
 * Necesario porque definir `openGraph` en una página reemplaza por completo
 * el del layout, y sin esto la página quedaría sin og:image.
 */
export function buildSocialMetadata(
  input: SocialInput
): Pick<Metadata, "openGraph" | "twitter"> {
  const { title, description, url, type = "website" } = input;
  const custom = input.image?.trim();
  const image = custom
    ? { url: custom, alt: input.imageAlt || title }
    : { ...DEFAULT_OG_IMAGE };

  return {
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      title,
      description,
      url,
      images: [image],
      ...(type === "article"
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
