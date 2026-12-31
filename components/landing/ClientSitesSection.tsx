import Image from "next/image";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Reveal } from "@/components/landing/Reveal";
import { Placeholder } from "@/components/landing/Placeholder";
import {
  CAPTURA_ALTO,
  CAPTURA_ANCHO,
  clientes,
  seguidoresTotal,
  type Cliente,
} from "@/config/clientes";

const alsoMade = {
  name: "Inmo Nuevo",
  niche: "inmobiliaria",
  url: "https://inmonuevo.com.ar",
  image: "/projects/inmonuevo.png",
};

/** Hora, recorte, señal y batería. Decorativa: la captura empieza debajo. */
function StatusBar({ barra }: { barra: Cliente["barra"] }) {
  return (
    <div
      aria-hidden
      className={`relative flex h-9 shrink-0 items-center justify-between pl-6 pr-5 ${
        barra.iconos === "claros" ? "text-white" : "text-[#111418]"
      }`}
      style={{ backgroundColor: barra.fondo }}
    >
      <span className="font-body text-xs font-semibold leading-none tabular-nums">
        9:41
      </span>
      <span className="absolute left-1/2 top-1/2 h-5 w-[72px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#08090b]" />
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 16 11" fill="currentColor" className="h-2.5 w-auto">
          <rect x="0" y="7" width="3" height="4" rx="0.8" />
          <rect x="4.3" y="5" width="3" height="6" rx="0.8" />
          <rect x="8.6" y="2.5" width="3" height="8.5" rx="0.8" />
          <rect x="12.9" y="0" width="3" height="11" rx="0.8" />
        </svg>
        <svg viewBox="0 0 25 12" fill="none" className="h-[11px] w-auto">
          <rect
            x="0.5"
            y="0.5"
            width="21"
            height="11"
            rx="3.2"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <rect x="2" y="2" width="18" height="8" rx="1.9" fill="currentColor" />
          <path d="M23 4v4c.9-.3 1.5-1.1 1.5-2S23.9 4.3 23 4z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

function PhoneMockup({ site }: { site: Cliente }) {
  return (
    <div className="mx-auto w-full max-w-[260px]">
      {/* Marco: borde fino casi negro, con un reflejo suave en el canto */}
      <div className="rounded-[2.5rem] bg-gradient-to-br from-[#3a3d43] via-[#0c0d10] to-[#26282d] p-[5px] shadow-[0_18px_40px_-14px_rgba(10,35,66,0.35),inset_0_0_0_1px_rgba(255,255,255,0.16)]">
        <div className="flex aspect-[390/844] flex-col overflow-hidden rounded-[2.2rem] bg-white">
          <StatusBar barra={site.barra} />
          {site.captura ? (
            <Image
              src={site.captura.src}
              alt={site.captura.alt}
              width={CAPTURA_ANCHO}
              height={CAPTURA_ALTO}
              sizes="260px"
              loading="lazy"
              className="min-h-0 w-full flex-1 object-cover object-top"
            />
          ) : (
            <div className="flex w-full flex-1 flex-col items-center justify-center gap-3 border-4 border-dashed border-amber-400 bg-amber-50 px-6 text-center">
              <ImageOff size={28} className="text-amber-800" aria-hidden />
              <Placeholder className="text-xs">
                Captura en celular de {site.domain}
              </Placeholder>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ClientSitesSection() {
  return (
    <section
      id="casos"
      className="scroll-mt-20 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <Badge variant="eyebrow" className="mb-4">
            CASOS REALES
          </Badge>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Webs que ya hice
          </h2>
          <p className="text-lg text-slate-700">
            Páginas publicadas y funcionando. Entrá, miralas y sacate las dudas
            antes de escribirme.
          </p>
        </Reveal>

        {/* En celular se desliza de costado (el scroll queda dentro de la fila); desde sm es grilla */}
        <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-8 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-2xl sm:grid-cols-2 sm:gap-10 sm:overflow-visible sm:px-0 sm:pb-0 xl:max-w-6xl xl:grid-cols-4 xl:gap-8 [&::-webkit-scrollbar]:hidden">
          {clientes.map((site, i) => (
            <Reveal
              key={site.domain}
              delay={i * 0.08}
              className="flex w-[72vw] max-w-[280px] shrink-0 snap-start flex-col items-center sm:w-auto sm:max-w-none"
            >
              <PhoneMockup site={site} />
              <div className="mt-6 text-center">
                <p className="font-heading text-xl font-bold text-[#0A2342]">
                  {site.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  {site.niche} · {site.domain}
                </p>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${site.instagram.seguidores} seguidores en el Instagram de ${site.name} (se abre en otra pestaña)`}
                  className="mt-1 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] text-slate-700 underline-offset-4 transition-colors hover:text-[#0A2342] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {site.instagram.seguidores} seguidores
                </a>
              </div>
              {site.url ? (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver sitio de ${site.name} (se abre en otra pestaña)`}
                  className="mt-4 inline-flex h-11 items-center gap-1.5 rounded-xl border-2 border-[#0A2342] px-5 font-heading text-sm font-semibold text-[#0A2342] transition-colors hover:bg-[#0A2342] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Ver sitio
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              ) : (
                <p className="mt-4 inline-flex h-11 items-center rounded-xl border-2 border-dashed border-slate-300 px-5 font-heading text-sm font-semibold text-slate-700">
                  Próximamente en línea
                </p>
              )}
            </Reveal>
          ))}
        </div>

        {/* Línea de confianza */}
        <Reveal className="mx-auto mt-6 max-w-2xl text-center sm:mt-14">
          <p className="text-balance font-heading text-lg font-semibold text-[#0A2342]">
            Alojamientos con más de {seguidoresTotal} seguidores en Instagram ya
            tienen su web hecha por mí.
          </p>
        </Reveal>

        {/* También hice */}
        <Reveal className="mx-auto mt-8 max-w-xl">
          <a
            href={alsoMade.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver sitio de ${alsoMade.name} (se abre en otra pestaña)`}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 pr-5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="relative aspect-[1329/639] w-28 shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200">
              <Image
                src={alsoMade.image}
                alt=""
                fill
                sizes="112px"
                loading="lazy"
                className="object-cover object-top"
              />
            </span>
            <span className="min-w-0 flex-1 text-sm text-slate-800">
              También hice:{" "}
              <span className="font-semibold text-[#0A2342]">
                {alsoMade.name}
              </span>{" "}
              ({alsoMade.niche})
            </span>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-[#184E77] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default ClientSitesSection;
