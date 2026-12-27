// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { GUIDES } from './src/i18n/guides.ts';

const SITE = 'https://splitlab.hellocelia.fr';

// <lastmod> for the guides only, from the `updated` date in their text: the other pages carry no date we could vouch for
/** @type {Map<string, string>} */
const updated = new Map();
for (const g of GUIDES)
  for (const [lang, slug] of Object.entries(g.slug)) {
    const date = readFileSync(new URL(`./src/guides/${lang}/${g.id}.md`, import.meta.url), 'utf8').match(/^updated: (\S+)/m)?.[1];
    if (date) updated.set(`${SITE}/${lang}/guides/${slug}/`, date);
  }

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // the bare domain only sends to a language: keep it out of the sitemap
  integrations: [
    sitemap({
      filter: (page) => page !== `${SITE}/`,
      serialize: (item) => ({ ...item, lastmod: updated.get(item.url) }),
    }),
  ],
});
