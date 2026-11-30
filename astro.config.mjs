// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: na czas podglądu strona działa pod https://<login>.github.io/<repo>/,
// więc workflow ustawia SITE_URL i BASE_PATH. Po podpięciu domeny wystarczą wartości domyślne.
export default defineConfig({
  site: process.env.SITE_URL || 'https://konstruktormarzenkm.pl',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always', // zgodność z adresami z WordPressa
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
  image: { responsiveStyles: true },
});
