export type GlassChannel = "airbnb" | "booking" | "web" | "whatsapp";

export type NotificationCard = {
  type: "notificacion";
  id: string;
  source: "whatsapp" | "web";
  title: string;
  body: string;
  time: string;
};

export type CalendarBooking = {
  /** Columna de inicio (0 = jue, 1 = vie, 2 = sáb) */
  start: 0 | 1 | 2;
  /** Cantidad de columnas que ocupa la barra */
  span: 1 | 2 | 3;
  guest: string;
  channel: Exclude<GlassChannel, "whatsapp">;
};

export type CalendarCard = {
  type: "calendario";
  id: string;
  title: string;
  days: [string, string, string];
  rows: { dates: [number, number, number]; bookings: CalendarBooking[] }[];
  /** Texto del badge, ej. "Sincronizado" */
  badge?: string;
};

export type BookingCard = {
  type: "reserva";
  id: string;
  guest: string;
  property: string;
  dates: string;
  nights: number;
  /** Monto en pesos argentinos (número entero) */
  totalARS: number;
  status: string;
};

export type MessageCard = {
  type: "mensaje";
  id: string;
  from: string;
  body: string;
  time: string;
  channel: GlassChannel;
};

export type GlassCardData = NotificationCard | CalendarCard | BookingCard | MessageCard;

export type GlassCardAlign = "left" | "center" | "right";
export type GlassCardItem = GlassCardData & { align?: GlassCardAlign };
