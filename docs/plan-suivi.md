# Plan de suivi : événements, consentement, UTM

Tâche V03 · rédigé le 15/12/2026 · Pour : backend (V11), frontend, Isaac.
Outils gratuits : GA4 et Meta Pixel. `PLAT` = `https://edigi-learning.lovable.app`.

---

## 1. Événements

**Convention** : minuscules, snake_case, en français, sans accent. `clic_<cible>` pour un clic ; `<objet>_<état>` pour un résultat (`test_termine`, `formulaire_envoye`). Même nom dans GA4 et dans le code (`data-track="<nom>"`).
**Paramètres communs à tous les événements** : `langue` (fr/en), `type_page` (accueil, catalogue, fiche, test, accompagnement, tarifs, a_propos, blog, article, contact, legal, erreur_404), `emplacement` (entete, banniere, section, carte, fiche, flottant, pied, quiz).

| Événement | Déclencheur | Pages | Paramètres en plus | Équivalent Meta Pixel | Conversion |
|---|---|---|---|---|---|
| `clic_test` | Clic sur « Faire le test gratuit » | Toutes sauf `/test-gratuit` | — | Personnalisé `ClicTest` | Non (micro-étape) |
| `test_demarre` | Réponse à la 1re question | `/test-gratuit` | — | Personnalisé `TestDemarre` | Non |
| `test_termine` | Affichage du résultat | `/test-gratuit` | `score` (0 à 8), `niveau` (debutant, intermediaire, avance) | Personnalisé `TestTermine` | **Oui** (objectif des 30 %) |
| `clic_catalogue` | **V1 seulement** : clic sur « S'inscrire » de l'en-tête (et du menu mobile), qui mène au catalogue de la vitrine (`/fr/formations`, EN `/en/courses`) : navigation interne | Toutes | `emplacement = entete` | Personnalisé `ClicCatalogue` | Non |
| `clic_inscription` | Clic sur tout bouton ou lien « S'inscrire » ou « Commencer la formation » qui **quitte le site vers la plateforme** (en V0 : y compris « S'inscrire » de l'en-tête) | Toutes | `formation_slug` (si fiche ou test), `destination` (`fiche_plateforme` ou `catalogue_plateforme`) | Standard `Lead` | **Oui** |
| `clic_whatsapp` | Clic sur un lien WhatsApp (bouton flottant, boutons de page, pied) | Toutes | `formation_slug` (si fiche) | Standard `Contact` | **Oui** |
| `formulaire_envoye` | Confirmation de réussite de Web3Forms (pas au clic) | `/contact` | `formation_slug` (choix dans la liste, pas le texte libre) | Standard `Contact` avec `content_name: formulaire` | **Oui** |
| `clic_formation` | Clic sur une carte vers une fiche vitrine, **ou sur le nom d'une formation dans le pied de page** (décision de Marc, 16/12/2026, reportée en V11) | Accueil, catalogue, tarifs, blog ; pied de page (toutes les pages, `emplacement = pied`) | `formation_slug` (+ `destination` en V0) | Personnalisé `ClicFormation` | Non |
| `vue_formation` | Chargement d'une fiche vitrine | Fiches | `formation_slug` | Standard `ViewContent` (`content_ids: [slug]`) | Non |
| `clic_connexion` | Clic sur « Se connecter » | Toutes | — | Aucun (pas envoyé à Meta) | Non |
| `clic_partage_test` | Clic sur « Partager mon score sur WhatsApp » | `/test-gratuit` | `score` | Aucun | Non |
| `clic_langue` | Changement FR/EN | Toutes | `langue_cible` | Aucun | Non |

**En V0** (seules `/fr/`, `/fr/test-gratuit` et `/fr/politique-confidentialite` existent, voir `docs/arborescence.md`, section 3 bis) :
- Actifs : `clic_test`, `test_demarre`, `test_termine`, `clic_inscription`, `clic_whatsapp`, `clic_formation`, `clic_connexion`, `clic_partage_test`.
- « S'inscrire » de l'en-tête mène à la plateforme : il déclenche `clic_inscription` (`destination = catalogue_plateforme`, `emplacement = entete`). **En V1**, ce bouton mène à `/fr/formations` : frontend change son `data-track` en `clic_catalogue`. Le nombre de `clic_inscription` baissera donc mécaniquement au passage en V1 : ne pas y voir une chute de performance.
- `clic_formation` : les cartes **et les liens des formations du pied de page** (`emplacement = pied`) mènent à la fiche de la plateforme (`destination = fiche_plateforme`). Ce n'est pas un `clic_inscription`.
- Pas encore actifs (pages absentes) : `formulaire_envoye`, `vue_formation`, `clic_langue`.

Notes pour backend :
- `page_view` (GA4) et `PageView` (Pixel) partent automatiquement, **après consentement**.
- Marquer comme « événements clés » dans GA4 : `test_termine`, `clic_inscription`, `clic_whatsapp`, `formulaire_envoye`.
- `clic_inscription` mesure une **intention**. L'inscription réelle se fait sur la plateforme, qu'on ne modifie pas : elle n'est pas mesurable depuis la vitrine.
- Pour les publicités Meta : optimiser sur `Lead` (inscription) ou `Contact`, ou sur `TestTermine` une fois l'événement personnalisé enregistré dans Meta.
- Un clic WhatsApp ne prouve pas qu'un message a été envoyé. Isaac peut comparer avec les conversations reçues.

---

## 2. Mesurer l'objectif : 30 % des visiteurs venus des publicités passent le test

| Élément | Définition |
|---|---|
| **Dénominateur** | **Sessions** GA4 dont la page d'entrée est l'accueil (`/fr/` ou `/en/`) et dont le support (medium) est `paid_social` |
| **Numérateur** | Parmi ces sessions, celles qui contiennent l'événement `test_termine` |
| **Taux** | numérateur ÷ dénominateur, calculé par mois |
| **Suivi complémentaire** | Même calcul avec `test_demarre` : il montre où l'on perd les gens (avant ou pendant le quiz) |
| **Où le lire** | GA4, Explorations, **format libre** avec 2 segments de sessions. Pas l'exploration « Entonnoir » : elle compte des utilisateurs, pas des sessions |

**Étapes pour Isaac** (les libellés de GA4 peuvent varier légèrement, d'où les captures d'écran à envoyer à Marc au premier essai) :
1. GA4, menu **Explorer**, nouvelle exploration, technique **Format libre**.
2. Créer le segment « Pub vers accueil » : type **Segment de sessions**, conditions « Page de destination » **exactement** `/fr/` (ou `/en/`) ET « Support de la session » **exactement** `paid_social`. Le mot « exactement » est important : « contient `/fr/` » inclurait aussi `/fr/test-gratuit`.
3. Créer le segment « Pub vers accueil + test terminé » : mêmes conditions, ET l'événement `test_termine`.
4. Dans l'exploration : glisser les 2 segments dans « Segments comparés », ajouter la métrique **Sessions**, choisir la période.
5. Lire le nombre de sessions de chaque segment. Taux = sessions du 2e segment ÷ sessions du 1er. Noter les deux nombres et le taux chaque mois.

**Règle pratique pour décider** (décidé par Isaac, 15/12/2026) : ne pas conclure avant **100 sessions** dans le premier segment sur la période. À 100 sessions, un taux de 30 % mesuré peut en réalité se situer entre environ 21 % et 39 % (calcul statistique simple, ± 9 points). À 300 sessions, la marge tombe à environ ± 5 points. Lire le taux par mois, pas par semaine.

**Définition retenue** : « passent le test » = test terminé, pas seulement commencé (décidé par Isaac, 15/12/2026).

**Limite due aux cookies refusés**
- Un visiteur qui refuse n'est compté ni au numérateur ni au dénominateur : GA4 ne le voit pas.
- Le taux mesuré porte donc **uniquement sur les visiteurs qui acceptent**. Il peut être plus haut ou plus bas que le taux réel : on ne le sait pas.
- Ne pas contourner : aucune mesure avant accord (section 3).
- Contrôle de cohérence : comparer avec les « clics sur le lien » du gestionnaire de publicités Meta (compté par Meta, sans dépendre du consentement sur le site). Un taux calculé avec ce dénominateur sera un **minimum**.
- Option à étudier par backend (gratuite, sans cookie) : Cloudflare Web Analytics pour compter les visites totales de l'accueil. À vérifier : sa conformité avec les règles de la section 3 et la lecture des UTM.
- Un visiteur qui accepte les cookies sur une page suivante est rattaché à sa vraie page d'entrée grâce à la solution de la règle 9 ci-dessous. Elle a elle-même des limites.

---

## 3. Règles de consentement

1. **Aucun script GA4 ni Pixel n'est chargé avant un accord explicite.** Pas de requête vers Google ou Meta, pas de cookie de suivi.
2. La bannière propose « Accepter » et « Refuser » avec la **même visibilité**. Le silence ou la fermeture = refus.
3. Le choix est mémorisé (stockage local du navigateur) et modifiable à tout moment par « Gérer les cookies » dans le pied de page.
4. Si le visiteur refuse : aucun événement n'est envoyé. Le site fonctionne normalement.
5. **Aucune donnée personnelle dans les événements** : ni nom, ni téléphone, ni e-mail, ni texte du message ou réponse du quiz. `formation_slug`, `score`, `niveau` sont autorisés.
6. Le formulaire envoie ses données à Web3Forms uniquement ; l'événement `formulaire_envoye` ne contient aucun champ du formulaire.
7. GA4 : désactiver les signaux Google et la personnalisation publicitaire, conservation des données au minimum proposé. À régler par Isaac avec le guide de backend.
8. La politique de confidentialité (V25a pour la version FR, V25 pour la version EN) liste GA4, Meta Pixel, Web3Forms et Cloudflare. Décision d'Isaac : la version FR est en ligne dès la V0, avec un lien dans le pied de page et dans la bannière cookies (voir `docs/arborescence.md`, section 3 bis).
9. **Conserver l'origine de la visite sans suivre avant accord.**
   - *Problème* : un visiteur arrive sur l'accueil avec des UTM, ne répond pas à la bannière, change de page, puis accepte. GA4 démarre alors sur la page suivante : les UTM et la page d'entrée sont perdus.
   - *Solution proposée* : sur la première page, un petit script du site (sans GA4, sans Pixel, sans envoi vers l'extérieur) garde **en mémoire temporaire de l'onglet** (`sessionStorage`, effacé à la fermeture de l'onglet) seulement : l'adresse d'entrée (chemin + paramètres `utm_*`), et le site d'origine (referrer). Rien n'est stocké durablement. Aucun identifiant n'est créé.
   - *Si le visiteur accepte* : GA4 démarre, envoie d'abord un `page_view` avec l'adresse d'entrée et le referrer d'origine (`page_location`, `page_referrer`), puis le `page_view` de la page courante. La mémoire temporaire est ensuite effacée.
   - *Si le visiteur refuse* : la mémoire temporaire est effacée aussitôt, rien n'est envoyé.
   - *Bannière* : visible dès la première page, sans bloquer la lecture, pour que la plupart des choix se fassent sur la page d'entrée.
   - *À faire valider* : le stockage temporaire sans accord est la partie sensible. Cette solution suit la consigne de Marc (aucun envoi ni stockage persistant à des fins de suivi avant accord), mais sa conformité n'est pas garantie : à faire valider par un juriste avec les pages légales (V25a pour la confidentialité FR, V25 pour le reste).
   - *Limites restantes* : le visiteur qui ferme l'onglet avant de répondre est perdu ; un visiteur qui rouvre le site dans un nouvel onglet perd l'origine ; l'heure de la session est celle de l'acceptation, pas de l'arrivée ; Meta peut perdre l'identifiant de clic `fbclid` (le Pixel s'en sert pour rattacher la visite à la publicité) : à tester, ne pas l'ajouter à la mémoire temporaire sans décision de Marc.
   - *À vérifier par backend en V11* : (a) avant tout accord, aucune requête vers Google ou Meta et aucun cookie (outils du navigateur, onglet Réseau) ; (b) la mémoire temporaire ne contient que le chemin, les `utm_*` et le referrer ; (c) elle est effacée après le choix, accepté ou refusé ; (d) lien de pub avec UTM, puis accueil, page suivante, acceptation : dans DebugView, source/medium = facebook / paid_social et page d'entrée = accueil ; (e) avec un refus, aucun événement n'apparaît.

---

## 4. Convention UTM

| Paramètre | Règle | Valeurs |
|---|---|---|
| `utm_source` | Où est le lien | `facebook`, `instagram`, `tiktok`, `whatsapp` |
| `utm_medium` | Type de lien | `bio` (profil), `statut` (statut WhatsApp), `paid_social` (publicité payante) |
| `utm_campaign` | Nom de l'action, en minuscules, tirets | `lien-unique` (bios, durable), `statut-test-gratuit`, `pub-test-gratuit` |
| `utm_content` | Variante (optionnel) | `visuel-1`, `video-1`... |

Règles : minuscules, sans accent ni espace, tirets dans les noms. **Jamais d'UTM sur les liens internes** du site (ils écrasent l'origine réelle de la visite). Changer une valeur = nouvelle ligne dans le tableau ci-dessous.

### Liens prêts à copier (base provisoire)

Destination : accueil FR, qui pousse au test gratuit.

| Usage | Lien |
|---|---|
| Bio Facebook | `https://edigilearning.pages.dev/fr/?utm_source=facebook&utm_medium=bio&utm_campaign=lien-unique` |
| Bio Instagram | `https://edigilearning.pages.dev/fr/?utm_source=instagram&utm_medium=bio&utm_campaign=lien-unique` |
| Bio TikTok | `https://edigilearning.pages.dev/fr/?utm_source=tiktok&utm_medium=bio&utm_campaign=lien-unique` |
| Statut WhatsApp | `https://edigilearning.pages.dev/fr/?utm_source=whatsapp&utm_medium=statut&utm_campaign=statut-test-gratuit` |
| Pub Facebook | `https://edigilearning.pages.dev/fr/?utm_source=facebook&utm_medium=paid_social&utm_campaign=pub-test-gratuit&utm_content=visuel-1` |
| Pub Instagram | `https://edigilearning.pages.dev/fr/?utm_source=instagram&utm_medium=paid_social&utm_campaign=pub-test-gratuit&utm_content=visuel-1` |

Public anglophone ou diaspora : remplacer `/fr/` par `/en/`, et `pub-test-gratuit` par `pub-test-gratuit-en`.
Pour une nouvelle pub, changer `utm_content` (`visuel-2`, `video-1`...).

### Points techniques (pour backend et devops)
- La redirection `/` vers `/fr/` et toute redirection de langue **doivent conserver la chaîne `?utm_...`**. À tester en V12.
- Les pubs ciblent l'accueil : c'est lui qui sert de dénominateur à l'objectif de 30 %.

### Changement futur de domaine (`edigilearning.com`)
- Seule la base change : `https://edigilearning.pages.dev` devient `https://edigilearning.com`. Les paramètres restent identiques, donc les rapports GA4 restent comparables.
- Conserver l'ancien domaine actif avec une redirection vers le nouveau (paramètres conservés) : les bios et pubs déjà publiées continuent de marcher.
- Mettre à jour : flux de données GA4, domaine du Pixel, Search Console, canonical et sitemap (backend), liens des bios et pubs (Isaac).
- Le kit de lancement (V33) répétera ces liens avec la nouvelle base. Garder la base dans une seule ligne de ce document.

---

## 5. Ce qu'Isaac doit fournir

| Élément | Comment | Quand |
|---|---|---|
| Identifiant de mesure GA4 (format `G-XXXXXXXXXX`) | Créer une propriété GA4 gratuite, flux web, URL `https://edigilearning.pages.dev` | Avant V11 |
| Identifiant du Pixel Meta (suite de chiffres) | Créer le Pixel dans le gestionnaire d'événements Meta Business | Avant V11 |
| Captures d'écran de **DebugView** (GA4) et de l'outil **de test des événements** (Meta) pendant les essais | Isaac partage des captures. Aucun mot de passe, aucun accès au compte : les agents sont des IA sans compte | V11, V12 |
| Nom légal de l'éditeur, adresse, e-mail de contact, pour rédiger la politique de confidentialité FR (en ligne dès la V0) | Message à Marc | Avant la V0 |
| Liens de ses profils Facebook, Instagram, TikTok | Pour y coller les liens UTM | V33 |

**Ne jamais** copier un mot de passe ni un jeton privé dans le dépôt. Les identifiants GA4 et Pixel sont publics par nature, mais restent dans `.env` (non versionné).
À vérifier : la vérification de domaine Meta peut exiger un domaine propre. Si elle est bloquée sur `pages.dev`, les publicités fonctionnent quand même, avec des options de mesure limitées.

---

## 6. Précisions techniques (V11)

Mise en œuvre : `src/scripts/suivi.ts` (script), `src/components/BanniereCookies.astro` (bannière), `src/config/mesure.ts` et `src/config/consentement.ts` (réglages).

- **Identifiants** : variables `PUBLIC_GA4_ID` (format `G-` + 6 à 14 lettres majuscules ou chiffres) et `PUBLIC_META_PIXEL_ID` (10 à 20 chiffres), lues au build. Format faux : le build échoue. Aucun identifiant : ni script, ni bannière, ni stockage, ni « Gérer les cookies ». Un seul identifiant : seul cet outil est chargé.
- **Choix** : `localStorage`, clé `edigi_consentement`, contenu `{choix, date, version, outils}`. Valable 6 mois. Redemandé si la version (`VERSION_MESURE`) ou la liste des outils actifs change. Une date dans le futur est refusée.
- **Origine de la visite** : `sessionStorage`, clé `edigi_origine`, contenu `{chemin, utm, referrer}`. Le referrer est gardé sans ses paramètres, et seulement s'il vient d'un autre site. Jamais `fbclid`. Effacée dès le choix. Rien n'est noté si un choix valable existe déjà.
- **Page d'entrée = page courante** (même chemin) : un seul `page_view`, celui de l'entrée, avec `page_location` (chemin et `utm_*`) et `page_referrer` d'origine. Limite : un visiteur qui revient plus tard sur ce même chemin dans l'onglet ne reçoit pas de `page_view` courant en plus.
- **GA4** : `send_page_view: false` (les `page_view` sont envoyés à la main), `allow_google_signals: false`, `allow_ad_personalization_signals: false`, consentement publicitaire refusé (`ad_storage`, `ad_user_data`, `ad_personalization`), cookie `_ga` limité à 180 jours. **La mesure améliorée doit être désactivée dans la console GA4** (flux de données) : le code ne peut pas le garantir, et activée elle envoie des événements hors plan (défilement, liens sortants avec leur adresse). Les clics sont envoyés avec `transport_type: beacon` pour survivre au changement de page.
- **Pixel** : `autoConfig` désactivé (ni correspondance avancée automatique, ni détection automatique des boutons). Les événements du tableau de la section 1 sont les seuls envoyés ; « Aucun » = rien n'est envoyé à Meta.
- **Paramètres** : un événement n'emporte que `langue`, `type_page`, `emplacement` et les paramètres que le tableau lui attribue (`formation_slug`, `destination`, `score`, `niveau`, `langue_cible`). Toute valeur de texte hors de la forme `[a-z0-9_-]` (60 signes au plus) est écartée : aucun texte libre ne peut partir.
- **Avant l'accord** : un événement est jeté, jamais mis en file d'attente. Aucune règle du plan n'impose de les conserver.
- **Retrait de l'accord** : envois coupés (`ga-disable`), cookies `_ga*`, `_gid`, `_gat*`, `_gcl_*`, `_fbp`, `_fbc` supprimés, page rechargée si les outils étaient déjà chargés.
- **Événements émis par le site** : tout `data-track` (clic, y compris clic du milieu et Ctrl + clic) et le `CustomEvent` `edigi:suivi` (quiz ; `formulaire_envoye` en V16, avec `parametres: { formation_slug }`). `vue_formation` part au chargement d'une page dont `<body data-type-page="fiche" data-formation-slug="...">`.
- **Essai** : `?edigi_debug=1` dans l'adresse active le mode DebugView de GA4 pour cette seule page.
- **Domaines à autoriser** si une Content-Security-Policy est ajoutée (devops) : `googletagmanager.com`, `google-analytics.com`, `analytics.google.com`, `connect.facebook.net`, `facebook.com`.
