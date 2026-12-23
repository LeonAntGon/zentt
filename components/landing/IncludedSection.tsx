import { SectionTitle } from "@/components/landing/SectionTitle";

const incluye = [
  ["Tu web de reservas", "Con tus fotos, tus cabañas, tus precios y las fechas libres."],
  ["Consultas por WhatsApp", "El huésped te escribe con la cabaña y las fechas ya elegidas."],
  ["Calendario conectado", "Las fechas ocupadas en Airbnb y Booking también se ven en tu calendario."],
  ["Panel para manejar todo", "Cambiás precios, fotos y reservas desde el celular, sin pagar por mes."],
  ["Tu dominio", "La dirección de tu página, con el primer año incluido."],
];

export function IncludedSection() {
  return (
    <section id="funcionalidades" className="scroll-mt-16 bg-[#0A2342] py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionTitle dark>Qué incluye</SectionTitle>
        <dl>
          {incluye.map(([titulo, texto]) => (
            <div key={titulo} className="grid gap-1 border-t border-white/20 py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
              <dt className="font-heading text-lg font-bold text-white">{titulo}</dt>
              <dd className="text-base leading-relaxed text-white/85">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
