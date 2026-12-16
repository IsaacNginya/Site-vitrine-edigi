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

// ---------------------------------------------------------------------------------------------
// ÉVÉNEMENTS ÉMIS PAR LE QUIZ (V10) : contrat pour l'agent backend (V11)
//
// Le quiz n'envoie rien à GA4 ni à Meta. Il émet un seul CustomEvent, `edigi:suivi`, sur `document`
// (il remonte depuis le quiz ; on peut aussi écouter sur `document`, pas besoin d'écouter plus bas).
//
//   document.addEventListener('edigi:suivi', (e) => {
//     const { nom, parametres } = e.detail; // nom = nom d'événement du plan de suivi
//   });
//
// Quand le quiz est affiché, `e.detail` vaut :
//   test_demarre : { nom: 'test_demarre', parametres: {} }
//        émis une fois par partie, à la 1re réponse donnée.
//   test_termine : { nom: 'test_termine', parametres: { score: 0..8, niveau: 'debutant' | 'intermediaire' | 'avance' } }
//        émis une fois par partie, au moment où le résultat s'affiche.
//
// Règles :
// - « Recommencer » ouvre une nouvelle partie : test_demarre puis test_termine peuvent être émis à nouveau.
// - Jamais le contenu des réponses ni des questions dans l'événement (plan de suivi, règle 5).
// - Les paramètres communs (langue, type_page, emplacement) ne sont pas dans `detail` : à lire sur
//   <body data-langue data-type-page> ; emplacement = 'quiz'.
// - L'écouteur doit être posé au chargement de la page, AVANT tout consentement : le quiz n'attend
//   personne. C'est à l'écouteur de n'envoyer à GA4 / Meta qu'après consentement.
// - Aucune donnée n'est mise en file d'attente par le quiz : un événement émis sans écouteur est perdu.
//
// Boutons du résultat (attributs data-*, lus comme ceux des autres boutons) :
// - « Commencer la formation » : data-track="clic_inscription" data-destination="fiche_plateforme"
//   data-formation-slug="intro-marketing-digital" data-emplacement="quiz".
// - « Partager mon score sur WhatsApp » : data-track="clic_partage_test" data-emplacement="quiz"
//   et data-score="0..8" (renseigné à l'affichage du résultat).
// ---------------------------------------------------------------------------------------------

/** Nom du CustomEvent émis sur `document`. */
export const EVENEMENT_SUIVI = 'edigi:suivi';

export type NiveauTest = 'debutant' | 'intermediaire' | 'avance';

export type DetailSuivi =
  | { nom: 'test_demarre'; parametres: Record<string, never> }
  | { nom: 'test_termine'; parametres: { score: number; niveau: NiveauTest } };
