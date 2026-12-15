export interface Fecha {
  fecha: string; // ISO
  titulo: string;
  lugar: string;
  ciudad: string;
  formato: string;
  url: string;
  urlTexto: string;
  estado: 'proximo' | 'agotado' | 'pasado';
}

// TODO: cargar fechas confirmadas con URL de venta de entradas (PLAN.md §12, punto 20).
export const AGENDA: Fecha[] = [
  {
    fecha: '2026-12-18',
    titulo: 'Una noche para sacar tu lado más romántico',
    lugar: 'Chipica',
    ciudad: 'Buenos Aires',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/p/Dg5M0Olx9IY/',
    urlTexto: 'Ver información',
    estado: 'proximo',
  },
  {
    fecha: '2026-12-03',
    titulo: 'Cena Show en Trilenium Casino',
    lugar: 'Trilenium Casino',
    ciudad: 'Tigre',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/reel/Derl5AioF1w/',
    urlTexto: 'Ver el reel',
    estado: 'agotado',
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
    fecha: '2026-11-20',
    titulo: 'Show en el Centro Naval',
    lugar: 'Centro Naval',
    ciudad: 'Buenos Aires',
    formato: 'Evento privado',
    url: 'https://www.instagram.com/p/Df-_V-FAZAx/',
    urlTexto: 'Ver publicación',
    estado: 'pasado',
  },
  {
    fecha: '2026-10-30',
    titulo: 'Cena Show en Chipica',
    lugar: 'Chipica',
    ciudad: 'Buenos Aires',
    formato: 'Cena Show',
    url: 'https://www.instagram.com/p/Dg5M0Olx9IY/',
    urlTexto: 'Ver publicación',
    estado: 'pasado',
  },
];
