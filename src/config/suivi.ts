// Types et attributs du suivi (docs/plan-suivi.md). Aucun script ici : seulement des attributs HTML
// `data-*` que l'agent backend lira en V11.

/** Valeurs de `type_page` (plan de suivi, section 1). */
export type TypePage =
  | 'accueil'
  | 'catalogue'
  | 'fiche'
  | 'test'
  | 'accompagnement'
  | 'tarifs'
  | 'a_propos'
  | 'blog'
  | 'article'
  | 'contact'
  | 'legal'
  | 'erreur_404';

/** Valeurs de `emplacement` (plan de suivi, section 1). */
export type Emplacement = 'entete' | 'banniere' | 'section' | 'carte' | 'fiche' | 'flottant' | 'pied' | 'quiz';

/** Clés des messages WhatsApp de src/i18n/fr.json (arborescence, section 4). */
export type CleMessageWhatsapp =
  | 'defaut'
  | 'catalogue'
  | 'fiche'
  | 'test'
  | 'accompagnement'
  | 'tarifs'
  | 'aPropos'
  | 'blog'
  | 'contact'
  | 'entreprise';

/** Message par défaut de chaque type de page. */
export const messageParTypePage: Record<TypePage, CleMessageWhatsapp> = {
  accueil: 'defaut',
  catalogue: 'catalogue',
  fiche: 'fiche',
  // « Test gratuit (après résultat) » : le quiz (V10) passe au message `test` une fois le résultat affiché.
  test: 'defaut',
  accompagnement: 'accompagnement',
  tarifs: 'tarifs',
  a_propos: 'aPropos',
  blog: 'blog',
  article: 'blog',
  contact: 'contact',
  legal: 'defaut',
  erreur_404: 'defaut',
};

export interface Suivi {
  /** Nom de l'événement : clic_test, clic_inscription, clic_whatsapp, clic_connexion, clic_catalogue... */
  evenement: string;
  /** fiche_plateforme ou catalogue_plateforme (clic_inscription, clic_formation). */
  destination?: string;
  formationSlug?: string;
}

/** Attributs data-* d'un bouton ou lien suivi. Vide si `suivi` est absent. */
export function attributsSuivi(suivi: Suivi | undefined, emplacement: Emplacement): Record<string, string> {
  if (!suivi) return {};
  const attributs: Record<string, string> = {
    'data-track': suivi.evenement,
    'data-emplacement': emplacement,
  };
  if (suivi.destination) attributs['data-destination'] = suivi.destination;
  if (suivi.formationSlug) attributs['data-formation-slug'] = suivi.formationSlug;
  return attributs;
}

/** Attributs d'un lien qui quitte le site. */
export function attributsExterne(externe: boolean): Record<string, string> {
  return externe ? { target: '_blank', rel: 'noopener' } : {};
}
