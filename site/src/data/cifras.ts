// Cifras que se muestran en pantalla. Ninguna se escribe a mano: cada una se deriva de un dato que ya está
// en src/data. Si el texto de origen cambia de forma y el número no aparece, la cifra queda vacía y la
// página que la usa no dibuja esa línea.
import { SITE } from './site';
import { CLIENTES } from './contenido';
import { videoById } from './videos';

const telefe = videoById('ZRGOf8AvYNk');

export const CIFRAS = {
  /** "25", de SITE.yearsClaim ("Más de 25 años"). */
  anios: SITE.yearsClaim.match(/\d+/)?.[0] ?? '',
  /** "180.000", de la nota del video de Telefe ("más de 180.000 reproducciones"). */
  vistas: telefe.nota.match(/\d{1,3}(?:\.\d{3})+/)?.[0] ?? '',
  /** Salas y clientes documentados: se cuentan. */
  salas: CLIENTES.length,
  desde: SITE.careerStart,
  telefe,
};
