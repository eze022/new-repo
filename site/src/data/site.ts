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
  responseSla: 'Respondemos en menos de 24 horas',
};

export const DISCLAIMER = {
  es: 'Luis Rubén Daniele es un artista tributo independiente. Este espectáculo es un homenaje y no está afiliado, patrocinado ni avalado por Luis Miguel ni por su equipo. El nombre "Luis Miguel" se utiliza únicamente para identificar al artista homenajeado.',
  en: 'Luis Rubén Daniele is an independent tribute artist. This show is a homage and is not affiliated with, sponsored or endorsed by Luis Miguel or his team. The name "Luis Miguel" is used solely to identify the artist being honoured.',
};

export function waLink(text: string, source = 'web') {
  const msg = `${text}`.trim();
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}&utm_source=${source}`;
}

export const WA_DEFAULT_ES =
  'Hola Luis Rubén, quiero consultar disponibilidad para el show. Tipo de evento: ___ · Fecha: ___ · Ciudad: ___ · Invitados aprox.: ___';
export const WA_DEFAULT_EN =
  'Hi Luis Rubén, I would like to check availability for your show. Event type: ___ · Date: ___ · City: ___ · Guests approx.: ___';
