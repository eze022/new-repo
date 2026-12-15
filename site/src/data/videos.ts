export interface Video {
  id: string;
  titulo: string;
  nota: string;
  fuente: string;
  destacado?: boolean;
  uploadDate?: string; // solo cuando se verificó la fecha de publicación
  frame?: YtFrame; // fotograma de YouTube más limpio (sin placas de TV ni gráfica encima)
  vertical?: boolean; // filmado en vertical: la miniatura trae el video en una franja central
}

// IDs verificados vía oEmbed de YouTube el 15/12/2026.
export const VIDEOS: Video[] = [
  { id: 'M1qSkwZNcvs', titulo: 'Tributo a Luis Miguel en Trilenium Casino', nota: 'Show en vivo en Tigre.', fuente: 'TL Producciones', destacado: true, uploadDate: '2019-02-15', frame: 'hq1' },
  { id: 'ZRGOf8AvYNk', titulo: 'Luis Rubén en "Versus" (Telefe)', nota: 'Segmento televisivo con más de 180.000 reproducciones.', fuente: 'Telefe', uploadDate: '2014-04-24', frame: 'hq3' },
  { id: 'gFSRsleQZos', titulo: '"Como Imaginar" en vivo', nota: 'Una de las interpretaciones más vistas en YouTube.', fuente: 'YouTube', uploadDate: '2014-05-26', frame: 'hq1' },
  { id: 'uFEc1xfTDVY', titulo: 'En La Taba con La Banda del Rojo', nota: 'Con La Banda del Rojo.', fuente: 'Fans Club Simplemente LM Córdoba', frame: 'hq2', vertical: true },
  { id: 'k1U7Q-wozCg', titulo: 'Tributo a Luis Miguel por Luis Rubén', nota: 'Registro de una productora de eventos.', fuente: 'Florencia Copoletti Productora', frame: 'hq3', vertical: true },
  { id: 'exrNzkIvEc8', titulo: 'Golden Jack Slots, Quilmes (2019)', nota: 'Show en sala.', fuente: 'Golden Jack Slots', frame: 'hq1' },
  { id: '9NGrBA81yII', titulo: 'Entrevista en Pará Todo TV (Mendoza, 2023)', nota: 'El "Luis Miguel mendocino" de visita en su provincia.', fuente: 'Pará Todo TV', frame: 'hq3' },
  { id: 'l6rwdbWg01Y', titulo: 'Archivo: San Telmo, 2009', nota: 'Más de quince años atrás, el mismo personaje.', fuente: 'Archivo', frame: 'hq2' },
];

// Miniaturas públicas de YouTube de los videos de esta lista (únicas imágenes permitidas hasta tener fotos propias).
// `hqdefault` es la miniatura del video; `hq1`, `hq2` y `hq3` son los fotogramas que genera YouTube.
// Todas miden 480×360; los videos apaisados traen franjas negras arriba y abajo (se recortan con CSS).
export type YtFrame = 'hqdefault' | 'hq1' | 'hq2' | 'hq3' | 'mqdefault';
export const ytThumb = (id: string, frame: YtFrame = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${frame}.jpg`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
// Epígrafe largo de un video: la nota y, si no la repite, la fuente.
export const videoDetalle = (v: Video) => { const nota = v.nota.replace(/\.$/, ''); return nota.includes(v.fuente) ? nota : `${nota} · ${v.fuente}`; };
export const videoById = (id: string) => {
  const v = VIDEOS.find((x) => x.id === id);
  if (!v) throw new Error(`Video ${id} no está en data/videos.ts`);
  return v;
};

// Publicaciones propias de Instagram destacadas (enlazan a la publicación; sin embed para evitar cookies de Meta y cajas blancas).
export interface IgPost { url: string; titulo: string; detalle: string; tipo: 'Reel' | 'Foto' }
export const INSTAGRAM_POSTS: IgPost[] = [
  { url: 'https://www.instagram.com/p/DVcARBmkWWa/', titulo: 'Show en vivo en Mendoza', detalle: 'Marzo 2026 · 7.100 reproducciones', tipo: 'Reel' },
  { url: 'https://www.instagram.com/p/DOy3JyrESz2/', titulo: '"Sin dudas el mejor tributo"', detalle: 'Septiembre 2025 · 4.900 reproducciones', tipo: 'Reel' },
  { url: 'https://www.instagram.com/p/DdiYO88Ri-4/', titulo: 'Fragmento de concierto, 3 minutos', detalle: 'Septiembre 2026 · "Un señor en el escenario"', tipo: 'Reel' },
  { url: 'https://www.instagram.com/p/De5Rk4zxLM4/', titulo: 'Clip de show, 59 segundos', detalle: 'Octubre 2026 · 3.200 reproducciones', tipo: 'Reel' },
  { url: 'https://www.instagram.com/p/DdRVjZkRkay/', titulo: 'En vivo, 3 minutos y medio', detalle: 'Septiembre 2026', tipo: 'Reel' },
  { url: 'https://www.instagram.com/p/Df-_V-FAZAx/', titulo: 'Centro Naval', detalle: 'Noviembre 2026 · 758 me gusta', tipo: 'Foto' },
];
