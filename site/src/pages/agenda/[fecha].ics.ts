import type { APIRoute } from 'astro';
import { AGENDA } from '../../data/agenda';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return AGENDA.map((f) => ({ params: { fecha: f.fecha }, props: { f } }));
}

export const GET: APIRoute = ({ props }) => {
  const f = props.f as (typeof AGENDA)[number];
  const d = f.fecha.replace(/-/g, '');
  const esc = (s: string) => s.replace(/([,;])/g, '\\$1');
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${SITE.name}//Agenda//ES`, 'BEGIN:VEVENT',
    `UID:${f.fecha}-${f.lugar.toLowerCase().replace(/\W+/g, '-')}@luisrubendaniele.com`,
    `DTSTAMP:${d}T120000Z`, `DTSTART;TZID=America/Argentina/Buenos_Aires:${d}T210000`,
    `SUMMARY:${esc(f.titulo)} · Tributo a Luis Miguel`,
    `LOCATION:${esc(`${f.lugar}, ${f.ciudad}`)}`,
    `DESCRIPTION:${esc(`${f.formato}. Más info: ${f.url}`)}`, `URL:${f.url}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
