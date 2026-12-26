"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";

const YOUTUBE_ID = "uAgHlFWGq80";
const VIDEO_TITLE =
  "Zentt — tu web de reservas directas, lista para la temporada";
const POSTER_SRC = `https://i.ytimg.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`;
const EMBED_SRC =
  `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}` +
  "?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1";

/**
 * Video de presentación (YouTube) dentro de un marco con la estética Zentt.
 * Click-to-play: el iframe de YouTube solo se carga cuando el usuario lo pide;
 * antes se muestra la miniatura del video.
 */
export function SaasVideoShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasStarted, setHasStarted] = useState(false);

  // Pausa el video si el usuario scrollea fuera del Hero.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasStarted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return;
        iframeRef.current?.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
          "*",
        );
      },
      { threshold: 0.25 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [hasStarted]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate mx-auto w-full max-w-5xl"
    >
      {/* Glow ambiental detrás del marco */}
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-x-10 bottom-0 top-1/3 -z-10 rounded-[3rem] bg-primary/20 blur-3xl"
          animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.04, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-10 bottom-0 top-1/3 -z-10 rounded-[3rem] bg-primary/15 blur-3xl"
        />
      )}

      <div
        ref={containerRef}
        role="group"
        aria-label="Video de presentación de Zentt"
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-primary/10 ring-1 ring-primary/5 sm:rounded-3xl"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          {hasStarted ? (
            <iframe
              ref={iframeRef}
              src={EMBED_SRC}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <Image
              src={POSTER_SRC}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          )}

          {/* Overlay de reproducción */}
          <AnimatePresence>
            {!hasStarted ? (
              <motion.button
                key="play-overlay"
                type="button"
                onClick={() => setHasStarted(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
              >
                <span className="relative flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
                  {!prefersReducedMotion ? (
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-primary/30"
                      animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  ) : null}
                  <span className="relative flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 ring-4 ring-white/40 transition-transform duration-300 group-hover:scale-105">
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                </span>
                <span className="sr-only">Reproducir video: {VIDEO_TITLE}</span>
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
