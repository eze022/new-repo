# Sitio web · Luis Rubén Daniele – Doble Tributo a Luis Miguel

Sitio estático construido con [Astro](https://astro.build) según `../PLAN.md`. Versión 1: material público (videos de YouTube, enlaces a Instagram) y sin fotografía propia.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor local en http://localhost:4321
npm run build      # genera el sitio en dist/
npm run preview    # sirve dist/ para probar
```

## Dónde se edita el contenido

Todo el contenido vive en `src/data/` (archivos TypeScript simples, sin tocar HTML):

| Archivo | Qué contiene |
|---|---|
| `site.ts` | Nombre, teléfono/WhatsApp, redes, dominio, disclaimer legal, endpoint de formulario |
| `formatos.ts` | Los 5 formatos de show (texto, duración, evidencia) |
| `agenda.ts` | Fechas (próximas y pasadas) con enlace a entradas |
| `videos.ts` | Videos de YouTube (IDs) y publicaciones de Instagram destacadas |
| `contenido.ts` | Testimonios, clientes/salas, prensa, repertorio, preguntas frecuentes, línea de tiempo |

Los puntos marcados `TODO` deben confirmarse con el artista (ver `PLAN.md §12`).

## Formulario de contacto

Por defecto el formulario arma el mensaje y lo abre en WhatsApp (sin backend). Para recibir también copia por email, cargar un endpoint (Formspree, Cloudflare Worker, etc.) en `SITE.formEndpoint` dentro de `src/data/site.ts`.

## Despliegue (Cloudflare Pages recomendado)

1. Conectar el repositorio en Cloudflare Pages.
2. Directorio raíz: `site` · Comando de build: `npm run build` · Directorio de salida: `dist`.
3. Apuntar el dominio (`luisrubendaniele.com`) y agregar la redirección desde `dobletributoaluismiguel.com`.
4. Actualizar `site` en `astro.config.mjs` si el dominio final es otro.

Funciona igual en Netlify o Vercel con los mismos parámetros.

## Movimiento

Todo el movimiento es mejora progresiva: sin JavaScript, con `prefers-reduced-motion` o si el script falla, la página se ve completa y quieta.

- `src/scripts/motion.ts` (GSAP + ScrollTrigger + SplitText, y Lenis solo en escritorio) se carga una vez desde `layouts/Base.astro`. Las páginas no escriben JS: piden movimiento con clases y atributos (`.reveal`, `data-reveal`, `data-stagger`, `.section-head` / `data-head`, `data-split`, `data-scrub-text`, `data-count`, `data-parallax`, `data-magnetic`, `data-spotlight`, `data-pin-grow`, `data-pin-x`). Cada uno está documentado con un ejemplo en el propio archivo.
- `src/pages/_motion-demo.astro` es un banco de pruebas con todos los atributos (no se publica).
- La apertura "se enciende la sala" (solo portada, primera página de la sesión) y las transiciones entre páginas (View Transitions nativas) son CSS: ver las secciones 11 y 12 de `src/styles/global.css`.
- Las cifras con `data-count` llevan el número final en el HTML: tiene que salir de `src/data/`, nunca inventarse.

## Portada

`src/pages/index.astro` (y su espejo `src/pages/en/index.astro`) solo ordena componentes de `src/components/home/`:

| Componente | Qué es | De dónde saca los datos |
|---|---|---|
| `TicketStrip` | Tarjeta-ticket "Próxima fecha" con cuenta regresiva | `agenda.ts`. El navegador elige la primera fecha vigente con el día de hoy en Argentina; si no queda ninguna muestra "Agenda abierta" |
| `Venues` | Marquesina de salas y clientes, con botón de pausa | `contenido.ts` → `CLIENTES` |
| `Figures` | Cifras gigantes con conteo y fotogramas a la deriva | `site.ts` (`yearsClaim`), nota del video de Telefe en `videos.ts`, cantidad de `CLIENTES` |
| `Manifesto` | "El show": párrafo que se enciende con el scroll | Texto del componente |
| `Offers` | Tres ofertas con su botón de WhatsApp y dos variantes | `formatos.ts` |
| `FeaturedVideo` | Video que crece a pantalla completa y tira de registros | `videos.ts`, `site.ts` → `HERO` |
| `Setlist` | Repertorio horizontal por épocas | `contenido.ts` → `REPERTORIO` |
| `Voices` | Una opinión gigante por vez, con anterior / siguiente | `contenido.ts` → `TESTIMONIOS` |
| `HowItWorks` | Tres pasos y "Respuestas directas" | `contenido.ts` → `FAQ` (preguntas elegidas en el componente) |
| `Story` | Adelanto de la biografía | `site.ts`, `videos.ts` |

La versión en inglés usa las traducciones de `src/data/en.ts`: al cambiar un formato, una opinión o una pregunta en español hay que actualizar ahí su traducción. Las únicas imágenes son miniaturas públicas de YouTube de los videos listados en `videos.ts` (`ytThumb`).

## Analítica

Los botones de conversión llevan `data-track` (`whatsapp_click`, `form_submit`, `ticket_click`, `ics_download`, `video_open`) y `data-place` con el lugar de la página (por ejemplo `home-cena-show`, `home-pasos`, `home-ticket`). Al instalar Plausible o GA4 en `src/layouts/Base.astro`, los eventos se envían automáticamente.
