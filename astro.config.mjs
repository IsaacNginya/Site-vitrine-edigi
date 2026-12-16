import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://edigilearning.pages.dev',
  output: 'static',
  // CSS intégré dans chaque page : aucune feuille externe bloquante (décision de Marc, V08)
  build: { inlineStylesheets: 'always' },
  // "/" renvoie vers "/fr/" (page HTML statique avec meta refresh, compatible Cloudflare Pages)
  redirects: {
    '/': '/fr/',
  },
});
