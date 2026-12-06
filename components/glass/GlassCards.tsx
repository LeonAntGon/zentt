import { Check, Globe, RefreshCw } from "lucide-react";
import { AirbnbIcon } from "@/components/icons/AirbnbIcon";
import { BookingIcon } from "@/components/icons/BookingIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";
import type {
  BookingCard,
  CalendarCard,
  GlassCardData,
  GlassChannel,
  MessageCard,
  NotificationCard,
} from "./types";

const ARS = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});
export const formatARS = (n: number) => ARS.format(n); // conserva el espacio no separable

const CHANNEL_META: Record<GlassChannel, { label: string; tile: string }> = {
  airbnb: { label: "Airbnb", tile: "bg-[#FF385C]" },
  booking: { label: "Booking", tile: "bg-[#003580]" },
  web: { label: "Web directa", tile: "bg-[#184E77]" },
  whatsapp: { label: "WhatsApp", tile: "bg-[#1EA952]" },
};

export function ChannelTile({
  channel,
  size = 28,
}: {
  channel: GlassChannel;
  size?: number;
}) {
  const { tile, label } = CHANNEL_META[channel];
  const icon = Math.round(size * 0.58);
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full text-white",
        tile
      )}
      style={{ width: size, height: size, fontSize: icon }}
    >
      {channel === "airbnb" && <AirbnbIcon title="" />}
      {channel === "booking" && <BookingIcon className="h-[1em] w-[1em]" />}
      {channel === "web" && <Globe style={{ width: icon, height: icon }} aria-hidden />}
      {channel === "whatsapp" && <WhatsAppIcon title="" />}
    </span>
  );
}

const TEXT = "text-[15px] leading-[1.4]";
const SOFT = "text-[var(--glass-ink-soft)]";

function Notification({ card }: { card: NotificationCard }) {
  return (
    <div className="flex items-start gap-3">
      <ChannelTile channel={card.source === "whatsapp" ? "whatsapp" : "web"} size={36} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className={cn("font-semibold", TEXT)}>{card.title}</p>
          <span className={cn("shrink-0 text-sm leading-[1.4]", SOFT)}>{card.time}</span>
        </div>
        <p className={cn(TEXT, SOFT)}>{card.body}</p>
      </div>
    </div>
  );
}

function Message({ card }: { card: MessageCard }) {
  return (
    <div className="flex items-start gap-3">
      <ChannelTile channel={card.channel} size={36} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className={cn("font-semibold", TEXT)}>{card.from}</p>
          <span className={cn("shrink-0 text-sm leading-[1.4]", SOFT)}>{card.time}</span>
        </div>
        <p className={cn(TEXT, SOFT)}>{card.body}</p>
      </div>
    </div>
  );
}

function Booking({ card }: { card: BookingCard }) {
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={cn("font-semibold", TEXT)}>{card.guest}</p>
          <p className={cn("text-sm leading-[1.4]", SOFT)}>{card.property}</p>
        </div>
        <ChannelTile channel="web" size={32} />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2 border-t border-white/60 pt-3">
        <div>
          <p className={cn("text-sm leading-[1.4]", SOFT)}>
            {card.dates} · {card.nights} noches
          </p>
          <p className="whitespace-nowrap text-[22px] font-bold leading-[1.3]">{formatARS(card.totalARS)}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1EA952]/15 px-3 py-1 text-sm font-semibold leading-[1.4] text-[var(--glass-green-ink)] ring-1 ring-[#1EA952]/40">
          <Check className="h-3.5 w-3.5" aria-hidden />
          {card.status}
        </span>
      </div>
    </div>
  );
}

function Calendar({ card }: { card: CalendarCard }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className={cn("font-semibold", TEXT)}>{card.title}</p>
        {card.badge ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1EA952]/15 px-2.5 py-0.5 text-sm font-semibold leading-[1.4] text-[var(--glass-green-ink)] ring-1 ring-[#1EA952]/40">
            <RefreshCw className="h-3.5 w-3.5" aria-hidden />
            {card.badge}
          </span>
        ) : null}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {card.days.map((d) => (
          <div
            key={d}
            className="rounded-lg bg-[#184E77]/10 py-1 text-center text-sm font-semibold leading-[1.4] text-[#184E77]"
          >
            {d}
          </div>
        ))}
      </div>
      {card.rows.map((row, ri) => (
        <div key={ri} className="relative">
          <div className="grid grid-cols-3 gap-1.5 pb-1">
            {row.dates.map((n) => (
              <span key={n} className={cn("pr-1 text-right text-sm leading-[1.4]", SOFT)}>
                {n}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {row.bookings.map((b) => (
              <div
                key={b.guest}
                className="flex min-w-0 items-center gap-2 rounded-full bg-white/80 py-1 pl-1 pr-3 shadow-sm ring-1 ring-white/70"
                style={{ gridColumn: `${b.start + 1} / span ${b.span}` }}
              >
                <ChannelTile channel={b.channel} size={24} />
                <span className="truncate text-sm font-medium leading-[1.4]">{b.guest}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function GlassCardBody({ card }: { card: GlassCardData }) {
  switch (card.type) {
    case "notificacion":
      return <Notification card={card} />;
    case "mensaje":
      return <Message card={card} />;
    case "reserva":
      return <Booking card={card} />;
    case "calendario":
      return <Calendar card={card} />;
  }
}
