# Arborescence du site vitrine E-digi Learning

Tâche V03 · rédigé le 15/12/2026 · Statut : corrections faites (16/12/2026), à valider par Marc, puis par Isaac.
Public de ce document : agent design (V06), frontend, backend, Isaac.

**Légende**
- `PLAT` = `https://edigi-learning.lovable.app` (plateforme, jamais modifiée).
- `HYP` = hypothèse non confirmée par Isaac.
- Mots-clés : **aucun volume de recherche n'a été mesuré**. Ce sont des choix éditoriaux à vérifier dans Search Console après la mise en ligne (V31).
- Un seul bouton principal par écran. Les autres boutons sont secondaires (contour ou lien).

---

## 1. Tableau des pages

### 1.1 Pages principales (8 pages du cahier des charges + test gratuit)

| Page | URL FR | URL EN | Rôle | Cible | Mot-clé principal FR / EN | Mots-clés secondaires FR / EN | CTA principal → destination |
|---|---|---|---|---|---|---|---|
| Accueil | `/fr/` | `/en/` | Présenter l'école, pousser vers le test | Tous | formation marketing digital Cameroun / digital marketing training Cameroon | école digitale en ligne, formation en ligne Afrique francophone / online digital school, online courses Africa | « Faire le test gratuit » → `/fr/test-gratuit` |
| Formations (catalogue, filtres thème, niveau, durée) | `/fr/formations` | `/en/courses` | Comparer les 4 formations | Étudiants, entrepreneurs, salariés | formation en ligne marketing digital Douala / online digital marketing courses Douala | formations community management, formation IA / community management courses, AI courses | « Voir la formation » (cartes) → fiche vitrine. Fin de page : « Nous écrire sur WhatsApp » → WhatsApp |
| Test gratuit | `/fr/test-gratuit` | `/en/free-test` | Quiz de 8 questions, niveau | Débutants, publicités | test marketing digital gratuit / free digital marketing quiz | tester son niveau marketing digital / test your digital marketing level | « Voir mon résultat », puis « Commencer la formation » → fiche PLAT `intro-marketing-digital` |
| Accompagnement personnalisé | `/fr/accompagnement` | `/en/personalized-support` | Parcours en 7 phases | Entrepreneurs, entreprises | accompagnement marketing digital personnalisé / personalized digital marketing support | audit digital, stratégie digitale / digital audit, digital strategy | « Parler à un conseiller » → WhatsApp |
| À propos | `/fr/a-propos` | `/en/about` | Fondateur, mission, preuves | Tous | école digitale en ligne Cameroun / online digital school Cameroon | Isaac Nginya Njoh, certifié D-CLIC / founder certified D-CLIC | « Faire le test gratuit » → `/fr/test-gratuit` |
| Tarifs | `/fr/tarifs` | `/en/pricing` | Prix, paiement, ce qui est inclus | Tous | prix formation marketing digital Cameroun / digital marketing course price Cameroon | formation paiement MTN MoMo Orange Money / course pay MTN MoMo Orange Money | « S'inscrire » → catalogue PLAT `/courses` |
| Blog / Ressources | `/fr/blog` | `/en/blog` | Attirer par le référencement | Tous | blog marketing digital Afrique / digital marketing blog Africa | conseils community manager, réseaux sociaux / social media tips | « Faire le test gratuit » → `/fr/test-gratuit` |
| Article de blog (gabarit) | `/fr/blog/<slug-article>` | `/en/blog/<slug-article>` | Un article = un sujet | Selon article | Un mot-clé par article, fixé en V27 | Fixés en V27 | « Faire le test gratuit » → `/fr/test-gratuit` |
| Contact | `/fr/contact` | `/en/contact` | Formulaire + WhatsApp | Tous, entreprises | contacter E-digi Learning / contact E-digi Learning | formation marketing digital entreprise / digital marketing training for companies | « Envoyer le message » (formulaire). Secondaire : WhatsApp |

Formulaire de contact : nom, téléphone/WhatsApp, e-mail, formation qui intéresse, message.

### 1.2 Fiches formations (une ligne par formation publiée)

Slugs identiques à la plateforme dans les deux langues. Dossier : `formations` en FR, `courses` en EN (HYP : à confirmer par backend en V14).
CTA principal de chaque fiche : **« S'inscrire »** → fiche PLAT de la même formation (décision d'Isaac, 15/12/2026). Deux boutons secondaires : « Faire le test gratuit » → `/fr/test-gratuit` (EN : `/en/free-test`), suivi par `clic_test` (`emplacement = fiche`), et « Poser une question sur WhatsApp ». « S'inscrire » reste le seul bouton principal.

| Formation | URL FR | URL EN | Mot-clé principal FR / EN | Mots-clés secondaires FR / EN | Destination « S'inscrire » |
|---|---|---|---|---|---|
| Introduction au Marketing Digital (débutant, 12 h, gratuit) | `/fr/formations/intro-marketing-digital` | `/en/courses/intro-marketing-digital` | cours marketing digital gratuit / free digital marketing course | marketing digital pour débutant / digital marketing for beginners | `PLAT/courses/intro-marketing-digital` |
| Social Media Management (intermédiaire, 20 h, 25 000 FCFA) | `/fr/formations/social-media-management` | `/en/courses/social-media-management` | formation social media management / social media management course | gérer les réseaux sociaux, Facebook Instagram Ads / manage social media, Facebook Instagram Ads | `PLAT/courses/social-media-management` |
| Community Management Pro (intermédiaire, 40 h, 25 000 FCFA) | `/fr/formations/community-management-pro` | `/en/courses/community-management-pro` | formation community manager en ligne / online community manager training | devenir community manager, certificat / become a community manager, certificate | `PLAT/courses/community-management-pro` |
| IA Mastery Program (débutant, 64 h, 25 000 FCFA) | `/fr/formations/ia-mastery-program` | `/en/courses/ia-mastery-program` | formation intelligence artificielle marketing / AI training for marketing | agents IA, automatisation, créer du contenu avec l'IA / AI agents, automation, AI content | `PLAT/courses/ia-mastery-program` |

`seo-referencement` est en brouillon sur la plateforme : **aucune page, aucun lien, aucune carte**.

### 1.3 Pages légales et technique

| Page | URL FR | URL EN | Mot-clé principal FR / EN | CTA final → destination |
|---|---|---|---|---|
| Mentions légales | `/fr/mentions-legales` | `/en/legal-notice` | mentions légales E-digi Learning / E-digi Learning legal notice | « Une question ? Écrivez-nous » → WhatsApp |
| Politique de confidentialité (FR en ligne dès la V0, EN en V1) | `/fr/politique-confidentialite` | `/en/privacy-policy` | politique de confidentialité E-digi Learning / E-digi Learning privacy policy | idem |
| CGV | `/fr/cgv` | `/en/terms` | CGV E-digi Learning / E-digi Learning terms of sale | idem |
| 404 personnalisée | `/404` (fichier unique, texte FR et EN) | idem | aucun (page `noindex`) | « Retour à l'accueil » → `/fr/` ou `/en/` selon la langue ; secondaire : test gratuit |

Les pages légales sont indexables mais n'ont pas d'objectif de référencement. Textes en V25 (confidentialité FR : V25a), « À faire valider par un juriste ».

### 1.4 Contrôles de cohérence
- 8 pages du cahier des charges : Accueil, Formations, Fiche (4 lignes), Accompagnement, À propos, Tarifs, Blog, Contact. Plus 3 pages légales, la 404 et le test gratuit. Aucune oubliée.
- Aucun mot-clé principal en double. Accueil (marque + pays) et Formations (ville) visent deux requêtes distinctes.
- Racine `/` : redirection vers `/fr/` **en conservant les paramètres UTM** (voir `docs/plan-suivi.md`).
- Hors périmètre (« souhaitable seulement ») : newsletter, pages d'atterrissage par campagne.

---

## 2. Menu et pied de page

### En-tête fixe (toutes les pages)
| Élément | Libellé FR / EN | Destination | Style |
|---|---|---|---|
| Logo | E-digi Learning | `/fr/` ou `/en/` | — |
| Menu | Accueil · Formations · À propos · Tarifs · Blog · Contact / Home · Courses · About · Pricing · Blog · Contact | pages vitrine | liens |
| Langue | FR / EN | même page dans l'autre langue | lien |
| Se connecter | Se connecter / Log in | `PLAT/auth` | lien discret (`data-track="clic_connexion"`) |
| S'inscrire | S'inscrire / Sign up | V0 : `PLAT/courses` ; V1 : `/fr/formations` (EN `/en/courses`) | **secondaire** (contour doré) |

Sur mobile : menu replié (bouton burger), « S'inscrire » en bas du menu. Le bouton principal de l'écran est celui de la page, jamais celui de l'en-tête.
Décision d'Isaac : le menu compte les six entrées du cahier des charges, sans « Accompagnement » ni « Test gratuit ». Test gratuit : bannière, section 9 de l'accueil et pied de page. Accompagnement : lien texte de la section 4 de l'accueil (V1) et pied de page (V1).

### Pied de page
| Colonne | Contenu |
|---|---|
| Formations | Les 4 fiches vitrine, « Voir toutes les formations » |
| E-digi Learning | À propos, Accompagnement, Tarifs, Blog, Test gratuit, Contact |
| Informations | Mentions légales, Confidentialité, CGV, « Gérer les cookies » |
| Nous joindre | WhatsApp +237 682 830 316, Douala (Cameroun), e-mail `[À FOURNIR PAR ISAAC : e-mail de contact]`, réseaux `[À FOURNIR PAR ISAAC : URL Facebook, Instagram, TikTok]` |
| Marque | « La meilleure école digitale en ligne » / "The best online digital school" |

Bouton WhatsApp flottant sur toutes les pages (message selon la page, section 4).

---

## 3. Accueil : ordre des sections

Source = `docs/source-plateforme/textes-plateforme.md` (« textes ») ou `quiz.json`.

| # | Section | But | Source du texte | CTA de la section |
|---|---|---|---|---|
| 1 | En-tête fixe | Naviguer, se connecter | Section 2 de ce document | Secondaire : S'inscrire (catalogue PLAT en V0, `/fr/formations` en V1) |
| 2 | Bannière | Dire en une phrase ce qu'on apprend et pousser au test | Textes, « Bannière » : titre, sous-titre, texte animé. Boutons : « Faites le test gratuit » (existe), « S'inscrire maintenant » (existe), « Voir les formations » (nouveau) | **Principal : Faire le test gratuit** → `/fr/test-gratuit`. Secondaires : Voir les formations → `/fr/formations` ; S'inscrire → `PLAT/courses`, en lien texte |
| 3 | Bandeau de confiance | Rassurer en 4 preuves | Textes, « Bandeau de confiance » (D-CLIC OIF, Prix du Génie Digital 2025, 3 sessions en direct, MTN MoMo et Orange Money) | Aucun |
| 4 | Pourquoi nous choisir | 4 à 6 atouts | Textes, « Pourquoi choisir » : 4 atouts détaillés. Option : 2 atouts courts (Accessible partout, Formation pratique). | Deux liens texte secondaires (V1 seulement, voir section 3 bis) : « Voir les tarifs » → `/fr/tarifs` ; « Découvrir l'accompagnement personnalisé » → `/fr/accompagnement`. Aucun bouton. |
| 5 | Formations phares | Montrer les 4 formations | Titres, niveaux, durées, prix : `CLAUDE.md`. Accroche : seule IA Mastery en a une. 3 accroches `[À FOURNIR PAR ISAAC ou à proposer pour validation]` | Carte → fiche vitrine (secondaire) |
| 6 | Comment ça marche | Lever le doute sur la démarche | Textes : Inscription, Paiement, Formation, Certificat (+ « Ce que comprend chaque module ») | Lien texte : « S'inscrire » → `PLAT/courses` |
| 7 | Témoignages réels | Preuve sociale | **Aucun témoignage utilisable** (un seul avis anonyme). `[À FOURNIR PAR ISAAC : témoignages réels avec nom, formation suivie, accord écrit]`. **Section masquée tant qu'il n'y en a pas.** | Aucun |
| 8 | Chiffres clés | Résumer l'offre | Seulement des faits vérifiés : 4 formations, dont 1 gratuite, 25 000 FCFA par module payant, 3 sessions en direct par semaine, 2 h par séance. Aucun nombre d'apprenants tant qu'Isaac ne le fournit pas : `[À FOURNIR PAR ISAAC : nombre d'apprenants, s'il veut l'afficher]` | Aucun |
| 9 | Test gratuit et FAQ courte | Dernier appel à l'action | Titre : `quiz.json` (« Testez votre niveau en marketing digital »). FAQ : 3 à 5 questions des textes (payer, code d'accès, cours en direct, téléphone, durée d'accès) | **Principal : Faire le test gratuit** (même action que la bannière). Secondaire : WhatsApp |
| 10 | Pied de page | Navigation, légal, contact | Section 2 | WhatsApp |

---

## 3 bis. Liens en V0 (30/12) et en V1

En V0, seules trois pages existent : `/fr/`, `/fr/test-gratuit` et `/fr/politique-confidentialite`. **Aucun lien de la V0 ne doit mener à une 404.** Règle : une page absente = lien masqué ou destination provisoire. Frontend prévoit les ancres `#formations` (section 5 de l'accueil) et `#pourquoi` (section 4). Passage en V1 : le lien « V1 » remplace le lien « V0 » et les liens masqués réapparaissent.

| Lien | V0 | V1 |
|---|---|---|
| Logo | `/fr/` | `/fr/` |
| Menu : Accueil | `/fr/` | `/fr/` |
| Menu : Formations | Ancre `/fr/#formations` | `/fr/formations` |
| Menu : À propos | Masqué | `/fr/a-propos` |
| Menu : Tarifs | Masqué | `/fr/tarifs` |
| Menu : Blog | Masqué | `/fr/blog` |
| Menu : Contact | WhatsApp (message « Accueil ») | `/fr/contact` |
| Sélecteur FR/EN | Masqué (pas de pages EN) | Visible, même page dans l'autre langue |
| Se connecter | `PLAT/auth` | `PLAT/auth` |
| S'inscrire (en-tête, confirmé par Isaac) | `PLAT/courses` | `/fr/formations` (EN : `/en/courses`), lien interne |
| S'inscrire (bannière, « Comment ça marche », Tarifs) | `PLAT/courses` | `PLAT/courses` |
| Bannière : Faire le test gratuit | `/fr/test-gratuit` | `/fr/test-gratuit` |
| Bannière : Voir les formations | Ancre `/fr/#formations` | `/fr/formations` |
| Cartes formations (section 5) | Fiche PLAT `PLAT/courses/<slug>` | Fiche vitrine `/fr/formations/<slug>` |
| Section 4 : « Voir les tarifs » | Masqué | `/fr/tarifs` |
| Section 4 : « Découvrir l'accompagnement personnalisé » | Masqué | `/fr/accompagnement` |
| Section 9 : Faire le test gratuit, WhatsApp | `/fr/test-gratuit`, WhatsApp | idem |
| Pied de page : 4 formations | Fiches PLAT | Fiches vitrine |
| Pied de page : Voir toutes les formations | Ancre `/fr/#formations` | `/fr/formations` |
| Pied de page : À propos, Accompagnement, Tarifs, Blog | Masqués | Pages vitrine |
| Pied de page : Test gratuit | `/fr/test-gratuit` | `/fr/test-gratuit` |
| Pied de page : Contact | WhatsApp | `/fr/contact` |
| Pied de page : Mentions légales, CGV | Masqués | Pages légales (V25) |
| Pied de page : Confidentialité | `/fr/politique-confidentialite` | `/fr/politique-confidentialite` |
| Bannière cookies : « En savoir plus » | `/fr/politique-confidentialite` | idem |
| Pied de page : Gérer les cookies | Rouvre la bannière | idem |
| Bouton WhatsApp flottant | WhatsApp | WhatsApp |
| Fiche formation : « Faire le test gratuit » (secondaire) | Sans objet (fiches vitrine absentes) | `/fr/test-gratuit` |
| Test gratuit : « Commencer la formation » | `PLAT/courses/intro-marketing-digital` | idem |
| Test gratuit : partage du score | WhatsApp (message `quiz.json`) | idem |

**Politique de confidentialité et V0** : décision d'Isaac, la version FR (`/fr/politique-confidentialite`) est en ligne dès la V0. Lien dans le pied de page et dans la bannière cookies. La rédaction relève de V25a (confidentialité FR seule). La version EN suit en V1.

---

## 4. Messages WhatsApp préremplis

Lien : `https://wa.me/237682830316?text=<message encodé>`. Le code encode le texte. `{formation}` = titre de la fiche. Aucun message ne contient de donnée personnelle.

| Type de page | FR | EN |
|---|---|---|
| Accueil / défaut (légales, 404) | Bonjour, je souhaite avoir des informations sur les formations E-digi Learning. | Hello, I would like some information about E-digi Learning courses. |
| Catalogue | Bonjour, pouvez-vous m'aider à choisir une formation ? | Hello, can you help me choose a course? |
| Fiche formation | Bonjour, je suis intéressé(e) par la formation « {formation} ». Pouvez-vous m'aider pour l'inscription ? | Hello, I am interested in the "{formation}" course. Can you help me enrol? |
| Test gratuit (après résultat) | Bonjour, j'ai fait le test gratuit et je voudrais savoir quelle formation choisir. | Hello, I took the free test and would like to know which course to choose. |
| Accompagnement | Bonjour, je souhaite en savoir plus sur l'accompagnement personnalisé. | Hello, I would like to know more about the personalized support. |
| Tarifs | Bonjour, j'ai une question sur les tarifs et le paiement (MTN MoMo / Orange Money). | Hello, I have a question about pricing and payment (MTN MoMo / Orange Money). |
| À propos | Bonjour, je voudrais échanger avec l'équipe E-digi Learning. | Hello, I would like to talk to the E-digi Learning team. |
| Blog / article | Bonjour, j'ai lu votre article et j'aimerais en savoir plus sur vos formations. | Hello, I read your article and would like to know more about your courses. |
| Contact | Bonjour, j'ai une question. | Hello, I have a question. |
| Entreprise (lien « Vous êtes une entreprise ? » sur Contact et Accompagnement) | Bonjour, je représente une entreprise et je souhaite une formation pour mon équipe. | Hello, I represent a company and would like training for my team. |

Le partage du score depuis le quiz utilise le message de `quiz.json` (`shareMessage`), sans le modifier.

---

## 5. À valider / à fournir

**Décisions confirmées par Isaac**
1. « S'inscrire » de l'en-tête : catalogue de la plateforme en V0, puis catalogue de la vitrine en V1 (`/fr/formations`, EN `/en/courses`). En V1 ce clic est interne : il ne compte plus comme conversion (événement `clic_catalogue`, voir `docs/plan-suivi.md`).
2. Menu : les six entrées du cahier des charges (Accueil, Formations, À propos, Tarifs, Blog, Contact), sans Test gratuit ni Accompagnement.
3. Politique de confidentialité FR en ligne dès la V0, avec un lien dans le pied de page et dans la bannière cookies. Elle n'est pas masquée en V0.
4. « S'inscrire » sur une fiche formation mène à la fiche PLAT de la formation (Isaac, 15/12/2026).
5. « S'inscrire » de la bannière, de Tarifs et de « Comment ça marche » mène au catalogue PLAT `/courses` (Isaac, 15/12/2026).
6. « Passer le test » = test terminé (`test_termine`) ; taux lu à partir de 100 sessions publicitaires (Isaac, 15/12/2026).

**Hypothèses non confirmées**
1. Dossier EN `/en/courses/...` et pages EN traduites (`/en/pricing`, `/en/about`...). Backend peut ajuster en V14, avec des redirections si besoin.
2. Mots-clés choisis sans mesure de volume.

**À fournir par Isaac**
- Les 7 phases de l'accompagnement : `[À FOURNIR PAR ISAAC : nom et contenu des 7 phases, public visé, tarif ou « sur devis »]`.
- Accroches des 3 formations sans accroche.
- Témoignages réels, avec accord écrit.
- E-mail de contact, URL des réseaux sociaux.
- Faut-il une page dédiée aux entreprises ? Pour l'instant : un lien WhatsApp et le formulaire.
- Politique de confidentialité en V0 : `[À FOURNIR PAR ISAAC : nom légal de l'éditeur, adresse, e-mail de contact]` pour la rédiger (V25a). Le texte reste « À faire valider par un juriste ».
