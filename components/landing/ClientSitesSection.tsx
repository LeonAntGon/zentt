import Image from "next/image";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/landing/Reveal";
import { Placeholder } from "@/components/landing/Placeholder";

type FeaturedSite = {
  name: string;
  niche: string;
  domain: string;
  /** null = todavía sin dirección pública: se muestra sin botón. */
  url: string | null;
  /** Captura real en celular (390 px de ancho). null = placeholder visible. */
  mobileImage: string | null;
};

/** Orden intencional: primero las cabañas. */
const featured: FeaturedSite[] = [
  {
    name: "Cabañas La Norita",
    niche: "Cabañas",
    domain: "cabañaslanorita.com",
    url: "https://xn--cabaaslanorita-tnb.com",
    mobileImage: "/la-norita-mobile.png",
  },
  {
    name: "Cabañas Luz de Cielo",
    niche: "Cabañas",
    domain: "cabañasluzdecielo.com",
    url: "https://xn--cabaasluzdecielo-9tb.com",
    mobileImage: "/luz-de-cielo-mobile.png",
  },
  {
    name: "Estancia Chimpa",
    niche: "Casa de campo",
    domain: "estanciachimpa.com",
    url: "https://estanciachimpa.com",
    mobileImage: "/estancia-chimpa-mobile.png",
  },
  {
    name: "Guarida del Zorro",
    niche: "Alojamiento",
    domain: "guaridadelzorro.com",
    url: "https://guaridadelzorro.com",
    mobileImage: "/guarida-del-zorro-mobile.png",
  },
];

const alsoMade = {
  name: "Inmo Nuevo",
  niche: "inmobiliaria",
  url: "https://inmonuevo.com.ar",
  image: "/projects/inmonuevo.png",
};

function PhoneMockup({ site }: { site: FeaturedSite }) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[260px]">
      {/* Marco del teléfono */}
      <div className="rounded-[2.6rem] bg-[#0A2342] p-2.5 shadow-2xl shadow-[#0A2342]/25 ring-1 ring-black/10">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2.1rem] bg-white">
          {/* Isla / notch */}
          <span
            aria-hidden
            className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0A2342]"
          />
          {site.mobileImage ? (
            <Image
              src={site.mobileImage}
              alt={`Captura en celular del sitio de ${site.name}`}
              fill
              sizes="260px"
              loading="lazy"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 border-4 border-dashed border-amber-400 bg-amber-50 px-6 text-center">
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

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-14 sm:grid-cols-2 sm:gap-10 xl:max-w-6xl xl:grid-cols-4 xl:gap-8">
          {featured.map((site, i) => (
            <Reveal key={site.domain} delay={i * 0.08} className="flex flex-col items-center">
              <PhoneMockup site={site} />
              <div className="mt-6 text-center">
                <p className="font-heading text-xl font-bold text-[#0A2342]">
                  {site.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  {site.niche} · {site.domain}
                </p>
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

        {/* También hice */}
        <Reveal className="mx-auto mt-14 max-w-xl">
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
