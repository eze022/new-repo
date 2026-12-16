export const TESTIMONIOS = [
  {
    cita: 'Sin dudas el mejor tributo a Luis Miguel.',
    autor: 'Comentario del público',
    contexto: 'Instagram, septiembre 2025',
    url: 'https://www.instagram.com/p/DOy3JyrESz2/',
  },
  {
    cita: 'Un señor en el escenario.',
    autor: 'Comentario del público',
    contexto: 'Instagram, septiembre 2026',
    url: 'https://www.instagram.com/p/DdiYO88Ri-4/',
  },
  {
    cita: 'Me impactó mucho tu parecido a mi ídolo.',
    autor: 'Comentario del público',
    contexto: 'Instagram, marzo 2026',
    url: 'https://www.instagram.com/p/DVcARBmkWWa/',
  },
  {
    cita: 'Nuestro clásico.',
    autor: 'Encuentro de Abogados Independientes',
    contexto: 'Gala por los 10 años, 2025',
    url: 'https://instagram.com/p/DM5znKlvQXf',
  },
  {
    cita: 'Localidades agotadas.',
    autor: 'Cena show en Trilenium Casino',
    contexto: 'Tigre, 2026',
    url: 'https://www.instagram.com/reel/Derl5AioF1w/',
  },
];

// Clientes y salas documentados públicamente. TODO: pedir autorización de uso de logos.
export const CLIENTES = [
  'Trilenium Casino',
  'Hard Rock Café Puerto Madero',
  'Centro Naval',
  'Arena Golf Tortugas',
  'Antigua Fábrica · Temperley',
  'Encuentro de Abogados Independientes',
  'Mayorista Oscar David',
  'Experiencia Guadalupe',
  'Troya Disco Retro · Junín',
  'Golden Jack Slots · Quilmes',
];

// `cita` es siempre una frase del propio artista o una descripción; `autor` es la firma de la nota.
export const PRENSA = [
  {
    medio: 'Revista Para Ti',
    titulo: '"Ser doble de Luis Miguel hoy: la gente se me acerca y me pide fotos"',
    fecha: 'Agosto 2023',
    autor: 'Nota de Fabiana Polinelli',
    url: 'https://www.parati.com.ar/news/ser-doble-de-luis-miguel-hoy-la-gente-se-me-acerca-y-me-pide-fotos/',
    cita: 'Luis Rubén: "Lo hago con un respeto y una admiración al artista".',
  },
  {
    medio: 'Telefe · Versus',
    titulo: 'Luis Rubén, el doble de Luis Miguel',
    fecha: '2014',
    autor: '',
    url: 'https://www.youtube.com/watch?v=ZRGOf8AvYNk',
    cita: 'Segmento televisivo con más de 180.000 reproducciones en YouTube.',
  },
  {
    medio: 'Pará Todo TV · Mendoza',
    titulo: 'El "Luis Miguel" mendocino nos visita',
    fecha: 'Agosto 2023',
    autor: '',
    url: 'https://www.youtube.com/watch?v=9NGrBA81yII',
    cita: 'Entrevista en su provincia natal.',
  },
  {
    medio: 'Ariel del Rio · Entrevista',
    titulo: 'Luis Miguel (el doble): Luis Rubén',
    fecha: '2021',
    autor: '',
    url: 'https://www.youtube.com/watch?v=f49D6wAr-JY',
    cita: 'Entrevista extensa sobre su trayectoria.',
  },
];

// Repertorio publicado por la productora Roberto Ramasso. TODO: validar setlist completo con el artista.
export const REPERTORIO: { epoca: string; temas: string[] }[] = [
  {
    epoca: 'Los clásicos pop',
    temas: ['La Incondicional', 'Ahora te puedes marchar', 'Fría como el viento', 'Culpable o no', 'Tengo todo excepto a ti', 'Entrégate', 'Hasta que me olvides', 'Y'],
  },
  {
    epoca: 'Romances y boleros',
    temas: ['No sé tú', 'El día que me quieras', 'Que seas feliz', 'Si nos dejan', 'La media vuelta'],
  },
  {
    epoca: 'México en la piel',
    temas: ['La Bikina'],
  },
];

export const FAQ = [
  {
    q: '¿Cuánto dura el show?',
    a: 'Depende del formato: entre 30 y 60 minutos para eventos privados y corporativos, y hasta 90 minutos en cena shows y salas. Se adapta al cronograma de tu evento.',
  },
  {
    q: '¿Es en vivo?',
    a: 'Sí, Luis Rubén canta en vivo. Según el evento y el espacio, el acompañamiento puede ser con músicos o con pistas. Consultanos qué conviene para tu fecha.', // TODO: confirmar formato habitual (banda / pistas) con el artista
  },
  {
    q: '¿De qué depende el precio?',
    a: 'Del formato, la duración, la cantidad de invitados, la ubicación y el equipamiento técnico disponible en el lugar. Enviá los datos por WhatsApp o desde el formulario y te respondemos con una cotización a medida.',
  },
  {
    q: '¿Hacen shows fuera de Buenos Aires?',
    a: 'Sí. Luis Rubén se presenta en todo el país (Mendoza es su provincia natal) y evalúa fechas en el exterior. Los costos de traslado se cotizan aparte.',
  },
  {
    q: '¿Qué se necesita de sonido e iluminación?',
    a: 'Un sistema de sonido acorde al espacio, un micrófono inalámbrico y un retorno. Para cena shows y salas se envía el rider técnico con la propuesta. Si el lugar no tiene equipamiento, se puede coordinar.',
  },
  {
    q: '¿Se puede hacer una entrada sorpresa?',
    a: 'Es uno de los momentos más pedidos: Luis Rubén aparece entre los invitados cantando y la fiesta cambia de clima en segundos. Lo coordinamos con el organizador para que nadie se entere antes.',
  },
  {
    q: '¿Quién paga los derechos de autor?',
    a: 'Los derechos de ejecución pública (SADAIC) no forman parte de la cotización del show: corresponden al organizador o a la sala, como con cualquier artista. En eventos privados, consultalo con el salón.',
  },
  {
    q: '¿Cómo reservo la fecha?',
    a: 'Escribinos por WhatsApp o desde el formulario con tipo de evento, fecha y ciudad. Confirmamos disponibilidad, enviamos la cotización y la fecha queda reservada con una seña.',
  },
];

export const TIMELINE = [
  { anio: '1994', texto: 'En un aeropuerto de Brasil, la prensa lo confunde con Luis Miguel. Tiene 17 años y vuelve a Mendoza decidido a estudiar al artista.' },
  { anio: 'Mediados de los 90', texto: 'Primeros shows en Mendoza, su provincia natal (La Carrodilla, Luján de Cuyo).' },
  { anio: 'Fines de los 90', texto: 'Se instala en Buenos Aires y empieza a vivir de los eventos con una productora propia.' }, // TODO: confirmar año y detalles con el artista
  { anio: '2009', texto: 'Los registros en video más antiguos que circulan en YouTube.' },
  { anio: '2014', texto: 'Telefe lo convoca para el segmento "Versus". El video supera las 180.000 reproducciones.' },
  { anio: '2019', texto: 'Shows en casinos del Gran Buenos Aires: Trilenium (Tigre) y Golden Jack (Quilmes).' },
  { anio: '2023', texto: 'Revista Para Ti le dedica una nota por sus 28 años de carrera. Pará Todo TV lo recibe en Mendoza.' },
  { anio: '2025', texto: 'Gala por los 10 años del Encuentro de Abogados Independientes: "Nuestro clásico".' },
  { anio: '2026', texto: 'Cena shows con localidades agotadas en Trilenium Casino y gala solidaria "Noche Alumbrar" en Hard Rock Café Puerto Madero.' },
];
