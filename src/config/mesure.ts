// Mesure d'audience (V11) : identifiants lus au build, validés, et réglages du consentement.
// Aucun identifiant dans le dépôt : ils viennent de .env (local) ou des variables de Cloudflare Pages.
// Sans aucun identifiant, le site n'a ni bannière, ni script de suivi, ni stockage (décision de Marc, 17/12/2026).

// Version du consentement, durée et clés de stockage : src/config/consentement.ts

const FORMAT_GA4 = /^G-[A-Z0-9]{6,14}$/;
const FORMAT_PIXEL = /^[0-9]{10,20}$/;

function lire(nom: string, valeur: unknown, format: RegExp, attendu: string): string {
  if (valeur === undefined || valeur === null) return '';
  const texte = String(valeur).trim();
  if (texte === '') return '';
  if (!format.test(texte)) {
    // Le build échoue : mieux vaut un échec clair qu'un suivi silencieusement cassé en ligne.
    throw new Error(
      `[V11] ${nom} a une valeur incorrecte (« ${texte} »). Attendu : ${attendu}. ` +
        `Corrigez-la dans .env ou dans les variables de Cloudflare Pages, ou laissez-la vide pour désactiver cet outil.`,
    );
  }
  return texte;
}

/** Identifiant de mesure GA4 (G-XXXXXXXXXX) ou chaîne vide. */
export const GA4_ID = lire('PUBLIC_GA4_ID', import.meta.env.PUBLIC_GA4_ID, FORMAT_GA4, 'G- suivi de 6 à 14 lettres majuscules ou chiffres, par exemple G-ABC123DEF4');

/** Identifiant du Meta Pixel (suite de 10 à 20 chiffres) ou chaîne vide. */
export const PIXEL_ID = lire('PUBLIC_META_PIXEL_ID', import.meta.env.PUBLIC_META_PIXEL_ID, FORMAT_PIXEL, 'une suite de 10 à 20 chiffres, par exemple 123456789012345');

/** Vrai dès qu'au moins un identifiant est présent : c'est le seul réglage, il n'y a rien à cocher à la main. */
export const MESURE_ACTIVE = GA4_ID !== '' || PIXEL_ID !== '';

/** Outils actifs, sous forme stable (ex. « ga4,meta ») : mémorisée avec le choix du visiteur. */
export const OUTILS_ACTIFS = [GA4_ID && 'ga4', PIXEL_ID && 'meta'].filter(Boolean).join(',');
