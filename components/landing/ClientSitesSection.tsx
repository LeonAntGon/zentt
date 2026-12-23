import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PhoneFrame } from "@/components/landing/PhoneFrame";
import { SectionTitle } from "@/components/landing/SectionTitle";
import { cn } from "@/lib/utils";

type Site = {
  name: string;
  /** Dirección como la lee la gente (con ñ). */
  domain: string;
  /** Dirección técnica (punycode si lleva ñ). */
  url: string;
  desktop: string;
  mobile: string;
};

const sites: Site[] = [
  {
    name: "Cabañas La Norita",
    domain: "cabañaslanorita.com",
    url: "https://xn--cabaaslanorita-tnb.com",
    desktop: "/landing/norita-compu.webp",
    mobile: "/landing/norita-celular.webp",
  },
  {
    name: "Cabañas Luz de Cielo",
    domain: "cabañasluzdecielo.com",
    url: "https://xn--cabaasluzdecielo-9tb.com",
    desktop: "/landing/luz-compu.webp",
    mobile: "/landing/luz-celular.webp",
  },
  {
    name: "La Guarida del Zorro",
    domain: "guaridadelzorro.com",
    url: "https://guaridadelzorro.com",
    desktop: "/landing/zorro-compu.webp",
    mobile: "/landing/zorro-celular.webp",
  },
  {
    name: "Inmonuevo, inmobiliaria",
    domain: "inmonuevo.com.ar",
    url: "https://inmonuevo.com.ar",
    desktop: "/landing/inmo-compu.webp",
    mobile: "/landing/inmo-celular.webp",
  },
];

/** large: a todo el ancho · aside: captura a la izquierda y texto al costado. */
function SiteCase({ site, large, aside }: { site: Site; large: boolean; aside: boolean }) {
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group block rounded-2xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-8 focus-visible:outline-[#184E77]", aside && "md:grid md:grid-cols-2 md:items-center md:gap-x-10")}
    >
      <span className="relative block pb-[9%] pr-[7%]">
        <Image
          src={site.desktop}
          alt={`Web de ${site.name} en una computadora`}
          width={1600}
          height={1000}
          sizes={large ? "(max-width: 1152px) 93vw, 1010px" : "(max-width: 767px) 93vw, 500px"}
          className="block h-auto w-full rounded-xl border border-slate-200 shadow-[0_18px_50px_-20px_rgba(10,35,66,0.35)]"
        />
        <span className={cn("absolute bottom-0 right-0 block", large ? "w-[26%] md:w-[21%]" : "w-[26%]")}>
          <PhoneFrame
            src={site.mobile}
            alt="La misma web en un celular"
            sizes={large ? "(max-width: 767px) 25vw, 230px" : "(max-width: 767px) 25vw, 135px"}
          />
        </span>
      </span>
      <span className="mt-5 block">
      <span className="block font-heading text-xl font-bold text-[#0A2342]">{site.name}</span>
      <span className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#184E77] underline decoration-[#E09F4F] decoration-2 underline-offset-[6px] group-hover:decoration-[#184E77]">
        {site.domain}
        <ArrowUpRight size={18} aria-hidden />
        <span className="sr-only">(se abre en otra pestaña)</span>
      </span>
      </span>
    </a>
  );
}

export function ClientSitesSection() {
  return (
    <section id="casos" className="scroll-mt-16 bg-[#F8FAFC] pb-20 pt-32 md:pt-44 lg:pb-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle intro="Están publicadas y funcionando. Entrá, recorrelas y después escribime.">
          Webs que ya hice
        </SectionTitle>
        <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {sites.map((site, i) => {
            const large = i === 0;
            const aside = i === sites.length - 1;
            return (
              <li key={site.domain} className={large || aside ? "md:col-span-2" : undefined}>
                <SiteCase site={site} large={large} aside={aside} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
