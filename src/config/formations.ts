// Données des formations publiées : src/content/formations.json (une entrée par slug).
// La liste et l'ordre des slugs viennent de FORMATIONS (navigation.ts), jamais d'une seconde liste ici :
// si un slug n'a pas de données, le build s'arrête avec un message clair.
import donnees from '../content/formations.json';
import { FORMATIONS } from './navigation';

export type Niveau = 'debutant' | 'intermediaire';

export interface Formation {
  slug: (typeof FORMATIONS)[number];
  titre: string;
  niveau: Niveau;
  dureeHeures: number;
  /** 0 = gratuit. */
  prixFcfa: number;
  accroche: string;
}

const brut = donnees as Record<string, Omit<Formation, 'slug'>>;

export const formations: Formation[] = FORMATIONS.map((slug) => {
  const f = brut[slug];
  if (!f) throw new Error(`src/content/formations.json : aucune donnée pour la formation « ${slug} ».`);
  return { slug, ...f };
});

const NBSP = ' ';

/** « 25 000 » avec espace insécable ordinaire (U+00A0), jamais l'espace fine U+202F. */
export function formaterNombre(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}
