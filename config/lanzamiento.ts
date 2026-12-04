/** Precio de lanzamiento del plan Temporada (usado por la calculadora). */
export const PRECIO_LANZAMIENTO = 200_000;

/**
 * Fin del precio de lanzamiento: 31/12/2026 23:59 hora de Argentina (UTC-3,
 * sin horario de verano). Fecha fija: el contador nunca se reinicia.
 */
export const FIN_LANZAMIENTO = new Date("2026-12-31T23:59:00-03:00");

const DAY_MS = 24 * 60 * 60 * 1000;

/** Días completos que faltan (0 = último día). null si ya venció. */
export function diasRestantes(now: Date = new Date()): number | null {
  const ms = FIN_LANZAMIENTO.getTime() - now.getTime();
  if (ms <= 0) return null;
  return Math.floor(ms / DAY_MS);
}
