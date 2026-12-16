# Plan du projet : site vitrine E-digi Learning

Statuts : **À faire** · **En cours** · **À valider** · **À corriger** · **Validé**
Mise à jour par Marc (chef de projet) après chaque `/revue-livrable`.

## Jalons
| Jalon | Date cible | Statut |
|---|---|---|
| J1 : comptes gratuits créés, squelette en ligne, design system | 22/12/2026 | À faire |
| J2 : maquettes accueil + fiche formation validées par Isaac | 23/12/2026 | Validé (16/12/2026) |
| J3 : **V0 en ligne** sur edigilearning.pages.dev (accueil FR, test gratuit, WhatsApp, suivi) | 30/12/2026 | À faire |
| J4 : bilingue, contenus éditables, toutes les pages créées | 19/01/2027 | À faire |
| J5 : **V1 en ligne après recette** | 26/01/2027 (marge : 02/02) | À faire |

## Tâches
| # | Tâche | Agent | Prio | Dépend de | Durée | Livrable | Statut |
|---|---|---|---|---|---|---|---|
| **Phase 0 : Cadrage (16→22/12)** ||||||||
| V01 | Créer le projet Astro (squelette, structure de dossiers, `tokens.css` vide) | frontend | P1 | — | 0,5 j | `npm run build` OK | Validé |
| V02 | Guide pour créer les comptes GitHub et Cloudflare, `.gitignore`, `_headers` ; relier le dépôt à Cloudflare Pages | devops | P1 | V01 | 0,5 j | `docs/guides/publication.md`, squelette en ligne | À faire |
| V03 | Arborescence, mots-clés FR/EN, plan de suivi, liens UTM | contenu-marketing | P1 | — | 1 j | `docs/arborescence.md`, `docs/plan-suivi.md` | Validé |
| V04 | Inventaire des contenus : ce qui existe (`docs/source-plateforme/`) et ce qu'Isaac doit fournir | contenu-marketing | P1 | — | 0,5 j | `docs/contenus-a-fournir.md` | À faire |
| V05 | Design system repris de la plateforme | design-uiux | P1 | V01 | 0,5 j | `src/styles/tokens.css` | Validé |
| **Phase 1 : Maquettes (→23/12)** ||||||||
| V06 | Maquette de l'accueil, mobile 360 px et ordinateur | design-uiux | P1 | V03, V05 | 1,5 j | `maquettes/accueil.html` | Validé |
| V07 | Maquette de la fiche formation, mobile et ordinateur | design-uiux | P1 | V06 | 1 j | `maquettes/fiche-formation.html` | Validé |
| — | **Validation écrite des maquettes par Isaac** | Isaac | — | V06, V07 | — | Message « maquettes validées » | Validé |
| **Phase 2 : V0 (→30/12)** ||||||||
| V08 | Layout, en-tête, menu mobile, pied de page, bouton WhatsApp flottant, boutons d'action | frontend | P1 | validation | 1,5 j | Composants | À valider |
| V25a | Politique de confidentialité FR (modèle, à faire valider par un juriste), sortie de V25 | contenu-marketing | P1 | V03 | 0,5 j | Texte FR dans `src/content/` | À faire |
| V09 | Page d'accueil FR et page politique de confidentialité FR | frontend | P1 | V08, V25a | 1,5 j | `/fr/`, `/fr/politique-confidentialite` | À faire |
| V10 | Page `/fr/test-gratuit` : quiz repris de la plateforme | frontend | P1 | V08 | 1 j | Quiz fonctionnel | À faire |
| V11 | Bannière cookies, GA4 et Meta Pixel après consentement, événements | backend | P1 | V03, V08 | 1 j | Événements visibles en mode débogage | À faire |
| V12 | Recette de la V0 et mesure PageSpeed | qa-tests | P1 | V09–V11 | 0,5 j | `docs/qa/rapport-v0.md` | À faire |
| V13 | Publication de la V0 | devops | P1 | V12 | 0,5 j | **V0 en ligne** | À faire |
| **Phase 3 : Socle et pages (S3→S4)** ||||||||
| V14 | Bilingue `/fr` et `/en`, hreflang, sélecteur de langue | backend | P1 | V13 | 1,5 j | Deux URL par page | À faire |
| V15 | Collections de contenus (formations, témoignages, chiffres, blog, pages) et `.pages.yml` | backend | P1 | V14 | 2 j | Contenus modifiables dans Pages CMS | À faire |
| V16 | Formulaire de contact Web3Forms, anti-spam, confirmation | backend | P1 | V08 | 0,5 j | Formulaire testé | À faire |
| V17 | sitemap, robots.txt, canonical, Open Graph, schema (Organization, Course, FAQPage), 404 | backend | P1 | V14 | 1 j | Résultats enrichis valides | À faire |
| V18 | Maquettes : Accompagnement, Tarifs, À propos, Contact, Blog | design-uiux | P1 | V06 | 2,5 j | `maquettes/*.html` | À faire |
| V19 | Catalogue et gabarit de fiche formation | frontend | P1 | V07, V15 | 2 j | `/fr/formations/...` | À faire |
| V20 | Pages Accompagnement, Tarifs, À propos, Contact | frontend | P1 | V18, V16 | 2,5 j | 4 pages | À faire |
| V21 | Blog (liste et article) et pages légales | frontend | P1 | V15, V25 | 1,5 j | Pages en ligne | À faire |
| V22 | Optimisation de la performance | frontend | P1 | V19–V21 | 1 j | PageSpeed mobile ≥ 85 | À faire |
| **Phase 4 : Contenus (en continu)** ||||||||
| V23 | Textes FR de toutes les pages (à partir des textes existants) | contenu-marketing | P1 | V03, V04 | 3 j | `src/content/` FR | À faire |
| V24 | Fiches formations FR (objectifs, public, prérequis, FAQ) | contenu-marketing | P1 | V23 | 1,5 j | 4 fiches | À faire |
| V25 | Modèles de mentions légales et CGV, à faire valider par un juriste (confidentialité : V25a) | contenu-marketing | P1 | — | 0,5 j | 2 pages | À faire |
| V26 | Titres et méta-descriptions FR et EN | contenu-marketing | P1 | V23 | 1 j | `docs/meta.md` | À faire |
| V27 | 3 articles de blog | contenu-marketing | P2 | V03 | 3 j | 3 articles | À faire |
| V28 | Contenus EN (à partir des traductions d'Isaac et des textes EN existants) | contenu-marketing | P1 | V14, V23 | 2 j | Site EN complet | À faire |
| **Phase 5 : Recette et lancement** ||||||||
| V29 | Recette complète, avec la checklist téléphone pour Isaac | qa-tests | P1 | V19–V28 | 3 j | `docs/qa/rapport-v1.md` | À faire |
| V30 | Corrections | frontend | P1 | V29 | 2 j | Bugs bloquants à zéro | À faire |
| V31 | Publication de la V1, Search Console | devops | P1 | V30 | 0,5 j | **V1 en ligne** | À faire |
| V32 | Guide Pages CMS, formation d'1 h, Google Business Profile | contenu-marketing | P1 | V31 | 1,5 j | Isaac modifie seul un texte, un prix, une formation | À faire |
| V33 | Kit de lancement (bios, posts, liens UTM des publicités) | contenu-marketing | P2 | V31 | 1 j | Kit prêt | À faire |

## Plus tard (avec un budget)
- Domaine `edigilearning.com` (environ 6 000 à 9 000 FCFA par an) : à acheter avant la V1 si possible, puis branchement par `devops`.
- E-mails pro, relecture juridique, Pixel sur la plateforme.
