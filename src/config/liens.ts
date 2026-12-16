// Fichier unique des liens externes (source de vérité : CLAUDE.md).
const PLATEFORME = 'https://edigi-learning.lovable.app';

export const liens = {
  plateforme: PLATEFORME,
  catalogue: `${PLATEFORME}/courses`,
  connexion: `${PLATEFORME}/auth`,
  whatsapp: 'https://wa.me/237682830316',
  /** Numéro tel qu'affiché (espaces insécables : le numéro ne se coupe pas en fin de ligne). */
  telephoneAffiche: '+237 682 830 316',
  email: 'isaacnginya08@gmail.com',
  // ADRESSE PROVISOIRE : lien de partage donné par Isaac (16/12/2026), à remplacer par l'adresse
  // définitive de la page Facebook de l'école dès qu'il la confirme.
  facebook: 'https://www.facebook.com/share/19wsVMepjo/',
} as const;

/** Fiche d'une formation sur la plateforme. */
export const ficheFormation = (slug: string): string => `${PLATEFORME}/courses/${slug}`;

/**
 * Lien WhatsApp avec message prérempli : seule fonction du site qui encode un message.
 * `modele` peut contenir des variables entre accolades, par exemple {formation}
 * (remplacées par `variables`, ou par du vide si absentes). Aucune donnée personnelle dans le message.
 */
export function lienWhatsapp(modele: string, variables: Record<string, string | undefined> = {}): string {
  const texte = modele.replace(/\{(\w+)\}/g, (_, nom: string) => variables[nom] ?? '');
  return `${liens.whatsapp}?text=${encodeURIComponent(texte)}`;
}
