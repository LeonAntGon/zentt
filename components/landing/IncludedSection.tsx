import type { ReactNode } from "react";
import { AirbnbIcon } from "@/components/icons/AirbnbIcon";
import { BookingIcon } from "@/components/icons/BookingIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SectionTitle } from "@/components/landing/SectionTitle";

const incluye = [
  ["Tu web de reservas", "Con tus fotos, tus cabañas, tus precios y las fechas libres."],
  ["Consultas por WhatsApp", "El huésped te escribe con la cabaña y las fechas ya elegidas."],
  ["Calendario conectado", "Las fechas ocupadas en Airbnb y Booking también se ven en tu calendario."],
  ["Panel para manejar todo", "Cambiás precios, fotos y reservas desde el celular, sin pagar por mes."],
  ["Tu dominio", "La dirección de tu página, con el primer año incluido."],
];

const compatibles: [string, ReactNode][] = [
  ["WhatsApp", <WhatsAppIcon key="w" className="h-6 w-6" title="" />],
  ["Airbnb", <AirbnbIcon key="a" className="h-6 w-6" title="" />],
  ["Booking", <BookingIcon key="b" className="h-6 w-6" />],
  ["Instagram", <InstagramIcon key="i" className="h-6 w-6" />],
];

export function IncludedSection() {
  return (
    <section id="funcionalidades" className="scroll-mt-16 bg-[#0A2342] py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <div>
          <SectionTitle dark>Qué incluye tu web</SectionTitle>
          <p className="mt-6 text-lg text-white/85">Funciona con lo que ya usás:</p>
          <ul className="mt-4 grid max-w-xs grid-cols-2 gap-x-6 gap-y-4 text-base font-semibold text-white">
            {compatibles.map(([nombre, icono]) => (
              <li key={nombre} className="flex items-center gap-3">{icono}{nombre}</li>
            ))}
          </ul>
        </div>
        <dl className="border-b border-white/20">
          {incluye.map(([titulo, texto]) => (
            <div key={titulo} className="grid gap-1 border-t border-white/20 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
              <dt className="font-heading text-lg font-bold text-white">{titulo}</dt>
              <dd className="text-base leading-relaxed text-white/85">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
