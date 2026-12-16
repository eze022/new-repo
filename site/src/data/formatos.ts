export interface Formato {
  slug: string;
  nombre: string;
  corto: string;
  descripcion: string;
  duracion: string;
  duracionCorta: string;
  ideal: string[];
  incluye: string[];
  evidencia: { texto: string; url: string }[];
  seoTitle: string;
  seoDescription: string;
}

// Ícono de línea (components/LineIcon.astro) de cada ítem de "incluye", en el mismo orden.
export const FORMATO_ICONOS: Record<string, string[]> = {
  'cena-show': ['mic', 'camera', 'sliders'],
  'eventos-corporativos': ['clock', 'spark', 'clipboard'],
  'eventos-privados': ['gift', 'note', 'camera'],
  'casinos-y-teatros': ['image', 'note', 'clipboard'],
  'show-con-mariachi': ['note', 'mic', 'file'],
};

// Duraciones y line-up: TODO confirmar con el artista. Los valores son orientativos
// a partir de registros públicos de shows de 40 a 60 minutos.
export const FORMATOS: Formato[] = [
  {
    slug: 'cena-show',
    nombre: 'Cena Show',
    corto: 'La experiencia completa: cena, show en vivo y, según la sala, fiesta al cierre.',
    descripcion:
      'El formato con el que Luis Rubén agotó localidades en Trilenium Casino. Un recorrido por los grandes éxitos de Luis Miguel, con la cercanía de un escenario a metros de la mesa y un cierre que levanta al salón.',
    duracion: '60 a 75 minutos (orientativo)',
    duracionCorta: '60–75 min',
    ideal: ['Casinos y salas de espectáculos', 'Restaurantes y salones con cena', 'Fiestas retro y noches temáticas'],
    incluye: ['Show completo con repertorio por épocas', 'Interacción con el público y fotos al cierre', 'Coordinación técnica con la sala'],
    evidencia: [
      { texto: 'Localidades agotadas en Trilenium Casino (Tigre), 2026', url: 'https://www.instagram.com/reel/Derl5AioF1w/' },
      { texto: 'Cena show en Arena Golf Tortugas, 2026', url: 'https://www.instagram.com/p/DVAUL2Qkb5y/' },
    ],
    seoTitle: 'Cena Show Tributo a Luis Miguel en Buenos Aires | Luis Rubén Daniele',
    seoDescription:
      'Cena show con el doble tributo a Luis Miguel. Formato probado en casinos y salones de Buenos Aires, con localidades agotadas. Consultá disponibilidad.',
  },
  {
    slug: 'eventos-corporativos',
    nombre: 'Eventos Corporativos',
    corto: 'Un show que convierte una fiesta de empresa en un recuerdo compartido.',
    descripcion:
      'Fiestas de fin de año, Día de la Mujer, convenciones y galas de aniversario. Un tributo a Luis Miguel elegante, puntual y adaptable a la agenda del evento, con la posibilidad de una entrada sorpresa entre los invitados.',
    duracion: '45 a 60 minutos (orientativo)',
    duracionCorta: '45–60 min',
    ideal: ['Fiestas de fin de año', 'Día de la Mujer y celebraciones internas', 'Convenciones, galas y aniversarios de empresa'],
    incluye: ['Show adaptado al cronograma del evento', 'Entrada sorpresa opcional', 'Requerimientos técnicos claros para el productor'],
    evidencia: [
      { texto: 'Día de la Mujer para Mayorista Oscar David (Mendoza), 2026', url: 'https://instagram.com/p/DVqw2djEWyb' },
      { texto: '"Nuestro clásico": gala 10 años del Encuentro de Abogados Independientes', url: 'https://instagram.com/p/DM5znKlvQXf' },
    ],
    seoTitle: 'Tributo a Luis Miguel para Eventos Corporativos | Luis Rubén Daniele',
    seoDescription:
      'Doble tributo a Luis Miguel para fiestas de fin de año, Día de la Mujer y galas corporativas en Buenos Aires y toda Argentina. Consultá disponibilidad por WhatsApp.',
  },
  {
    slug: 'eventos-privados',
    nombre: 'Eventos Privados',
    corto: 'Casamientos, 15 años, cumpleaños y aniversarios con el romanticismo de Luis Miguel.',
    descripcion:
      'El regalo sorpresa que nadie olvida. Luis Rubén, doble de Luis Miguel, entra en la fiesta cantando los temas que marcaron a toda una generación, invita a bailar a la homenajeada o a los novios y deja la pista encendida.',
    duracion: '30 a 60 minutos (orientativo)',
    duracionCorta: '30–60 min',
    ideal: ['Casamientos', 'Fiestas de 15', 'Cumpleaños y aniversarios'],
    incluye: ['Show sorpresa o anunciado', 'Temas a pedido para el momento especial', 'Fotos con los invitados'],
    evidencia: [
      { texto: 'Fiesta de 15, 2025', url: 'https://instagram.com/p/DKLUAiIt5sn' },
      { texto: 'Aniversario 50 años de un club, con localidades agotadas', url: 'https://www.instagram.com/p/DHwlVpbSPI9/' },
    ],
    seoTitle: 'Tributo a Luis Miguel para Casamientos y 15 Años | Luis Rubén Daniele',
    seoDescription:
      'Show sorpresa tributo a Luis Miguel para casamientos, fiestas de 15 y cumpleaños. Más de 25 años de trayectoria. Consultá fecha por WhatsApp.',
  },
  {
    slug: 'casinos-y-teatros',
    nombre: 'Casinos y Teatros',
    corto: 'Taquilla probada en casinos; material listo para programadores de salas.',
    descripcion:
      'Un tributo a Luis Miguel con taquilla probada y recorrido en salas de Buenos Aires. Material promocional, repertorio y requerimientos listos para programar una fecha.',
    duracion: '60 a 90 minutos (orientativo)',
    duracionCorta: '60–90 min',
    ideal: ['Casinos', 'Teatros y centros culturales', 'Productoras de espectáculos'],
    incluye: ['Material de prensa y gráfica', 'Repertorio completo por épocas', 'Rider técnico con la propuesta'],
    evidencia: [
      { texto: 'Trilenium Casino, Tigre (TL Producciones)', url: 'https://www.youtube.com/watch?v=M1qSkwZNcvs' },
      { texto: 'Golden Jack Slots, Quilmes', url: 'https://www.youtube.com/watch?v=exrNzkIvEc8' },
    ],
    seoTitle: 'Tributo a Luis Miguel para Casinos y Teatros | Luis Rubén Daniele',
    seoDescription:
      'Espectáculo tributo a Luis Miguel con taquilla probada en casinos de Buenos Aires. Material promocional y rider disponibles para programadores.',
  },
  {
    slug: 'show-con-mariachi',
    nombre: 'Show con Mariachi',
    corto: '"Sol de México": mariachi en vivo y el doble de Luis Miguel en un mismo espectáculo.',
    descripcion:
      'Formato producido por Experiencia Guadalupe: el mariachi abre la velada y Luis Rubén se suma con los clásicos mexicanos y los boleros de Luis Miguel en un mismo espectáculo.',
    duracion: 'Aprox. 70 minutos (según el socio productor)',
    duracionCorta: '≈70 min',
    ideal: ['Eventos corporativos temáticos', 'Fiestas mexicanas', 'Celebraciones familiares'],
    incluye: ['Mariachi en vivo', 'Show tributo a Luis Miguel', 'Producción coordinada en un solo contrato'],
    evidencia: [
      { texto: 'Formato "Sol de México" con Experiencia Guadalupe', url: 'https://experienciaguadalupe.com.ar/corporativos.html' },
    ],
    seoTitle: 'Show con Mariachi y Tributo a Luis Miguel | Luis Rubén Daniele',
    seoDescription:
      'Mariachi en vivo y tributo a Luis Miguel en un solo show para eventos en Buenos Aires. Producción coordinada con Experiencia Guadalupe.',
  },
];
