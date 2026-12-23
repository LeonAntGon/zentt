import type { ReactNode } from "react";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Link2, Phone } from "lucide-react";
import { AirbnbIcon } from "@/components/icons/AirbnbIcon";
import { BookingIcon } from "@/components/icons/BookingIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Cabana } from "@/components/landing/Paisaje";
import { cn } from "@/lib/utils";

/**
 * Pantallas del recorrido dibujadas en código (nada de capturas): se ven
 * nítidas a cualquier tamaño. "Cabañas del Monte" es un ejemplo inventado.
 */

function Celular({ children, fondo = "bg-white" }: { children: ReactNode; fondo?: string }) {
  return (
    <div className="mx-auto w-full max-w-[330px] rounded-[44px] bg-[#0A2342] p-2.5 shadow-[0_40px_80px_-30px_rgba(10,35,66,0.6)]" aria-hidden>
      <div className={cn("relative flex h-[600px] flex-col overflow-hidden rounded-[35px] text-left text-[#0A2342]", fondo)}>{children}</div>
    </div>
  );
}

const PALETAS = [
  ["#DCE8F1", "#9DBFD6", "#184E77"],
  ["#F6E6D2", "#E9C9A2", "#8A4E1C"],
  ["#CFE0EC", "#5D90B0", "#0A2342"],
] as const;

function MiniPaisaje({ i, ancho = false, className }: { i: number; ancho?: boolean; className?: string }) {
  const [cielo, sierra, casa] = PALETAS[i % 3];
  return (
    <svg viewBox={ancho ? "0 52 120 53" : "0 0 120 120"} preserveAspectRatio="xMidYMid slice" className={cn("block", className)}>
      <path fill={cielo} d="M0 0h120v120H0z" />
      <circle cx={i % 2 ? 92 : 28} cy="28" r="9" fill="#fff" opacity=".85" />
      <path fill={sierra} d={i % 2 ? "M0 84 34 48 58 70 88 40 120 76V120H0Z" : "M0 72 30 46 62 78 94 52 120 70V120H0Z"} />
      <path fill="#fff" opacity=".9" d="M0 98Q60 84 120 98V120H0Z" />
      <Cabana x={i % 2 ? 44 : 72} y={100} s={0.72} pared={casa} techo="#0A2342" />
    </svg>
  );
}

function PantallaInstagram() {
  return (
    <Celular>
      <div className="flex items-center gap-3 px-5 pt-7"><ArrowLeft size={20} /><p className="text-base font-bold">cabanasdelmonte</p></div>
      <div className="mt-5 flex items-center gap-4 px-5">
        <span className="rounded-full bg-gradient-to-tr from-[#F2B45A] to-[#C13584] p-[3px]"><MiniPaisaje i={1} className="h-[74px] w-[74px] rounded-full border-[3px] border-white" /></span>
        <div><p className="text-base font-bold">Cabañas del Monte</p><p className="text-sm text-slate-600">Cabañas en la sierra</p></div>
      </div>
      <div className="relative mx-5 mt-5 flex items-center gap-2.5 rounded-xl bg-[#E8F0F6] px-4 py-3.5 text-[15px] font-bold text-[#184E77] ring-2 ring-[#184E77]">
        <Link2 size={19} /> cabañasdelmonte.com
        <svg viewBox="0 0 24 24" className="absolute -bottom-5 right-6 h-9 w-9 drop-shadow-md"><path d="M5 2 19 13.500 12.500 14.300 9 20.500Z" fill="#0A2342" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" /></svg>
      </div>
      <div className="mt-8 grid flex-1 grid-cols-3 content-start gap-0.5">
        {Array.from({ length: 9 }, (_, i) => <MiniPaisaje key={i} i={i + Math.floor(i / 3)} className="aspect-square w-full" />)}
      </div>
    </Celular>
  );
}

const DIAS = ["L", "M", "M", "J", "V", "S", "D"];

function MesEnero({ clase }: { clase: (dia: number) => string }) {
  return (
    <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
      {DIAS.map((d, i) => <span key={i} className="pb-1 text-[13px] text-slate-600">{d}</span>)}
      {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
        <span key={d} className={cn("flex h-[34px] items-center justify-center font-semibold", clase(d))} style={d === 1 ? { gridColumnStart: 5 } : undefined}>{d}</span>
      ))}
    </div>
  );
}

function PantallaWeb() {
  return (
    <Celular>
      <MiniPaisaje i={2} ancho className="h-[132px] w-full" />
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="font-heading text-xl font-bold">Cabaña del Arroyo</p>
        <p className="text-sm text-slate-600">Hasta 4 personas, $90.000 la noche</p>
        <p className="mb-2 mt-4 flex items-center justify-between text-[15px] font-bold">Enero <span className="flex gap-3 text-[#184E77]"><ChevronLeft size={18} /><ChevronRight size={18} /></span></p>
        <MesEnero
          clase={(d) =>
            d === 14 ? "rounded-l-full bg-[#184E77] text-white" : d === 17 ? "rounded-r-full bg-[#184E77] text-white" : d > 14 && d < 17 ? "bg-[#CFE0EC]" : [4, 5, 6, 7, 22, 23, 24].includes(d) ? "font-normal text-slate-500 line-through" : ""
          }
        />
        <div className="mt-auto">
          <p className="mb-3 flex items-baseline justify-between border-t border-slate-200 pt-3 text-[15px]">3 noches <strong className="font-heading text-xl">$270.000</strong></p>
          <p className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-bold text-[#06281A]"><WhatsAppIcon className="h-5 w-5" title="" /> Consultar</p>
        </div>
      </div>
    </Celular>
  );
}

function PantallaWhatsApp() {
  return (
    <Celular fondo="bg-[#EFE9E1]">
      <div className="flex items-center gap-3 bg-[#0B5C4F] px-4 pb-3 pt-7 text-white">
        <ArrowLeft size={20} />
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-base font-bold">H</span>
        <div className="flex-1"><p className="text-base font-bold leading-tight">Huésped</p><p className="text-[13px] text-white/90">en línea</p></div>
        <Phone size={19} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 text-[15px] leading-snug">
        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm">
          <p>Hola, quiero reservar:</p>
          <p className="mt-2 font-bold">Cabaña del Arroyo</p>
          <p>Del 14 al 17 de enero</p>
          <p>3 noches, 2 personas</p>
          <p className="mt-2 font-bold">Total: $270.000</p>
          <p className="mt-1 text-right text-xs text-slate-600">10:24</p>
        </div>
        <div className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-[#D7F8CB] p-3.5 shadow-sm">
          <p>¡Hola! Sí, está libre. Te paso los datos para la seña.</p>
          <p className="mt-1 text-right text-xs text-slate-700">10:26</p>
        </div>
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm">
          <p>Perfecto, gracias.</p>
          <p className="mt-1 text-right text-xs text-slate-600">10:27</p>
        </div>
      </div>
      <p className="m-3 rounded-full bg-white px-5 py-3 text-[15px] text-slate-600">Mensaje</p>
    </Celular>
  );
}

function PantallaCalendario() {
  return (
    <Celular fondo="bg-[#F8FAFC]">
      <div className="px-5 pt-7"><p className="font-heading text-xl font-bold">Tu calendario</p><p className="text-sm text-slate-600">Cabaña del Arroyo</p></div>
      <div className="mx-4 mt-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        <p className="mb-2 text-[15px] font-bold">Enero</p>
        <MesEnero
          clase={(d) =>
            d >= 14 && d <= 16
              ? cn("reserva-dia bg-[#BFE8CF] text-[#0C4A2A]", d === 14 && "rounded-l-full", d === 16 && "rounded-r-full")
              : d >= 4 && d <= 7
                ? cn("bg-[#FFDDE2] text-[#8A1230]", d === 4 && "rounded-l-full", d === 7 && "rounded-r-full")
                : d >= 22 && d <= 24
                  ? cn("bg-[#D5DFF3] text-[#003580]", d === 22 && "rounded-l-full", d === 24 && "rounded-r-full")
                  : ""
          }
        />
      </div>
      <div className="mx-4 mt-4 grid gap-2.5 text-[15px]">
        <p className="flex items-center gap-3 rounded-xl bg-white p-3 font-bold ring-1 ring-slate-200"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#17663C] text-white"><Check size={17} strokeWidth={3} /></span>Reserva directa, 14 al 17</p>
        <p className="flex items-center gap-3 px-3 py-1"><AirbnbIcon className="h-6 w-6 text-[#D70466]" title="" />Airbnb, 4 al 8</p>
        <p className="flex items-center gap-3 px-3 py-1"><BookingIcon className="h-6 w-6 text-[#003580]" />Booking, 22 al 25</p>
      </div>
    </Celular>
  );
}

export const PANTALLAS = [PantallaInstagram, PantallaWeb, PantallaWhatsApp, PantallaCalendario];
