"use client";

import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";

type TocHeading = { id: string; text: string; level: 2 | 3 };

export function BlogToc({ headings }: { headings: TocHeading[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.filter((h) => h.level === 2).length < 3) return null;

  let section = 0;
  return (
    <nav aria-label="Índice del artículo" className="rounded-2xl border border-slate-200 bg-slate-50/70">
      <details open className="group">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-sky-800 [&::-webkit-details-marker]:hidden">
          <ListTree size={16} aria-hidden />
          En este artículo
          <span className="ml-auto text-xs font-semibold normal-case tracking-normal text-slate-500 group-open:hidden">Mostrar</span>
          <span className="ml-auto hidden text-xs font-semibold normal-case tracking-normal text-slate-500 group-open:inline">Ocultar</span>
        </summary>
        <ol className="space-y-0.5 px-3 pb-4 text-[0.95rem]">
          {headings.map((h) => {
            if (h.level === 2) section += 1;
            const isActive = active === h.id;
            return (
              <li key={h.id} className={h.level === 3 ? "ml-8" : undefined}>
                <a
                  href={`#${h.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    const el = document.getElementById(h.id);
                    if (!el) return;
                    e.preventDefault();
                    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                    history.replaceState(null, "", `#${h.id}`);
                    setActive(h.id);
                  }}
                  className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-sky-100/70 hover:text-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive ? "bg-sky-100 font-semibold text-sky-900" : "text-slate-700"
                  }`}
                >
                  {h.level === 2 ? (
                    <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${isActive ? "bg-sky-700 text-white" : "bg-white text-sky-800 ring-1 ring-sky-200"}`}>
                      {section}
                    </span>
                  ) : (
                    <span className="size-1.5 shrink-0 rounded-full bg-sky-300" aria-hidden />
                  )}
                  <span className="leading-snug">{h.text}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </details>
    </nav>
  );
}
