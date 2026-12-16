import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://edigilearning.pages.dev',
  output: 'static',
  // "/" renvoie vers "/fr/" (page HTML statique avec meta refresh, compatible Cloudflare Pages)
  redirects: {
    '/': '/fr/',
  },
});
