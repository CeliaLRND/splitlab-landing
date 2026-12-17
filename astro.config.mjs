// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://splitlab.hellocelia.fr';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // the bare domain only redirects to a language, and is noindex: keep it out of the sitemap
  integrations: [sitemap({ filter: (page) => page !== `${SITE}/` })],
});
