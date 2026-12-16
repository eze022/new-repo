export interface Fecha {
  fecha: string; // ISO (YYYY-MM-DD)
  hora?: string; // HH:MM hora de Argentina
  titulo: string;
  lugar: string;
  ciudad: string;
  formato: string;
  url: string;
  urlTexto: string;
  /** Enlace de venta de entradas, solo si existe uno real. */
  entradasUrl?: string;
  estado: 'proximo' | 'agotado' | 'pasado';
}

// TODO: cargar fechas confirmadas con URL de venta de entradas (PLAN.md §12, punto 20).
// Solo se listan fechas con fuente pública verificada.
export const AGENDA: Fecha[] = [
  {
    fecha: '2026-12-18',
    hora: '22:00',
    titulo: 'Tributo a Luis Miguel en Chipica',
    lugar: 'Chipica Bar',
    ciudad: 'Guaymallén, Mendoza',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/p/Dg5M0Olx9IY/',
    urlTexto: 'Ver información',
    estado: 'proximo',
  },
  {
    fecha: '2026-11-26',
    titulo: 'Noche Alumbrar · Red Argentina de Adopción',
    lugar: 'Hard Rock Café Puerto Madero',
    ciudad: 'Buenos Aires',
    formato: 'Gala solidaria',
    url: 'https://instagram.com/p/DgbANkJlrXM',
    urlTexto: 'Ver la crónica',
    estado: 'pasado',
  },
  {
    fecha: '2026-10-30',
    titulo: 'Tributo a Luis Miguel en Chipica',
    lugar: 'Chipica Bar',
    ciudad: 'Guaymallén, Mendoza',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/p/Dg5M0Olx9IY/',
    urlTexto: 'Ver publicación',
    estado: 'pasado',
  },
  {
    fecha: '2026-10-15',
    titulo: 'Cena Show en Trilenium Casino',
    lugar: 'Trilenium Casino',
    ciudad: 'Tigre',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/reel/Derl5AioF1w/',
    urlTexto: 'Ver el reel',
    estado: 'agotado',
  },
];

// Una fecha sigue "vigente" hasta el final de su día (hora Argentina). Se evalúa en el momento del build.
export function esProxima(f: Fecha, ahora = new Date()) {
  return new Date(`${f.fecha}T23:59:59-03:00`) >= ahora;
}
export const proximas = (ahora = new Date()) => AGENDA.filter((f) => esProxima(f, ahora)).sort((a, b) => a.fecha.localeCompare(b.fecha));
export const pasadas = (ahora = new Date()) => AGENDA.filter((f) => !esProxima(f, ahora)).sort((a, b) => b.fecha.localeCompare(a.fecha));

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const fechaLarga = (iso: string) => cap(new Date(`${iso}T12:00:00-03:00`).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
export const fechaCorta = (iso: string) => cap(new Date(`${iso}T12:00:00-03:00`).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }));
