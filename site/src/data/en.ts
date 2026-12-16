// Versión en inglés del contenido que usa la portada /en.
// Son traducciones fieles de los datos en español (formatos.ts, contenido.ts, agenda.ts): acá no se agregan
// datos nuevos. Si cambia el original, actualizar la traducción correspondiente.
import type { Formato } from './formatos';

type FormatoEn = Pick<Formato, 'nombre' | 'corto' | 'ideal' | 'incluye'> & { evidencia: string[] };

export const FORMATOS_EN: Record<string, FormatoEn> = {
  'cena-show': {
    nombre: 'Dinner Show',
    corto: 'The full experience: dinner, a live show and, depending on the venue, a party to close the night.',
    ideal: ['Casinos and show venues', 'Restaurants and banquet halls', 'Retro parties and themed nights'],
    incluye: ['Full show, with the repertoire arranged by era', 'Audience interaction and photos at the end', 'Technical coordination with the venue'],
    evidencia: ['Sold out at Trilenium Casino (Tigre), 2026', 'Dinner show at Arena Golf Tortugas, 2026'],
  },
  'eventos-corporativos': {
    nombre: 'Corporate Events',
    corto: 'A show that turns a company party into a shared memory.',
    ideal: ['End-of-year parties', 'International Women’s Day and staff celebrations', 'Conventions, galas and company anniversaries'],
    incluye: ['Show adapted to the event schedule', 'Optional surprise entrance', 'Clear technical requirements for the producer'],
    evidencia: ['Women’s Day for Mayorista Oscar David (Mendoza), 2026', '"Our classic": 10th anniversary gala of the Encuentro de Abogados Independientes'],
  },
  'eventos-privados': {
    nombre: 'Private Events',
    corto: 'Weddings, quinceañeras, birthdays and anniversaries with the romance of Luis Miguel.',
    ideal: ['Weddings', 'Quinceañeras', 'Birthdays and anniversaries'],
    incluye: ['Surprise or announced show', 'Songs on request for the special moment', 'Photos with the guests'],
    evidencia: ['Quinceañera, 2025', 'A club’s 50th anniversary, sold out'],
  },
  'casinos-y-teatros': {
    nombre: 'Casinos & Theatres',
    corto: 'A proven box-office draw in casinos, with press material ready for venue bookers.',
    ideal: ['Casinos', 'Theatres and cultural centres', 'Promoters'],
    incluye: ['Press kit and artwork', 'Full repertoire by era', 'Technical rider with the proposal'],
    evidencia: ['Trilenium Casino, Tigre (TL Producciones)', 'Golden Jack Slots, Quilmes'],
  },
  'show-con-mariachi': {
    nombre: 'Show with Mariachi',
    corto: '"Sol de México": a live mariachi and the Luis Miguel tribute in one show.',
    ideal: ['Themed corporate events', 'Mexican parties', 'Family celebrations'],
    incluye: ['Live mariachi', 'Luis Miguel tribute show', 'Production coordinated under a single contract'],
    evidencia: ['"Sol de México" format with Experiencia Guadalupe'],
  },
};

// Mismo orden que TESTIMONIOS (contenido.ts). Los originales están en español; esta es la traducción.
export const TESTIMONIOS_EN = [
  { cita: 'Without a doubt the best Luis Miguel tribute.', autor: 'Audience comment', contexto: 'Instagram, September 2025' },
  { cita: 'A true gentleman on stage.', autor: 'Audience comment', contexto: 'Instagram, September 2026' },
  { cita: 'I was really struck by how much you look like my idol.', autor: 'Audience comment', contexto: 'Instagram, March 2026' },
  { cita: 'Our classic.', autor: 'Encuentro de Abogados Independientes', contexto: '10th anniversary gala, 2025' },
  { cita: 'Sold out.', autor: 'Dinner show at Trilenium Casino', contexto: 'Tigre, 2026' },
];

// Mismo orden que REPERTORIO. Los títulos de las canciones no se traducen.
export const EPOCAS_EN = ['The pop classics', 'Romances and boleros', 'Mexico at heart'];

// Traducción de preguntas de FAQ (contenido.ts), por la pregunta original.
export const FAQ_EN: Record<string, { q: string; a: string }> = {
  '¿Cuánto dura el show?': {
    q: 'How long is the show?',
    a: 'It depends on the format: between 30 and 60 minutes for private and corporate events, and up to 90 minutes for dinner shows and venues. It is tailored to your event’s schedule.',
  },
  '¿De qué depende el precio?': {
    q: 'What does the price depend on?',
    a: 'On the format, the length, the number of guests, the location and the technical equipment available at the venue. Send the details on WhatsApp or through the form and we will reply with a tailored quote.',
  },
  '¿Hacen shows fuera de Buenos Aires?': {
    q: 'Do you perform outside Buenos Aires?',
    a: 'Yes. Luis Rubén performs across the country (Mendoza is his home province) and considers dates abroad. Travel costs are quoted separately.',
  },
  '¿Qué se necesita de sonido e iluminación?': {
    q: 'What sound and lighting are needed?',
    a: 'A sound system suited to the room, a wireless microphone and a stage monitor. For dinner shows and venues the technical rider is sent with the proposal. If the venue has no equipment, it can be arranged.',
  },
  '¿Se puede hacer una entrada sorpresa?': {
    q: 'Can he make a surprise entrance?',
    a: 'It is one of the most requested moments: Luis Rubén appears among the guests singing and the mood of the party changes in seconds. We coordinate it with the organiser so nobody finds out beforehand.',
  },
};

// Tipos de show de la agenda (agenda.ts → formato).
export const FORMATO_AGENDA_EN: Record<string, string> = { 'Cena Show': 'Dinner show', 'Gala solidaria': 'Charity gala' };
