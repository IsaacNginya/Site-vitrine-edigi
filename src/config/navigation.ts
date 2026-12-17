// Liens du menu et du pied de page, avec leur état en V0 et en V1 (docs/arborescence.md, section 3 bis).
// POUR PASSER EN V1 : changer VERSION ci-dessous, rien d'autre. Un état `null` = lien absent du HTML.
import { liens, ficheFormation, lienWhatsapp } from './liens';
import { textes, type Langue } from '../i18n';
import type { CleMessageWhatsapp, Suivi } from './suivi';
import { MESURE_ACTIVE } from './mesure';

export type Version = 'V0' | 'V1';

/** Le seul réglage de version. */
export const VERSION: Version = 'V0';

/**
 * « Gérer les cookies » : le bouton n'est rendu que si la mesure est active, c'est-à-dire si au moins
 * un identifiant (GA4 ou Pixel) est fourni en variable d'environnement (src/config/mesure.ts).
 * Rien à régler à la main : la bannière et ce bouton apparaissent et disparaissent ensemble.
 */
export const COOKIES_ACTIFS: boolean = MESURE_ACTIVE;

/** Sélecteur FR/EN : visible en V1 seulement (V14 fournit le composant). */
export const AFFICHER_SELECTEUR_LANGUE: boolean = VERSION !== 'V0';

/** Slugs des formations publiées (CLAUDE.md). `seo-referencement` est en brouillon : jamais ici. */
export const FORMATIONS = [
  'intro-marketing-digital',
  'social-media-management',
  'community-management-pro',
  'ia-mastery-program',
] as const;

export type Route =
  | 'accueil'
  | 'formations'
  | 'aPropos'
  | 'tarifs'
  | 'blog'
  | 'contact'
  | 'accompagnement'
  | 'testGratuit'
  | 'mentionsLegales'
  | 'confidentialite'
  | 'cgv';

/** Adresses des pages vitrine par langue. V14 ajoutera `en` (/en/courses, /en/pricing...). */
export const routes: Record<Langue, Record<Route, string>> = {
  fr: {
    accueil: '/fr/',
    formations: '/fr/formations',
    aPropos: '/fr/a-propos',
    tarifs: '/fr/tarifs',
    blog: '/fr/blog',
    contact: '/fr/contact',
    accompagnement: '/fr/accompagnement',
    testGratuit: '/fr/test-gratuit',
    mentionsLegales: '/fr/mentions-legales',
    confidentialite: '/fr/politique-confidentialite',
    cgv: '/fr/cgv',
  },
};

export type CleMenu = 'accueil' | 'formations' | 'aPropos' | 'tarifs' | 'blog' | 'contact';

type Cible =
  | { genre: 'interne'; route: Route; ancre?: string }
  | { genre: 'plateforme'; url: string }
  | { genre: 'fiche'; slug: string }
  | { genre: 'whatsapp'; message: CleMessageWhatsapp };

type Etat = { cible: Cible; suivi?: Suivi } | null;

const interne = (route: Route, ancre?: string): Cible => ({ genre: 'interne', route, ancre });
const fiche = (slug: string): Cible => ({ genre: 'fiche', slug });
const plateforme = (url: string): Cible => ({ genre: 'plateforme', url });
const whatsapp = (message: CleMessageWhatsapp): Cible => ({ genre: 'whatsapp', message });
const etat = (cible: Cible, suivi?: Suivi): Etat => ({ cible, suivi });

export interface LienResolu {
  cle: string;
  libelle: string;
  href: string;
  /** Quitte le site : target="_blank", rel="noopener" et mention pour les lecteurs d'écran. */
  externe: boolean;
  suivi?: Suivi;
  actif?: boolean;
}

function resoudre(cle: string, libelle: string, e: Etat, langue: Langue): LienResolu | null {
  if (!e) return null;
  const { cible, suivi } = e;
  if (cible.genre === 'interne') {
    const base = routes[langue][cible.route];
    return { cle, libelle, href: cible.ancre ? `${base}#${cible.ancre}` : base, externe: false, suivi };
  }
  if (cible.genre === 'fiche') {
    return { cle, libelle, href: `${routes[langue].formations}/${cible.slug}`, externe: false, suivi };
  }
  if (cible.genre === 'plateforme') return { cle, libelle, href: cible.url, externe: true, suivi };
  return {
    cle,
    libelle,
    href: lienWhatsapp(textes(langue).whatsapp.messages[cible.message]),
    externe: true,
    suivi,
  };
}

const choisir = (v0: Etat, v1: Etat): Etat => (VERSION === 'V0' ? v0 : v1);

// ---------------------------------------------------------------- Menu (6 entrées)
const MENU: { cle: CleMenu; v0: Etat; v1: Etat }[] = [
  { cle: 'accueil', v0: etat(interne('accueil')), v1: etat(interne('accueil')) },
  { cle: 'formations', v0: etat(interne('accueil', 'formations')), v1: etat(interne('formations')) },
  { cle: 'aPropos', v0: null, v1: etat(interne('aPropos')) },
  { cle: 'tarifs', v0: null, v1: etat(interne('tarifs')) },
  { cle: 'blog', v0: null, v1: etat(interne('blog')) },
  {
    cle: 'contact',
    v0: etat(whatsapp('defaut'), { evenement: 'clic_whatsapp' }),
    v1: etat(interne('contact')),
  },
];

export function menuPrincipal(langue: Langue, pageActive?: CleMenu): LienResolu[] {
  const t = textes(langue);
  return MENU.flatMap((entree) => {
    const lien = resoudre(entree.cle, t.menu.liens[entree.cle], choisir(entree.v0, entree.v1), langue);
    return lien ? [{ ...lien, actif: entree.cle === pageActive }] : [];
  });
}

// ---------------------------------------------------------------- Boutons de l'en-tête
export function lienConnexion(langue: Langue): LienResolu {
  const lien = resoudre(
    'connexion',
    textes(langue).actions.seConnecter,
    etat(plateforme(liens.connexion), { evenement: 'clic_connexion' }),
    langue,
  );
  return lien as LienResolu;
}

/** « S'inscrire » de l'en-tête : V0 = catalogue de la plateforme ; V1 = /fr/formations (clic_catalogue, interne). */
export function lienInscription(langue: Langue): LienResolu {
  const lien = resoudre(
    'inscription',
    textes(langue).actions.sInscrire,
    choisir(
      etat(plateforme(liens.catalogue), { evenement: 'clic_inscription', destination: 'catalogue_plateforme' }),
      etat(interne('formations'), { evenement: 'clic_catalogue' }),
    ),
    langue,
  );
  return lien as LienResolu;
}

// ---------------------------------------------------------------- Pied de page
export interface ColonnePied {
  id: 'formations' | 'ecole' | 'informations';
  titre: string;
  liens: LienResolu[];
  /** Affiche « Gérer les cookies » en fin de colonne (si COOKIES_ACTIFS). */
  cookies?: boolean;
}

export function colonnesPied(langue: Langue): ColonnePied[] {
  const t = textes(langue);
  const libelle = t.pied.liens;
  const garder = (liste: (LienResolu | null)[]): LienResolu[] => liste.filter((l): l is LienResolu => l !== null);

  const formations = garder([
    ...FORMATIONS.map((slug) =>
      resoudre(
        slug,
        t.pied.formations[slug],
        choisir(
          etat(plateforme(ficheFormation(slug)), {
            evenement: 'clic_formation',
            destination: 'fiche_plateforme',
            formationSlug: slug,
          }),
          etat(fiche(slug), { evenement: 'clic_formation', formationSlug: slug }),
        ),
        langue,
      ),
    ),
    resoudre(
      'toutes',
      libelle.toutesLesFormations,
      choisir(etat(interne('accueil', 'formations')), etat(interne('formations'))),
      langue,
    ),
  ]);

  const ecole = garder([
    resoudre('aPropos', libelle.aPropos, choisir(null, etat(interne('aPropos'))), langue),
    resoudre('accompagnement', libelle.accompagnement, choisir(null, etat(interne('accompagnement'))), langue),
    resoudre('tarifs', libelle.tarifs, choisir(null, etat(interne('tarifs'))), langue),
    resoudre('blog', libelle.blog, choisir(null, etat(interne('blog'))), langue),
    resoudre('testGratuit', libelle.testGratuit, etat(interne('testGratuit'), { evenement: 'clic_test' }), langue),
    resoudre(
      'contact',
      libelle.contact,
      choisir(etat(whatsapp('defaut'), { evenement: 'clic_whatsapp' }), etat(interne('contact'))),
      langue,
    ),
  ]);

  const informations = garder([
    resoudre('mentionsLegales', libelle.mentionsLegales, choisir(null, etat(interne('mentionsLegales'))), langue),
    resoudre('confidentialite', libelle.confidentialite, etat(interne('confidentialite')), langue),
    resoudre('cgv', libelle.cgv, choisir(null, etat(interne('cgv'))), langue),
  ]);

  return [
    { id: 'formations', titre: t.pied.titres.formations, liens: formations },
    { id: 'ecole', titre: t.pied.titres.ecole, liens: ecole },
    { id: 'informations', titre: t.pied.titres.informations, liens: informations, cookies: COOKIES_ACTIFS },
  ];
}

// ---------------------------------------------------------------- Accueil (docs/arborescence.md, section 3 bis)
/** Carte d'une formation : V0 = fiche de la plateforme ; V1 = fiche de la vitrine (clic_formation dans les deux cas). */
export function lienCarteFormation(slug: string, libelle: string, langue: Langue): LienResolu {
  const lien = resoudre(
    slug,
    libelle,
    choisir(
      etat(plateforme(ficheFormation(slug)), {
        evenement: 'clic_formation',
        destination: 'fiche_plateforme',
        formationSlug: slug,
      }),
      etat(fiche(slug), { evenement: 'clic_formation', formationSlug: slug }),
    ),
    langue,
  );
  return lien as LienResolu;
}

export interface LiensAccueil {
  banniereTest: LienResolu;
  banniereFormations: LienResolu;
  banniereInscrire: LienResolu;
  /** Section « Pourquoi nous choisir » : absents du HTML en V0 (pages inexistantes). */
  pourquoiTarifs: LienResolu | null;
  pourquoiAccompagnement: LienResolu | null;
  etapesInscrire: LienResolu;
  testTest: LienResolu;
  testWhatsapp: LienResolu;
}

/** Tous les liens de l'accueil, avec leur état en V0 et en V1. Un lien `null` n'est pas rendu. */
export function liensAccueil(langue: Langue): LiensAccueil {
  const a = textes(langue).accueil;
  const test = etat(interne('testGratuit'), { evenement: 'clic_test' });
  const inscrire = etat(plateforme(liens.catalogue), {
    evenement: 'clic_inscription',
    destination: 'catalogue_plateforme',
  });
  const wa = etat(whatsapp('defaut'), { evenement: 'clic_whatsapp' });
  return {
    banniereTest: resoudre('banniereTest', a.banniere.testGratuit, test, langue) as LienResolu,
    banniereFormations: resoudre(
      'banniereFormations',
      a.banniere.voirLesFormations,
      choisir(etat(interne('accueil', 'formations')), etat(interne('formations'))),
      langue,
    ) as LienResolu,
    banniereInscrire: resoudre('banniereInscrire', a.banniere.sInscrireMaintenant, inscrire, langue) as LienResolu,
    pourquoiTarifs: resoudre(
      'pourquoiTarifs',
      a.pourquoi.voirLesTarifs,
      choisir(null, etat(interne('tarifs'))),
      langue,
    ),
    pourquoiAccompagnement: resoudre(
      'pourquoiAccompagnement',
      a.pourquoi.accompagnement,
      choisir(null, etat(interne('accompagnement'))),
      langue,
    ),
    etapesInscrire: resoudre('etapesInscrire', a.etapes.sInscrire, inscrire, langue) as LienResolu,
    testTest: resoudre('testTest', a.test.bouton, test, langue) as LienResolu,
    testWhatsapp: resoudre('testWhatsapp', a.test.whatsapp, wa, langue) as LienResolu,
  };
}

/** Adresse d'une page vitrine (pour les pages et composants qui ont besoin d'un lien interne simple). */
export function adresse(langue: Langue, route: Route, ancre?: string): string {
  const base = routes[langue][route];
  return ancre ? `${base}#${ancre}` : base;
}
