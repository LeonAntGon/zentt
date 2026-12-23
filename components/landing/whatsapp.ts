/**
 * Contacto público de WhatsApp para la landing.
 *
 * Es el mismo número que usa el flujo de pagos internacionales
 * (`lib/internationalPayments.ts`), pero se declara aparte para que el
 * marketing no dependa de la configuración de cobros.
 */
export const WHATSAPP_NUMBER = "5493813380751";
export const WHATSAPP_DISPLAY = "+54 9 381 338-0751";

/** Link de WhatsApp con mensaje precargado opcional. */
export function waHref(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Texto del único botón de acción de la landing. */
export const CTA_TEXTO = "Pedí tu muestra gratis";

/** Mensaje de apertura del CTA. */
export const WA_MESSAGES = {
  muestra: "Hola, vi la web de Zentt y quiero pedir la muestra gratis para mi alojamiento.",
} as const;
