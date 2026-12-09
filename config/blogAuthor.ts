import { perfil } from "@/config/perfil";

/**
 * AUTOR DE LOS ARTÍCULOS DEL BLOG.
 * Nombre y foto salen de config/perfil.ts. `cargo`, `bio` y `redes` son opcionales:
 * si están en null/vacíos no se muestran ni se publican en el JSON-LD.
 */
export const blogAuthor = {
  nombre: perfil.nombre,
  foto: perfil.foto,
  cargo: null as string | null,
  bio: null as string | null,
  /** Perfiles públicos (LinkedIn, Instagram…) para `sameAs`. */
  redes: [] as string[],
};
