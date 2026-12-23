import { Recorrido } from "@/components/landing/Recorrido";
import { SectionTitle } from "@/components/landing/SectionTitle";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="scroll-mt-16 bg-white pb-20 pt-20 lg:pb-12 lg:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle intro="Así llega una reserva directa, desde que el huésped te encuentra hasta tu calendario.">
          Basta de responder solo por el precio
        </SectionTitle>
        <Recorrido />
        <p className="mt-10 text-[15px] text-slate-600">Las pantallas, los nombres y los precios son de ejemplo.</p>
      </div>
    </section>
  );
}
