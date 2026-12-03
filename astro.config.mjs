import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { services } from './src/data/services.ts';
import { works } from './src/data/works.ts';

const SITE = 'https://zenith-studio.it';

// IT/EN page pairs, so every sitemap entry lists its language alternates.
const pairs = [
  { it: '/', en: '/en/' },
  ...services.map((s) => ({ it: `/servizi/${s.content.it.slug}/`, en: `/en/services/${s.content.en.slug}/` })),
  ...works.map((w) => ({ it: `/lavori/${w.slug}/`, en: `/en/work/${w.slug}/` })),
];
const alternates = new Map();
for (const p of pairs) {
  const links = [
    { lang: 'it', url: SITE + p.it },
    { lang: 'en', url: SITE + p.en },
    { lang: 'x-default', url: SITE + p.it },
  ];
  alternates.set(SITE + p.it, links);
  alternates.set(SITE + p.en, links);
}

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        return { ...item, links: alternates.get(item.url) ?? item.links };
      },
    }),
  ],
  i18n: {
    locales: ['it', 'en'],
    defaultLocale: 'it',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
