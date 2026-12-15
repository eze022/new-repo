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

## Analítica

Los botones de conversión llevan `data-track` (`whatsapp_click`, `form_submit`, `ticket_click`, `ics_download`). Al instalar Plausible o GA4 en `src/layouts/Base.astro`, los eventos se envían automáticamente.
