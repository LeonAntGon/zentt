import { notFound } from "next/navigation";
import {
  SceneCalendar,
  SceneDirectBooking,
  SceneInquiries,
} from "@/components/glass/scenes";

export const metadata = { title: "Glass scenes · Zentt dev" };

function Block({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <h2 className="font-heading text-3xl font-bold leading-tight text-slate-900">{title}</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{note}</p>
      </div>
      <div className="mx-auto w-full max-w-[560px]">{children}</div>
    </section>
  );
}

export default function GlassDevPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className="mx-auto max-w-5xl space-y-24 px-4 py-12 font-body">
      <header>
        <p className="text-xs font-extrabold tracking-[0.12em] text-[#184E77]">ZENTT · UI WORKBENCH</p>
        <h1 className="font-heading text-4xl font-bold text-slate-900">Escenas de vidrio (GlassScene)</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Componente reutilizable para futuras webs. Interfaz ilustrativa con datos ficticios.
        </p>
      </header>
      <Block id="a" title="Que no se te escape ninguna consulta"
        note="Notificaciones de WhatsApp y del formulario web, apiladas.">
        <SceneInquiries />
      </Block>
      <Block id="b" title="Tu calendario al día con Airbnb y Booking"
        note="Se actualiza solo. La sincronización es por iCal y puede tener demora.">
        <SceneCalendar />
      </Block>
      <Block id="c" title="Reservas directas, sin comisión"
        note="Reserva de ejemplo con seña recibida, en pesos argentinos.">
        <SceneDirectBooking />
      </Block>
    </main>
  );
}
