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
| `cifras.ts` | Las cifras que se muestran (años, reproducciones, salas): no se editan, se derivan de los otros archivos |
| `formatos.ts` | Los 5 formatos de show (texto, duración, evidencia) |
| `agenda.ts` | Fechas (próximas y pasadas) con enlace a entradas |
| `videos.ts` | Videos de YouTube (IDs, fotograma a mostrar y si es vertical) y publicaciones de Instagram destacadas |
| `contenido.ts` | Testimonios, clientes/salas, prensa, repertorio, preguntas frecuentes, línea de tiempo |

Los puntos marcados `TODO` deben confirmarse con el artista (ver `PLAN.md §12`).

## Formulario de contacto

Por defecto el formulario arma el mensaje y lo abre en WhatsApp (sin backend). Para recibir también copia por email, cargar un endpoint (Formspree, Cloudflare Worker, etc.) en `SITE.formEndpoint` dentro de `src/data/site.ts`.

## Despliegue (Cloudflare Pages recomendado)

1. Conectar el repositorio en Cloudflare Pages.
2. Directorio raíz: `site` · Comando de build: `npm run build` · Directorio de salida: `dist`.
3. Apuntar el dominio (`luisrubendaniele.com`) y agregar la redirección desde `dobletributoaluismiguel.com`.
4. Actualizar `site` en `astro.config.mjs` si el dominio final es otro.

`public/_headers` deja en caché por un año los archivos de `/_astro` (llevan hash) y marca como `noindex` la dirección de prueba `*.pages.dev`.

Redirecciones 301 a configurar en el proveedor (un archivo `_redirects` no puede redirigir entre dominios): `www.luisrubendaniele.com` y `dobletributoaluismiguel.com` hacia `https://luisrubendaniele.com`.

En Netlify funciona con los mismos parámetros. En Vercel hay que agregar `vercel.json` con `{ "cleanUrls": true, "trailingSlash": false }` para que `/agenda` sirva `agenda.html` (no probado).

**Reconstrucción diaria.** La agenda decide qué fecha es "próxima" al compilar. Programar una compilación diaria en el hosting (un *deploy hook* llamado por un cron) para que las fechas pasadas salgan solas de la agenda, del calendario `.ics` y de los datos para buscadores.

## Movimiento

Todo el movimiento es mejora progresiva: sin JavaScript, con `prefers-reduced-motion` o si el script falla, la página se ve completa y quieta.

- `src/scripts/motion.ts` (GSAP + ScrollTrigger + SplitText, y Lenis solo en escritorio) se carga una vez desde `layouts/Base.astro`. Las páginas no escriben JS: piden movimiento con clases y atributos (`.reveal`, `data-reveal`, `data-stagger`, `.section-head` / `data-head`, `data-split`, `data-scrub-text`, `data-count`, `data-parallax`, `data-magnetic`, `data-spotlight`, `data-pin-grow`, `data-pin-x`, `data-draw`). Cada uno está documentado con un ejemplo en el propio archivo.
- `src/pages/_motion-demo.astro` es un banco de pruebas con todos los atributos (no se publica).
- La apertura "se enciende la sala" (solo portada, primera página de la sesión) y las transiciones entre páginas (View Transitions nativas) son CSS: ver las secciones 10 y 11 de `src/styles/global.css`.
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

## Páginas internas

Hablan el mismo idioma que la portada y reutilizan sus piezas. Cada página abre con `PageHero` (titular por palabras, palabra gigante en filete y, si se quiere, un fotograma en la ranura `media`).

| Página | Qué la distingue | Piezas |
|---|---|---|
| `/el-show` | Programa en tres momentos, entrada sorpresa que se enciende con el scroll, repertorio horizontal | `VideoClip`, `home/Setlist`, `LineIcon` |
| `/formatos` | Índice en renglones grandes y "cómo funciona" | `FormatoCard`, `home/HowItWorks` |
| `/formatos/[slug]` | Ficha que muerde el hero, descripción con scroll, cotización | `FormatoCard`, `VideoClip`, `ContactForm` |
| `/agenda` | Cada fecha vigente es un ticket con cuenta regresiva y `.ics`; las pasadas, talones con sello de agotado | `home/TicketStrip mode="all"` |
| `/videos` | Destacado a lo ancho y mural que mezcla apaisados y verticales | `VideoClip` |
| `/prensa-y-opiniones` | Notas en renglones, opiniones gigantes y listado de salas con conteo | `VideoClip`, `home/Voices` |
| `/biografia` | Frase a toda pantalla y línea de tiempo que se dibuja con el scroll (`data-draw`) | `Still`, `VideoClip` |
| `/para-productores` | Kit de prensa: índice, cifras, biografía con botón de copiar, ficha de datos | `VideoClip`, `LineIcon`, `Disclaimer` |
| `/preguntas-frecuentes` | Respuestas numeradas y atajo a WhatsApp | |
| `/contacto`, `/en/contact` | Formulario en tres tramos, canales directos y los tres pasos | `ContactBlock`, `ContactForm`, `Steps` |
| `/aviso-legal`, `/privacidad` | Texto numerado y sobrio | `LegalNav` |

Componentes compartidos (`src/components/`): `VideoClip` (fotograma de un video que abre el lightbox; el lightbox vive en `layouts/Base.astro`), `Still` (fotograma suelto en blanco y negro), `LineIcon` (íconos de línea), `Steps` (los tres pasos), `FormatoCard` (renglón de formato), `ContactBlock`, `LegalNav`. Utilidades de `global.css`: `.split` (dos columnas), `.facts` (datos con filete), `.spec` (ficha etiqueta / dato), `.rows` (enlaces en renglones), `.legal`.

## Analítica

Los botones de conversión llevan `data-track` (`whatsapp_click`, `form_submit`, `ticket_click`, `ics_download`, `video_open`) y `data-place` con el lugar de la página (por ejemplo `home-cena-show`, `home-pasos`, `home-ticket`, `formato`, `epk`, `faq`, `agenda`, `videos-destacado`). Al instalar Plausible o GA4 en `src/layouts/Base.astro`, los eventos se envían automáticamente.
