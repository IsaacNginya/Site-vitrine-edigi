// Réglages du consentement partagés par le build (bannière) et le script du navigateur (src/scripts/suivi.ts).
// Fichier sans effet de bord : le script peut l'importer sans embarquer les identifiants.

/** Numéro de version de la mesure. À augmenter quand la mesure change (nouvelle finalité, nouveau type de donnée) :
 *  tous les visiteurs sont alors interrogés de nouveau. L'ajout ou le retrait d'un outil (GA4, Pixel)
 *  redemande aussi le choix, sans toucher à ce numéro (l'état des outils est mémorisé avec le choix). */
export const VERSION_MESURE = 1;

/** Durée de validité du choix, en mois (annoncée dans la politique de confidentialité : 6 mois). */
export const DUREE_CHOIX_MOIS = 6;

/** localStorage : { choix: 'accepte' | 'refuse', date: <ms>, version, outils }. */
export const CLE_CHOIX = 'edigi_consentement';

/** sessionStorage : { chemin, utm, referrer } : trois données, rien d'autre (plan de suivi, règle 9). */
export const CLE_ORIGINE = 'edigi_origine';
