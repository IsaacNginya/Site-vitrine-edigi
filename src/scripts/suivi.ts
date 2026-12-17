// Consentement et suivi (V11). Spécification : docs/plan-suivi.md (sections 1 et 3).
// Ce fichier n'est chargé que si un identifiant GA4 ou Pixel existe (composant BanniereCookies).
//
// Règles tenues ici :
// - Avant l'accord : aucune requête vers Google ou Meta, aucun cookie. Seules écritures : le choix (localStorage, après
//   un clic) et l'origine de la visite (sessionStorage : chemin d'entrée, utm_*, referrer, rien d'autre).
// - Un événement émis avant l'accord est jeté : il n'est ni envoyé, ni mis en file d'attente.
// - Aucune donnée personnelle : seules des valeurs courtes de la forme [a-z0-9_-] (slug, destination, niveau) ou un score entier.
import { EVENEMENT_SUIVI } from '../config/suivi';
import { CLE_CHOIX, CLE_ORIGINE, DUREE_CHOIX_MOIS } from '../config/consentement';

type Choix = 'accepte' | 'refuse';
interface ChoixStocke {
  choix: Choix;
  date: number;
  version: number;
  outils: string;
}
interface Origine {
  chemin: string;
  utm: Record<string, string>;
  referrer: string;
}
type Parametres = Record<string, string | number>;
// Équivalent Meta : standard (`track`), personnalisé (`trackCustom`) ou aucun (rien n'est envoyé à Meta).
type Meta = { standard: string; fixes?: Parametres } | { personnalise: string } | null;

// Tableau du plan de suivi, section 1. Seuls ces événements sont acceptés (un nom inconnu est ignoré).
// `extras` : paramètres propres à l'événement, en plus de langue, type_page et emplacement.
const EVENEMENTS: Record<string, { meta: Meta; extras: string[] }> = {
  clic_test: { meta: { personnalise: 'ClicTest' }, extras: [] },
  test_demarre: { meta: { personnalise: 'TestDemarre' }, extras: [] },
  test_termine: { meta: { personnalise: 'TestTermine' }, extras: ['score', 'niveau'] },
  clic_catalogue: { meta: { personnalise: 'ClicCatalogue' }, extras: [] },
  clic_inscription: { meta: { standard: 'Lead' }, extras: ['formation_slug', 'destination'] },
  clic_whatsapp: { meta: { standard: 'Contact' }, extras: ['formation_slug'] },
  formulaire_envoye: { meta: { standard: 'Contact', fixes: { content_name: 'formulaire' } }, extras: ['formation_slug'] },
  clic_formation: { meta: { personnalise: 'ClicFormation' }, extras: ['formation_slug', 'destination'] },
  vue_formation: { meta: { standard: 'ViewContent' }, extras: ['formation_slug'] },
  clic_connexion: { meta: null, extras: [] },
  clic_partage_test: { meta: null, extras: ['score'] },
  clic_langue: { meta: null, extras: ['langue_cible'] },
};

const EMPLACEMENTS = ['entete', 'banniere', 'section', 'carte', 'fiche', 'flottant', 'pied', 'quiz'];
const MOT = /^[a-z0-9_-]{1,60}$/;
const COOKIES_MESURE = /^(_ga|_gid|_gat|_gac_|_gcl_|_dc_gtm_|_fbp|_fbc)/;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const w = window as any;

const banniere = document.querySelector<HTMLElement>('[data-cookies]');
if (banniere) demarrer(banniere);

function demarrer(banniere: HTMLElement) {
  const ga4 = banniere.dataset.ga4 ?? '';
  const pixel = banniere.dataset.pixel ?? '';
  const outils = banniere.dataset.outils ?? '';
  const version = Number(banniere.dataset.version);
  const debug = new URLSearchParams(location.search).get('edigi_debug') === '1';
  const html = document.documentElement;
  const annonce = document.querySelector<HTMLElement>('[data-cookies-annonce]');

  let accord = false; // le visiteur a accepté
  let charge = false; // GA4 / Pixel sont initialisés dans cette page
  let ouvertParBouton = false;
  let choixEnMemoire: ChoixStocke | null = null; // repli si le stockage du navigateur est refusé

  // ---------------------------------------------------------------- Choix mémorisé (localStorage)
  function lireChoix(): ChoixStocke | null {
    let brut: unknown = choixEnMemoire;
    try {
      const texte = localStorage.getItem(CLE_CHOIX);
      if (texte) brut = JSON.parse(texte);
    } catch {
      /* stockage indisponible ou contenu abîmé : on retombe sur la mémoire de la page */
    }
    const c = brut as Partial<ChoixStocke> | null;
    if (!c || (c.choix !== 'accepte' && c.choix !== 'refuse') || typeof c.date !== 'number') return null;
    if (c.version !== version || c.outils !== outils) return null; // la mesure a changé : on redemande
    const maintenant = Date.now();
    const fin = new Date(c.date);
    fin.setMonth(fin.getMonth() + DUREE_CHOIX_MOIS);
    if (c.date > maintenant + 86_400_000 || maintenant >= fin.getTime()) return null; // date future ou choix expiré
    return c as ChoixStocke;
  }

  function ecrireChoix(choix: Choix) {
    choixEnMemoire = { choix, date: Date.now(), version, outils };
    try {
      localStorage.setItem(CLE_CHOIX, JSON.stringify(choixEnMemoire));
    } catch {
      /* le choix ne vaudra que pour cette page */
    }
  }

  // ---------------------------------------------------------------- Origine de la visite (sessionStorage, règle 9)
  function lireOrigine(): Origine | null {
    try {
      const o = JSON.parse(sessionStorage.getItem(CLE_ORIGINE) ?? 'null');
      if (!o || typeof o.chemin !== 'string' || !o.chemin.startsWith('/') || o.chemin.length > 300) return null;
      const utm: Record<string, string> = {};
      for (const [cle, valeur] of Object.entries(o.utm ?? {})) {
        if (/^utm_[a-z0-9_]{1,30}$/.test(cle) && typeof valeur === 'string' && Object.keys(utm).length < 10) utm[cle] = valeur.slice(0, 100);
      }
      const referrer = typeof o.referrer === 'string' && /^https?:\/\//.test(o.referrer) ? o.referrer.slice(0, 300) : '';
      return { chemin: o.chemin, utm, referrer };
    } catch {
      return null;
    }
  }

  function noterOrigine() {
    try {
      if (sessionStorage.getItem(CLE_ORIGINE) !== null) return; // la première page de l'onglet fait foi
      const utm: Record<string, string> = {};
      new URLSearchParams(location.search).forEach((valeur, cle) => {
        // jamais fbclid ni aucun autre paramètre : seulement utm_*
        if (/^utm_[a-z0-9_]{1,30}$/.test(cle) && Object.keys(utm).length < 10) utm[cle] = valeur.slice(0, 100);
      });
      let referrer = '';
      try {
        const r = new URL(document.referrer);
        // origine + chemin, sans paramètres ; un renvoi depuis notre propre site n'est pas une origine
        if (/^https?:$/.test(r.protocol) && r.origin !== location.origin) referrer = r.origin + r.pathname;
      } catch {
        /* pas de referrer */
      }
      sessionStorage.setItem(CLE_ORIGINE, JSON.stringify({ chemin: location.pathname, utm, referrer }));
    } catch {
      /* sessionStorage indisponible : l'origine est simplement perdue */
    }
  }

  function effacerOrigine() {
    try {
      sessionStorage.removeItem(CLE_ORIGINE);
    } catch {
      /* rien */
    }
  }

  // ---------------------------------------------------------------- Cookies de mesure
  function supprimerCookies() {
    const noms = document.cookie
      .split(';')
      .map((c) => c.split('=')[0].trim())
      .filter((n) => COOKIES_MESURE.test(n));
    if (!noms.length) return;
    const parties = location.hostname.split('.');
    const domaines = ['']; // sans attribut Domain = cookie du seul hôte
    for (let i = 0; i < parties.length - 1; i++) domaines.push(parties.slice(i).join('.'));
    for (const nom of noms) {
      for (const domaine of domaines) {
        document.cookie = `${nom}=; max-age=0; path=/${domaine ? `; domain=${domaine}` : ''}`;
      }
    }
  }

  // ---------------------------------------------------------------- Chargement de GA4 et du Pixel (après accord seulement)
  function ajouterScript(src: string) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }
  // Les appels sont mis en file par les fonctions ci-dessous ; la bibliothèque, elle, se télécharge une fois la page chargée.
  function apresChargement(fn: () => void) {
    if (document.readyState === 'complete') fn();
    else window.addEventListener('load', fn, { once: true });
  }

  function gtag(..._arguments: unknown[]) {
    // gtag.js attend l'objet `arguments`, pas un tableau
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  }

  function activer(origine: Origine | null) {
    if (charge) return;
    charge = true;
    accord = true;

    if (ga4) {
      w.dataLayer = w.dataLayer || [];
      // Ni publicité ni personnalisation : seul le stockage de mesure est accordé
      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'granted',
      });
      gtag('js', new Date());
      gtag('config', ga4, {
        send_page_view: false, // les page_view sont envoyés à la main, plus bas
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_expires: 15_552_000, // 180 jours, aligné sur la durée du choix
        ...(debug ? { debug_mode: true } : {}),
      });
      apresChargement(() => ajouterScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`));
    }

    if (pixel) {
      if (!w.fbq) {
        // Amorce standard de Meta : file d'attente jusqu'au chargement de fbevents.js
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const n: any = function (...args: unknown[]) {
          if (n.callMethod) n.callMethod.apply(n, args);
          else n.queue.push(args);
        };
        w.fbq = n;
        w._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        apresChargement(() => ajouterScript('https://connect.facebook.net/en_US/fbevents.js'));
      }
      // Sans correspondance avancée automatique (elle lirait des champs de formulaire) ni détection automatique des boutons
      w.fbq('set', 'autoConfig', false, pixel);
      w.fbq('init', pixel);
      w.fbq('track', 'PageView');
    }

    // page_view GA4 : d'abord l'entrée de la visite (si on l'avait notée), puis la page courante.
    if (ga4) {
      if (origine) {
        const requete = new URLSearchParams(origine.utm).toString();
        gtag('event', 'page_view', {
          page_location: location.origin + origine.chemin + (requete ? `?${requete}` : ''),
          page_referrer: origine.referrer,
        });
      }
      // Si la page d'entrée est la page courante, le page_view d'entrée suffit (pas de doublon)
      if (!origine || origine.chemin !== location.pathname) gtag('event', 'page_view', {});
    }

    // Chargement d'une fiche vitrine
    const corps = document.body.dataset;
    if (corps.typePage === 'fiche' && corps.formationSlug && MOT.test(corps.formationSlug)) {
      envoyer('vue_formation', { formation_slug: corps.formationSlug }, 'fiche');
    }
  }

  function desactiver() {
    if (ga4) w[`ga-disable-${ga4}`] = true; // coupe tout envoi de gtag.js immédiatement
    accord = false;
  }

  // ---------------------------------------------------------------- Événements
  function filtrer(nom: string, source: Record<string, unknown>): Parametres {
    const sortie: Parametres = {};
    for (const cle of EVENEMENTS[nom].extras) {
      const v = source[cle];
      if (cle === 'score') {
        const n = Number(v);
        if (v !== undefined && v !== '' && Number.isInteger(n) && n >= 0 && n <= 8) sortie.score = n;
      } else if (typeof v === 'string' && MOT.test(v)) {
        sortie[cle] = v;
      }
    }
    return sortie;
  }

  /** Envoie un événement. Sans accord ou si le nom est inconnu : rien, ni envoi ni file d'attente. */
  function envoyer(nom: string, source: Record<string, unknown>, emplacement: string | undefined) {
    if (!EVENEMENTS[nom]) {
      if (import.meta.env.DEV) console.warn(`[suivi] événement inconnu ignoré : ${nom}`);
      return;
    }
    if (!accord || !charge) return;

    const commun: Parametres = {};
    const { langue, typePage } = document.body.dataset;
    if (langue && MOT.test(langue)) commun.langue = langue;
    if (typePage && MOT.test(typePage)) commun.type_page = typePage;
    if (emplacement && EMPLACEMENTS.includes(emplacement)) commun.emplacement = emplacement;
    const parametres: Parametres = { ...commun, ...filtrer(nom, source) };

    if (ga4) gtag('event', nom, { ...parametres, transport_type: 'beacon' }); // « beacon » : survit au changement de page

    const meta = EVENEMENTS[nom].meta;
    if (pixel && meta && w.fbq) {
      if ('standard' in meta) {
        const specifiques: Parametres = { ...meta.fixes };
        if (nom === 'vue_formation') (specifiques as Record<string, unknown>).content_ids = [parametres.formation_slug];
        w.fbq('track', meta.standard, { ...parametres, ...specifiques });
      } else {
        w.fbq('trackCustom', meta.personnalise, parametres);
      }
    }
  }

  // Un seul écouteur pour tous les clics suivis (phase de capture : il passe avant tout changement de page).
  function surClic(e: MouseEvent) {
    const cible = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!cible) return;
    const d = cible.dataset;
    envoyer(d.track ?? '', { formation_slug: d.formationSlug, destination: d.destination, score: d.score, langue_cible: d.langueCible }, d.emplacement);
  }
  document.addEventListener('click', surClic, true);
  // Clic du milieu : ouvre le lien dans un nouvel onglet sans déclencher « click »
  document.addEventListener('auxclick', (e) => { if (e.button === 1) surClic(e); }, true);

  // Événements du quiz (contrat dans src/config/suivi.ts) : l'écouteur est posé dès le chargement, avant tout accord.
  document.addEventListener(EVENEMENT_SUIVI, (e) => {
    const detail = (e as CustomEvent).detail;
    if (detail && typeof detail.nom === 'string') envoyer(detail.nom, detail.parametres ?? {}, detail.emplacement ?? 'quiz');
  });

  // ---------------------------------------------------------------- Bannière
  const hauteur = () => html.style.setProperty('--cookies-hauteur', `${banniere.offsetHeight}px`);
  const observateur = 'ResizeObserver' in window ? new ResizeObserver(hauteur) : null;

  function afficher(parBouton: boolean) {
    ouvertParBouton = parBouton;
    banniere.hidden = false;
    html.setAttribute('data-cookies-ouvert', '');
    hauteur();
    observateur?.observe(banniere);
    if (parBouton) banniere.focus({ preventScroll: true });
  }

  function masquer() {
    const avaitLeFocus = banniere.contains(document.activeElement);
    banniere.hidden = true;
    html.removeAttribute('data-cookies-ouvert');
    html.style.removeProperty('--cookies-hauteur');
    observateur?.disconnect();
    // Le focus ne doit pas se perdre : on le rend à « Gérer les cookies », où l'on peut changer d'avis
    if (avaitLeFocus) document.querySelector<HTMLElement>('[data-gerer-cookies]')?.focus({ preventScroll: true });
  }

  function annoncer(choix: Choix) {
    if (!annonce) return;
    annonce.textContent = '';
    setTimeout(() => {
      annonce.textContent = (choix === 'accepte' ? banniere.dataset.annonceAccepte : banniere.dataset.annonceRefuse) ?? '';
    }, 50);
  }

  function choisir(choix: Choix) {
    const origine = lireOrigine();
    ecrireChoix(choix);
    effacerOrigine(); // effacée dès le choix, accepté ou refusé
    masquer();
    annoncer(choix);
    if (choix === 'accepte') {
      activer(origine);
    } else {
      const etaitCharge = charge;
      desactiver();
      supprimerCookies();
      // Les scripts déjà chargés ne se déchargent pas : on recharge la page pour qu'ils disparaissent
      if (etaitCharge) location.reload();
    }
  }

  banniere.addEventListener('click', (e) => {
    const bouton = (e.target as Element).closest<HTMLElement>('[data-cookies-choix]');
    if (bouton) choisir(bouton.dataset.cookiesChoix as Choix);
  });
  // Ouverte volontairement, la bannière se ferme avec Échap sans rien changer
  banniere.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ouvertParBouton) {
      masquer();
    }
  });
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest('[data-gerer-cookies]')) afficher(true);
  });

  // ---------------------------------------------------------------- Démarrage
  const choix = lireChoix();
  if (choix?.choix === 'accepte') {
    activer(null);
  } else {
    supprimerCookies(); // choix refusé, expiré ou absent : aucun cookie de mesure ne doit rester
    if (!choix) {
      try {
        localStorage.removeItem(CLE_CHOIX); // choix expiré ou obsolète
      } catch {
        /* rien */
      }
      noterOrigine();
      afficher(false);
    }
  }
}
