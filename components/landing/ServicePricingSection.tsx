import { CtaButton } from "@/components/landing/CtaButton";
import { SectionTitle } from "@/components/landing/SectionTitle";
import {
  CANTIDAD_PAGOS,
  GARANTIA,
  PLANES,
  TAMBIEN_LISTO,
  TEXTO_LANZAMIENTO,
  TEXTO_PAGO_UNICO,
  formatPesos,
} from "@/config/oferta";

export function ServicePricingSection() {
  return (
    <section id="precios" className="scroll-mt-16 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle intro={TEXTO_PAGO_UNICO}>
          El precio depende de cuántos alojamientos tenés
        </SectionTitle>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <p className="border-l-[3px] border-[#E09F4F] pl-4 text-base font-semibold leading-snug text-[#0A2342]">
              {TEXTO_LANZAMIENTO}
            </p>
            <table className="mt-6 w-full border-collapse text-left">
              <caption className="sr-only">Precio según la cantidad de alojamientos</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Alojamientos</th>
                  <th scope="col">Precio</th>
                </tr>
              </thead>
              <tbody>
                {PLANES.map((plan) => (
                  <tr key={plan.desde} className="border-y border-slate-300">
                    <th scope="row" className="py-5 pr-3 text-base font-semibold text-[#0A2342] sm:text-lg">
                      {plan.etiqueta}
                    </th>
                    <td className="py-5 text-right">
                      <span className="block font-heading text-[1.75rem] font-bold leading-tight tracking-tight text-[#0A2342] sm:text-4xl">
                        {formatPesos(plan.precio)}
                      </span>
                      <span className="block whitespace-nowrap text-[15px] text-slate-700">
                        {CANTIDAD_PAGOS} pagos de {formatPesos(plan.precio / CANTIDAD_PAGOS)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-base text-slate-700">Todas incluyen lo mismo.</p>
          </div>

          <div className="flex flex-col gap-8">
            <div className="rounded-2xl bg-[#184E77] p-6 text-white sm:p-7">
              <h3 className="font-heading text-xl font-bold">Garantía</h3>
              <p className="mt-2 text-base leading-relaxed">{GARANTIA}</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0A2342]">También te dejo listo</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-800 marker:text-[#E09F4F]">
                {TAMBIEN_LISTO.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <CtaButton className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
