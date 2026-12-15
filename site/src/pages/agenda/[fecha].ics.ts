import type { APIRoute } from 'astro';
import { AGENDA, proximas } from '../../data/agenda';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return proximas().map((f) => ({ params: { fecha: f.fecha }, props: { f } }));
}

// Fechas en UTC (Argentina = UTC-3, sin horario de verano) para no requerir VTIMEZONE.
function utc(fecha: string, hora: string, plusHours = 0) {
  const d = new Date(`${fecha}T${hora}:00-03:00`);
  d.setUTCHours(d.getUTCHours() + plusHours);
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export const GET: APIRoute = ({ props }) => {
  const f = props.f as (typeof AGENDA)[number];
  const hora = f.hora ?? '21:00';
  const esc = (s: string) => s.replace(/([,;])/g, '\\$1');
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${SITE.name}//Agenda//ES`, 'BEGIN:VEVENT',
    `UID:${f.fecha}-${f.lugar.toLowerCase().replace(/\W+/g, '-')}@luisrubendaniele.com`,
    `DTSTAMP:${utc(f.fecha, '12:00')}`, `DTSTART:${utc(f.fecha, hora)}`, `DTEND:${utc(f.fecha, hora, 2)}`,
    `SUMMARY:${esc(f.titulo)} · Luis Rubén Daniele`,
    `LOCATION:${esc(`${f.lugar}, ${f.ciudad}`)}`,
    `DESCRIPTION:${esc(`${f.formato}. Más info: ${f.url}`)}`, `URL:${f.url}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
