/**
 * CLIENTES DE "WEBS QUE YA HICE" — se edita a mano.
 * El orden de la lista es el orden en la landing.
 *
 * Para actualizar seguidores: cambiar `instagram.seguidores` de cada cliente
 * y, si cambia el total, `seguidoresTotal`.
 */
export type Cliente = {
  name: string;
  niche: string;
  domain: string;
  /** null = todavía sin dirección pública: se muestra sin botón. */
  url: string | null;
  instagram: { url: string; seguidores: string };
  /** Captura en celular (390×844 a 2x) en /public. null = placeholder visible. */
  captura: { src: string; alt: string } | null;
  /** Barra de estado del teléfono: color de la parte de arriba de su web. */
  barra: { fondo: string; iconos: "claros" | "oscuros" };
};

/** Medidas reales de las capturas, en píxeles. */
export const CAPTURA_ANCHO = 780;
export const CAPTURA_ALTO = 1688;

/** Suma redondeada para abajo (al 31/12/2026: unos 27.288). */
export const seguidoresTotal = "27 mil";

export const clientes: Cliente[] = [
  {
    name: "Estancia Chimpa",
    niche: "Casa de campo",
    domain: "estanciachimpa.com",
    url: "https://estanciachimpa.com",
    instagram: {
      url: "https://www.instagram.com/estanciachimpa/",
      seguidores: "16,9 mil",
    },
    captura: {
      src: "/clientes/estancia-chimpa.webp",
      alt: "Web de Estancia Chimpa en un celular: título “Una casa de campo entre viñas, en el valle de Cafayate”, botón para consultar disponibilidad y tres fotos de la casa.",
    },
    barra: { fondo: "#f6f5f1", iconos: "oscuros" },
  },
  {
    name: "Cabañas Luz de Cielo",
    niche: "Cabañas",
    domain: "cabañasluzdecielo.com",
    url: "https://xn--cabaasluzdecielo-9tb.com",
    instagram: {
      url: "https://www.instagram.com/cabanas_luz_de_cielo/",
      seguidores: "5.666",
    },
    captura: {
      src: "/clientes/luz-de-cielo.webp",
      alt: "Web de Cabañas Luz de Cielo en un celular: vista aérea de las cabañas en Mina Clavero al atardecer, con botones para consultar disponibilidad y ver cabañas.",
    },
    barra: { fondo: "#5f3836", iconos: "claros" },
  },
  {
    name: "Cabañas La Norita",
    niche: "Cabañas",
    domain: "cabañaslanorita.com",
    url: "https://xn--cabaaslanorita-tnb.com",
    instagram: {
      url: "https://www.instagram.com/vanespitteler.cabanasdelta/",
      seguidores: "3.664",
    },
    captura: {
      src: "/clientes/la-norita.webp",
      alt: "Web de Cabañas La Norita en un celular: logo, dirección en Tigre y lista de alojamientos con foto, capacidad y comodidades.",
    },
    barra: { fondo: "#dde2e3", iconos: "oscuros" },
  },
  {
    name: "Guarida del Zorro",
    niche: "Alojamiento",
    domain: "guaridadelzorro.com",
    url: "https://guaridadelzorro.com",
    instagram: {
      url: "https://www.instagram.com/laguaridadelzorro.sl/",
      seguidores: "1.058",
    },
    captura: {
      src: "/clientes/guarida-del-zorro.webp",
      alt: "Web de La Guarida del Zorro en un celular: parque con pileta y sierras de fondo, con botones para explorar alojamientos y contactar.",
    },
    barra: { fondo: "#21588f", iconos: "claros" },
  },
];
