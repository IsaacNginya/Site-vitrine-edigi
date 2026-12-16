import fr from './fr.json';

// V14 : ajouter `en` ici avec un en.json de MÊME structure que fr.json.
// Le typage `Record<Langue, Textes>` fera échouer le build si une clé manque en anglais.
export const dictionnaires = { fr } as const;

export type Langue = keyof typeof dictionnaires;
export type Textes = typeof fr;

export const LANGUE_PAR_DEFAUT: Langue = 'fr';

export function textes(langue: Langue = LANGUE_PAR_DEFAUT): Textes {
  return dictionnaires[langue];
}
