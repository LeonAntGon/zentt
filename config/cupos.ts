/**
 * CUPOS DE LA SEMANA — se actualiza A MANO.
 *
 * Es la única fuente de los cupos que muestra la landing (hero, tarjeta de
 * precios y barra fija en celular). No hay números aleatorios ni contadores:
 * lo que pongas acá es lo que se ve.
 *
 * - semana: texto que sigue a "Semana del ..." (ej: "8 al 12 de diciembre").
 * - tomados: webs ya comprometidas esa semana (0..total).
 * - total: webs que tomás por semana.
 * - actualizado: fecha de la última actualización, formato AAAA-MM-DD.
 */
export const cupos = {
  semana: "8 al 12 de diciembre",
  tomados: 0,
  total: 4,
  actualizado: "2026-12-03",
} as const;

export type Cupos = typeof cupos;

/** Lugares libres (nunca negativo, nunca más que el total). */
export function cuposLibres(c: Pick<Cupos, "tomados" | "total"> = cupos): number {
  return Math.min(c.total, Math.max(0, c.total - c.tomados));
}

/** "2026-12-03" → "03/12/2026" (sin pasar por Date: no depende de la zona horaria). */
export function formatActualizado(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}
