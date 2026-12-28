const configuredPublicSiteUrl =
  process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "https://zentt.agency";

export const PUBLIC_SITE_URL = configuredPublicSiteUrl.replace(/\/$/, "");

/**
 * Clientes con web propia hecha aparte (lee sus datos de Zentt): el panel enlaza
 * a esa web y no a zentt.agency/<slug>. Al pasar a dominio propio, cambiarlo acá.
 */
const EXTERNAL_SITES: Record<string, string> = {
  // Dominio de muestra hasta que el cliente lo compre; la web real hoy está
  // en caba-as-luz-de-cielo.vercel.app.
  luzdecielo: "cabanasluzdecielo.com",
  // Provisorio hasta que tenga dominio propio.
  estanciachimpa: "estancia-chimpa.leotuc.workers.dev",
};

function externalHost(slug?: string | null, customDomain?: string | null): string {
  return ((slug && EXTERNAL_SITES[slug]) || customDomain || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
}

export function getPublicSiteUrl(
  slug?: string | null,
  customDomain?: string | null
): string {
  const domain = externalHost(slug, customDomain);
  if (domain) return `https://${domain}`;
  return slug ? `${PUBLIC_SITE_URL}/${encodeURIComponent(slug)}` : "";
}

export function getPublicDisplayUrl(
  slug?: string | null,
  customDomain?: string | null
): string {
  const domain = externalHost(slug, customDomain);
  if (domain) return domain;
  return slug ? `${PUBLIC_SITE_URL.replace(/^https?:\/\//i, "")}/${slug}` : "";
}
