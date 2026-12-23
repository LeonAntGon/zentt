import { cn } from "@/lib/utils";

/**
 * Paisaje argentino ilustrado: cardones del norte a la izquierda, pinos y
 * cordillera nevada del sur a la derecha. Todo vectorial, sin fotos.
 */
type Tono = "dia" | "noche";

const PINO = "M0-66 10-45H5L16-24H9L21-3H3V6H-3V-3H-21L-9-24H-16L-5-45H-10Z";

function Pino({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return <path d={PINO} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} />;
}

function Cardon({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  return (
    <path
      d="M0 4V-70M0-22H-9Q-16-22-16-29V-46M0-32H8Q15-32 15-39V-58"
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={color}
      strokeWidth={9}
      strokeLinecap="round"
      fill="none"
    />
  );
}

/** Cabaña a dos aguas con la luz prendida. */
export function Cabana({ x = 0, y = 0, s = 1, pared, techo, luz = "#F2B45A" }: { x?: number; y?: number; s?: number; pared: string; techo: string; luz?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M14-58h9v20h-9z" fill={techo} />
      <path d="M-27 0V-26L0-50 27-26V0Z" fill={pared} />
      <path d="M-35-22 0-54 35-22 30-16 0-43-30-16Z" fill={techo} />
      <path d="M-17-22h14v12h-14zM5-22h12V0H5z" fill={luz} />
    </g>
  );
}

export function PaisajeFondo({ tono = "dia", className }: { tono?: Tono; className?: string }) {
  const n = tono === "noche";
  return (
    <svg viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" className={cn("block w-full", className)} aria-hidden>
      {/* Cordillera */}
      <path d="M520 520 700 300 780 350 905 170 985 262 1075 120 1190 265 1265 190 1390 320 1470 255 1600 370V520Z" fill={n ? "#16365C" : "#CFE0EC"} />
      <path d="M905 170 860 235 892 225 912 250 938 222 958 231ZM1075 120 1016 215 1050 202 1078 236 1106 204 1144 206ZM1265 190 1219 235 1250 228 1270 250 1292 226 1301 227Z" fill={n ? "#C9D8E6" : "#FFFFFF"} />
      {/* Quebrada del norte */}
      <path d="M0 290Q120 210 250 262T500 300Q640 330 760 420V520H0Z" fill={n ? "#1B3D63" : "#F3DFC6"} />
      <path d="M0 345Q160 285 310 335T640 400Q720 420 800 470V520H0Z" fill={n ? "#17375B" : "#E9C9A2"} />
      {/* Sierras del medio */}
      <path d="M0 430Q220 360 470 415T930 400Q1180 330 1600 420V520H0Z" fill={n ? "#113052" : "#9DBFD6"} />
      {[1010, 1046, 1088, 1322, 1356, 1398, 1440, 1510, 1552].map((x, i) => (
        <Pino key={x} x={x} y={392 + (i % 3) * 6} s={0.62 + (i % 3) * 0.12} fill={n ? "#0D2745" : "#5D90B0"} />
      ))}
      {[90, 168, 330, 452].map((x, i) => (
        <Cardon key={x} x={x} y={404 + (i % 2) * 8} s={0.5 + (i % 2) * 0.14} color={n ? "#0D2745" : "#5D90B0"} />
      ))}
    </svg>
  );
}

/** Loma de adelante: tapa el pie de los equipos y se funde con la sección siguiente. */
export function PaisajeFrente({ suelo, tono = "dia", className }: { suelo: string; tono?: Tono; className?: string }) {
  const n = tono === "noche";
  const oscuro = n ? "#061830" : "#184E77";
  const muyOscuro = n ? "#04122A" : "#0A2342";
  return (
    <svg viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice" className={cn("block w-full", className)} aria-hidden>
      <path d="M0 128Q260 70 560 116T1090 112Q1360 74 1600 122V220H0Z" fill={suelo} />
      <Cardon x={74} y={118} s={1.25} color={oscuro} />
      <Cardon x={148} y={108} s={0.85} color={muyOscuro} />
      <Cabana x={250} y={104} s={0.95} pared={oscuro} techo={muyOscuro} />
      <Cardon x={338} y={106} s={0.7} color={oscuro} />
      <Pino x={1412} y={102} s={0.75} fill={oscuro} />
      <Cabana x={1470} y={105} s={0.95} pared={oscuro} techo={muyOscuro} />
      <Pino x={1530} y={113} s={1.25} fill={muyOscuro} />
      <Pino x={1384} y={100} s={0.5} fill={oscuro} />
      <Pino x={1578} y={119} s={0.95} fill={muyOscuro} />
    </svg>
  );
}
