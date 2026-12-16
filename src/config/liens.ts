// Fichier unique des liens externes (source de vérité : CLAUDE.md).
const PLATEFORME = 'https://edigi-learning.lovable.app';

export const liens = {
  plateforme: PLATEFORME,
  catalogue: `${PLATEFORME}/courses`,
  connexion: `${PLATEFORME}/auth`,
  whatsapp: 'https://wa.me/237682830316',
} as const;

/** Fiche d'une formation sur la plateforme. */
export const ficheFormation = (slug: string): string => `${PLATEFORME}/courses/${slug}`;
