/**
 * OFERTA DE LA LANDING: única fuente de precios, cupos y garantía.
 *
 * Cuando sumes un cliente, cambiá solo CLIENTES_ACTUALES y publicá.
 */
export const CUPO_TOTAL = 10;
export const CLIENTES_ACTUALES = 4;
/** Suba mínima de los precios al completarse el cupo. */
export const SUBA_PORCENTAJE = 20;

/** Lugares libres (nunca negativo, nunca más que el total). */
export const LUGARES_RESTANTES = Math.min(
  CUPO_TOTAL,
  Math.max(0, CUPO_TOTAL - CLIENTES_ACTUALES),
);

/** "Quedan 16 lugares", "Queda 1 lugar" o null si ya no hay. */
export const LUGARES_TEXTO: string | null =
  LUGARES_RESTANTES === 0
    ? null
    : LUGARES_RESTANTES === 1
      ? "Queda 1 lugar"
      : `Quedan ${LUGARES_RESTANTES} lugares`;

export const TEXTO_LANZAMIENTO =
  LUGARES_TEXTO === null
    ? `Los ${CUPO_TOTAL} lugares con precio de lanzamiento ya se completaron.`
    : `Precio de lanzamiento para los primeros ${CUPO_TOTAL} clientes. ${LUGARES_TEXTO}. Después, los precios suben un ${SUBA_PORCENTAJE}% o más.`;

export type Plan = {
  /** Cantidad mínima de alojamientos del plan. */
  desde: number;
  etiqueta: string;
  precio: number;
};

/** Ordenados de menor a mayor. Todos incluyen lo mismo y se pagan en 2 partes. */
export const PLANES: readonly Plan[] = [
  { desde: 1, etiqueta: "1 o 2 alojamientos", precio: 120_000 },
  { desde: 3, etiqueta: "3 alojamientos", precio: 150_000 },
  { desde: 4, etiqueta: "4 o más alojamientos", precio: 200_000 },
];

export const CANTIDAD_PAGOS = 2;

export const PRECIO_DESDE = PLANES[0].precio;

export function planPara(alojamientos: number): Plan {
  return [...PLANES].reverse().find((p) => alojamientos >= p.desde) ?? PLANES[0];
}

/** Noches necesarias para cubrir el precio, redondeadas hacia arriba. */
export function nochesParaPagar(alojamientos: number, precioNoche: number): number {
  if (precioNoche <= 0) return 0;
  return Math.ceil(planPara(alojamientos).precio / precioNoche);
}

/** 120000 → "$120.000" (sin depender del idioma del navegador). */
export function formatPesos(n: number): string {
  return `$${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export const TEXTO_PAGO_UNICO =
  "Pago único. Sin comisiones ni mensualidades. Primer año de dominio incluido.";

/** Texto aprobado, idéntico en toda la web: usar siempre esta constante. */
export const GARANTIA =
  "Ves la muestra gratis. El primer pago es recién cuando tu web está online, y el segundo al mes. Tenés 48 horas de cambios sin cargo. Si no te gusta, no pagás.";

export const TAMBIEN_LISTO = [
  "Tu ficha de Google Maps",
  "Respuestas rápidas de WhatsApp",
  "Un código QR",
  "Un video tutorial",
] as const;
