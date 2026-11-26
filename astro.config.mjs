// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://konstruktormarzenkm.pl',
  trailingSlash: 'always', // zgodność z adresami z WordPressa
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
  image: { responsiveStyles: true },
});
