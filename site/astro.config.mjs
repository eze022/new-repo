import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luisrubendaniele.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Sin objetivos, Lightning CSS descarta prefijos y usa sintaxis que Safari < 16.4 no entiende.
  vite: { build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari15'] } },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({
    i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en' } },
    // El par de contacto tiene rutas distintas en cada idioma: se enlaza a mano. Fecha de la última compilación en todas.
    serialize(item) {
      const pair = ['https://luisrubendaniele.com/contacto', 'https://luisrubendaniele.com/en/contact'];
      if (pair.includes(item.url)) item.links = [{ lang: 'es-AR', url: pair[0] }, { lang: 'en', url: pair[1] }];
      item.lastmod = new Date().toISOString();
      return item;
    },
  })],
});
