/**
 * CUPOS DE LA SEMANA — solo editás `tomados`.
 *
 * Es la única fuente de los cupos que muestra la landing (hero, tarjeta de
 * precios y barra fija en celular). No hay números aleatorios ni contadores.
 *
 * - tomados: webs ya comprometidas para la semana que se muestra (0..total).
 * - total: webs que tomás por semana.
 *
 * La semana ("Semana del 7 al 11 de diciembre") y la fecha de "Actualizado el"
 * se calculan solas con la fecha de hoy en Argentina. Ojo: cuando pasa el
 * lunes la landing muestra la semana siguiente, así que acordate de volver
 * `tomados` al número real de esa semana.
 */
export const cupos = {
  tomados: 1,
  total: 4,
} as const;

export type Cupos = typeof cupos;

/** Lugares libres (nunca negativo, nunca más que el total). */
export function cuposLibres(c: Pick<Cupos, "tomados" | "total"> = cupos): number {
  return Math.min(c.total, Math.max(0, c.total - c.tomados));
}

/** Fecha de calendario sin hora (mes 1-12). */
export type Fecha = { y: number; m: number; d: number };

const ZONA = "America/Argentina/Tucuman";

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/** Fecha de hoy en Argentina, sin importar la zona horaria del navegador. */
export function hoyEnArgentina(now: Date = new Date()): Fecha {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

/** { 2026, 12, 4 } → "04/12/2026". */
export function formatFecha({ y, m, d }: Fecha): string {
  const dd = String(d).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  return `${dd}/${mm}/${y}`;
}

function sumarDias({ y, m, d }: Fecha, dias: number): Fecha {
  const t = new Date(Date.UTC(y, m - 1, d + dias));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

/**
 * Semana hábil siguiente: del primer lunes posterior a hoy a su viernes.
 * "7 al 11 de diciembre" o, si cruza de mes, "28 de diciembre al 1 de enero".
 */
export function semanaSiguiente(hoy: Fecha): string {
  const diaSemana = new Date(Date.UTC(hoy.y, hoy.m - 1, hoy.d)).getUTCDay(); // 0 = domingo
  const hastaLunes = ((8 - diaSemana) % 7) || 7;
  const lunes = sumarDias(hoy, hastaLunes);
  const viernes = sumarDias(lunes, 4);
  const mesViernes = MESES[viernes.m - 1];
  return lunes.m === viernes.m
    ? `${lunes.d} al ${viernes.d} de ${mesViernes}`
    : `${lunes.d} de ${MESES[lunes.m - 1]} al ${viernes.d} de ${mesViernes}`;
}
