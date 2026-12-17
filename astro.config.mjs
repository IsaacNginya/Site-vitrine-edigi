import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://edigilearning.pages.dev',
  output: 'static',
  // CSS intégré dans chaque page : aucune feuille externe bloquante (décision de Marc, V08)
  // format 'preserve' : index.astro donne fr/index.html, test-gratuit.astro donne fr/test-gratuit.html.
  // Cloudflare Pages sert alors /fr/test-gratuit sans barre finale et /fr/ avec, comme les liens du site.
  build: { inlineStylesheets: 'always', format: 'preserve' },
  // La redirection de "/" vers "/fr/" est dans public/_redirects (V02) : elle conserve les paramètres UTM.
});
