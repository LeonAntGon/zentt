import { GlassScene } from "./GlassScene";
import type { GlassCardItem } from "./types";

/* Todo el contenido es ilustrativo: nombres y montos ficticios. */

const inquiries: GlassCardItem[] = [
  { type: "notificacion", id: "n1", source: "whatsapp", align: "left",
    title: "Lucía", body: "¿Tenés libre del 10 al 14 de enero?", time: "ahora" },
  { type: "notificacion", id: "n2", source: "web", align: "right",
    title: "Nueva consulta desde tu web", body: "Cabaña del Bosque · 4 personas · 3 noches", time: "hace 2 min" },
  { type: "notificacion", id: "n3", source: "whatsapp", align: "left",
    title: "Martín", body: "¿Aceptan mascotas? Vamos con un perro chico.", time: "hace 9 min" },
];

const calendar: GlassCardItem[] = [
  { type: "calendario", id: "c1", title: "Enero", badge: "Sincronizado",
    days: ["Jue", "Vie", "Sáb"],
    rows: [
      { dates: [2, 3, 4], bookings: [{ start: 0, span: 2, guest: "A. Krane", channel: "booking" }] },
      { dates: [9, 10, 11], bookings: [{ start: 1, span: 2, guest: "S. Brown", channel: "airbnb" }] },
      { dates: [16, 17, 18], bookings: [{ start: 0, span: 3, guest: "T. Lehner", channel: "web" }] },
    ] },
  { type: "mensaje", id: "m1", from: "Se actualiza solo", channel: "airbnb", align: "right",
    body: "Reserva de Airbnb cargada.", time: "" },
];

const direct: GlassCardItem[] = [
  { type: "reserva", id: "r1", guest: "Camila R.", property: "Cabaña del Bosque",
    dates: "10 al 14 de enero", nights: 4, totalARS: 480000, status: "Seña recibida" },
  { type: "notificacion", id: "r2", source: "web", align: "right",
    title: "Reserva directa", body: "Sin comisión de plataforma.", time: "hoy" },
];

export function SceneInquiries({ className }: { className?: string }) {
  return <GlassScene className={className} image={{ src: "/scenes/scene-a.jpg", alt: "Cabaña con luz cálida de tarde" }}
    cards={inquiries} label="Ejemplo ilustrativo: consultas de WhatsApp y del formulario web" />;
}
export function SceneCalendar({ className }: { className?: string }) {
  return <GlassScene className={className} image={{ src: "/scenes/scene-b.jpg", alt: "Interior de cabaña con luz natural" }}
    cards={calendar} label="Ejemplo ilustrativo: calendario con reservas de Airbnb, Booking y web directa" />;
}
export function SceneDirectBooking({ className }: { className?: string }) {
  return <GlassScene className={className} image={{ src: "/scenes/scene-c.jpg", alt: "Cabaña entre pinos al atardecer" }}
    cards={direct} label="Ejemplo ilustrativo: reserva directa con seña recibida" />;
}
