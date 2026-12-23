import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PhoneFrame } from "@/components/landing/PhoneFrame";
import { SectionTitle } from "@/components/landing/SectionTitle";

type Site = {
  name: string;
  /** Dirección como la lee la gente (con ñ). */
  domain: string;
  /** Dirección técnica (punycode si lleva ñ). */
  url: string;
  mobile: string;
};

const sites: Site[] = [
  { name: "Cabañas La Norita", domain: "cabañaslanorita.com", url: "https://xn--cabaaslanorita-tnb.com", mobile: "/landing/norita-movil.webp" },
  { name: "Cabañas Luz de Cielo", domain: "cabañasluzdecielo.com", url: "https://xn--cabaasluzdecielo-9tb.com", mobile: "/landing/luz-movil.webp" },
  { name: "La Guarida del Zorro", domain: "guaridadelzorro.com", url: "https://guaridadelzorro.com", mobile: "/landing/zorro-movil.webp" },
];

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#184E77] underline decoration-[#D98A3D] decoration-2 underline-offset-[6px] group-hover:decoration-[#184E77]";
const focusClass =
  "group rounded-2xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-8 focus-visible:outline-[#184E77]";

export function ClientSitesSection() {
  return (
    <section id="casos" className="scroll-mt-16 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl md:px-8">
        <SectionTitle className="mx-auto px-5 text-center md:px-0" intro="Están publicadas y funcionando. Entrá, recorrelas y después escribime.">
          Webs que ya hice
        </SectionTitle>
        {/* En celular se deslizan de costado; desde tablet van las tres juntas */}
        <ul className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[14%] pb-6 md:mt-14 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-4 md:pb-0 lg:gap-16">
          {sites.map((site) => (
            <li key={site.domain} className="relative w-full shrink-0 snap-center">
              <a href={site.url} target="_blank" rel="noopener noreferrer" className={`${focusClass} block text-center`}>
                <PhoneFrame
                  src={site.mobile}
                  alt={`Web de ${site.name} en un celular`}
                  sizes="(max-width: 767px) 72vw, 300px"
                  className="mx-auto max-w-[290px] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                />
                <span className="mt-7 block font-heading text-xl font-bold text-[#0A2342]">{site.name}</span>
                <span className={linkClass}>
                  {site.domain}
                  <ArrowUpRight size={18} aria-hidden />
                  <span className="sr-only">(se abre en otra pestaña)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href="https://inmonuevo.com.ar" target="_blank" rel="noopener noreferrer" className={`${focusClass} mx-5 mt-10 flex items-center gap-5 rounded-none border-t border-slate-300 pt-8 md:mx-auto md:mt-16 md:max-w-xl`}>
          <Image src="/landing/inmo-compu.webp" alt="" width={1600} height={1000} sizes="150px" className="h-auto w-[130px] shrink-0 rounded-lg ring-1 ring-slate-300 sm:w-[150px]" />
          <span>
            <span className="block text-base text-slate-700">También hice la web de una inmobiliaria</span>
            <span className={linkClass}>
              inmonuevo.com.ar
              <ArrowUpRight size={18} aria-hidden />
              <span className="sr-only">(se abre en otra pestaña)</span>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
