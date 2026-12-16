// Datos centrales del sitio. Todo lo marcado TODO debe confirmarse con el artista (ver PLAN.md §12).
export const SITE = {
  name: 'Luis Rubén Daniele',
  tagline: 'Doble Tributo a Luis Miguel',
  url: 'https://luisrubendaniele.com',
  locale: 'es_AR',
  city: 'Buenos Aires, Argentina',
  // Cifra conservadora: la nota de Para Ti (ago. 2023) habla de 28 años de carrera.
  yearsClaim: 'Más de 25 años',
  careerStart: 1994,
  phoneDisplay: '+54 9 11 4064-9087',
  whatsappNumber: '5491140649087',
  // TODO: reemplazar por casilla propia cuando se registre el dominio.
  email: '',
  instagram: 'https://www.instagram.com/dobletributoaluismiguel/',
  instagramHandle: '@dobletributoaluismiguel',
  facebook: 'https://www.facebook.com/p/Doble-Tributo-a-Luis-Miguel-por-Luis-Ruben-100041806755935/',
  youtube: 'https://www.youtube.com/@luisrubendaniele9442',
  // Endpoint de formulario (Formspree / Worker). Vacío = el formulario arma el mensaje y abre WhatsApp.
  formEndpoint: '',
  // TODO: SLA de respuesta a acordar con el artista (PLAN.md §12.18). Hasta entonces, redacción no comprometida.
  responseSla: 'Respondemos a la brevedad por WhatsApp',
  responseSlaEn: 'We reply as soon as possible on WhatsApp',
  phoneTel: '+5491140649087',
};

// Hero de la home. Hoy usa un fotograma del video público del show (fachada del embed de YouTube).
// Cuando el artista entregue un loop propio (6 a 10 s, sin audio, menos de 1,5 MB), cargar las rutas en
// `videoWebm` / `videoMp4` (archivos en /public) y el hero pasa a video automáticamente.
export const HERO = {
  youtubeId: 'M1qSkwZNcvs',
  poster: 'https://i.ytimg.com/vi/M1qSkwZNcvs/maxresdefault.jpg',
  posterWebp: 'https://i.ytimg.com/vi_webp/M1qSkwZNcvs/maxresdefault.webp',
  credit: 'Show en Trilenium Casino · TL Producciones',
  videoWebm: '',
  videoMp4: '',
};

export const CTA_NOTE = {
  es: ['Respuesta directa por WhatsApp', 'Cotización sin compromiso'],
  en: ['Direct reply on WhatsApp', 'No-obligation quote'],
};

export const DISCLAIMER = {
  es: 'Luis Rubén Daniele es un artista tributo independiente. Este espectáculo es un homenaje y no está afiliado, patrocinado ni avalado por Luis Miguel ni por su equipo. El nombre "Luis Miguel" se utiliza únicamente para identificar al artista homenajeado.',
  en: 'Luis Rubén Daniele is an independent tribute artist. This show is a homage and is not affiliated with, sponsored or endorsed by Luis Miguel or his team. The name "Luis Miguel" is used solely to identify the artist being honoured.',
};

export function waLink(text: string, source = 'web') {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text.trim())}&utm_source=${source}`;
}

// Mensajes completos, sin huecos para editar en el celular.
export const WA_DEFAULT_ES = 'Hola Luis Rubén, quiero consultar disponibilidad y precio del show para mi evento. ¿Qué datos necesitás para cotizar?';
export const WA_DEFAULT_EN = "Hi Luis Rubén, I'd like to check availability and pricing for your show at my event. What details do you need to send me a quote?";
