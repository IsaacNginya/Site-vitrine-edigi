# Journal des décisions et hypothèses

| Date | Décision / hypothèse | Pourquoi | Statut |
|---|---|---|---|
| 15/12/2026 | Le site vitrine est un projet **séparé** de la plateforme, qui n'est jamais modifiée | Choix d'Isaac : aucun risque pour les apprenants | Décidé |
| 15/12/2026 | Budget 0 FCFA : Astro + Cloudflare Pages + Pages CMS + Web3Forms + GA4/Pixel | Aucun achat possible pour l'instant | Décidé |
| 15/12/2026 | Adresse provisoire `edigilearning.pages.dev`, domaine `.com` à acheter dès que possible | Budget | Décidé |
| 15/12/2026 | Travail dans VS Code avec Claude Code et 6 sous-agents | Choix d'Isaac | Décidé |
| 15/12/2026 | Le test gratuit est recopié dans la vitrine (`/test-gratuit`) pour pouvoir le suivre | La plateforme n'est pas modifiée | Décidé |
| 15/12/2026 | « S'inscrire » mène à la fiche formation de la plateforme (il n'y a pas d'inscription libre) | Le parcours actuel passe par la demande sur la fiche, puis WhatsApp | Décidé (Isaac, 15/12/2026) |
| 15/12/2026 | Les prix sont saisis dans la vitrine (Pages CMS) et doivent rester alignés sur la plateforme | Site statique, pas de lecture en direct | Décidé |
| 15/12/2026 | Pages légales rédigées à partir de modèles, à faire valider par un juriste plus tard | Budget | Risque accepté |
| 15/12/2026 | « S'inscrire » dans l'en-tête mène au catalogue de la plateforme en V0, puis à `/fr/formations` en V1 | Le catalogue de la vitrine n'existe pas encore en V0 ; ensuite, le visiteur compare les offres avant de partir | Décidé (Isaac) |
| 15/12/2026 | Menu à six entrées : Accueil, Formations, À propos, Tarifs, Blog, Contact | Conforme au cahier des charges ; le test gratuit a déjà le bouton principal de l'accueil | Décidé (Isaac) |
| 15/12/2026 | Politique de confidentialité FR en ligne dès la V0 (tâche V25a, sortie de V25) | GA4 et Meta Pixel sont actifs dès la V0 | Décidé (Isaac) |
| 15/12/2026 | Arborescence et plan de suivi validés (V03) : `docs/arborescence.md` et `docs/plan-suivi.md` servent de référence | Relecture de Marc, 5 corrections faites | Validé (Marc) |
| 15/12/2026 | « S'inscrire » de la bannière, de Tarifs et de « Comment ça marche » mène au catalogue de la plateforme | Il n'y a pas d'inscription libre | Décidé (Isaac, 15/12/2026) |
| 15/12/2026 | Objectif des 30 % : « passer le test » = test terminé, taux lu à partir de 100 sessions publicitaires | Un test commencé ne prouve pas l'intérêt ; trop peu de visites fausse le taux | Décidé (Isaac, 15/12/2026) |
| 15/12/2026 | Avant accord cookies, l'origine de la visite (UTM, page d'entrée, referrer) reste en mémoire temporaire de l'onglet, sans envoi ; `fbclid` n'est pas conservé | Ne pas perdre l'origine des publicités si l'accord arrive sur une page suivante | À faire valider par un juriste |
| 16/12/2026 | V03 repasse à « À corriger » après une seconde relecture : lien vers le test gratuit absent des fiches formations, décisions d'Isaac encore notées comme hypothèses | Le cahier des charges demande le test sur l'accueil **et** les fiches ; les documents servent de référence à V06 | Corrigé et validé le 16/12/2026 (Marc) |
| 16/12/2026 | Squelette validé (V01) : Astro 7.5.2, seule dépendance, sortie statique. Node 22.23.4 ou plus, à régler sur Cloudflare Pages en V02 | Version exigée par Astro | Validé (Marc) |
| 16/12/2026 | La redirection de `/` vers `/fr/` passera par `public/_redirects` en V02, en conservant les UTM ; la redirection provisoire d'Astro les perd. À tester en V12 | Exigence de `docs/arborescence.md` et `docs/plan-suivi.md` | À faire en V02 |
| 16/12/2026 | 4 vulnérabilités npm modérées (`css-what`, via `svgo`) laissées en l'état ; pas de `npm audit fix --force` | Outil de génération du site ; la correction forcée ramènerait Astro à la version 5 | Risque accepté (Marc), à revoir en V12 |
| 16/12/2026 | Design system validé (V05) : `src/styles/tokens.css` sert de référence à toutes les maquettes et pages. Polices limitées à Cormorant Garamond 600, Inter 400 et 600, à ajouter en V08 | Charte de la plateforme, connexions lentes | Validé (Marc) |
| 16/12/2026 | Erreurs de formulaire sans rouge : texte bleu nuit, icône et mot « Erreur », bordure de champ bleu nuit de 2 px | La charte n'a pas de rouge ; l'erreur reste compréhensible sans la couleur | Décidé (Marc), à revoir en V16 si besoin |
| 16/12/2026 | Bouton WhatsApp flottant en vert de la charte (`#2f8a5b`), icône blanche, et non en vert officiel WhatsApp | Cohérence avec la charte, contraste suffisant pour une icône (4,27) | Décidé (Isaac, 16/12/2026, maquette validée) |
| 16/12/2026 | L'adresse Gmail d'Isaac est affichée publiquement comme e-mail de contact ; Facebook est le seul réseau affiché (pas de compte Instagram ni TikTok pour l'école) | Réponses d'Isaac | Décidé (Isaac) |
| 16/12/2026 | La vidéo de la plateforme fournie par Isaac sert de source pour les textes ; elle n'est pas publiée sur le site | Elle montre l'interface d'administration et pèse 9 Mo | Décidé (Marc) |
| 16/12/2026 | Maquette de l'accueil validée par écrit par Isaac (V06), telle que montrée : `maquettes/accueil-page.html` sert de référence à V07, V08 et V09 | Message d'Isaac « accueil validé » | Validé (Isaac) |
| 16/12/2026 | Durée d'IA Mastery Program affichée : 64 h (catalogue de la plateforme), alors que sa fiche indique 25 h | Contradiction vue dans la vidéo d'Isaac | Hypothèse, à confirmer par Isaac avant V09 |
| 16/12/2026 | Maquette de la fiche formation validée par écrit par Isaac (V07) : `maquettes/fiche-formation-page.html` sert de modèle aux 4 fiches (V19). Public visé, prérequis et photo compris | Message d'Isaac « fiche validée » | Validé (Isaac) |
| 16/12/2026 | Jalon J2 atteint : les maquettes de l'accueil et de la fiche sont validées, l'intégration (V08) peut commencer | Accueil et fiche validés le même jour | Validé (Isaac) |
| 16/12/2026 | À éclaircir avant V19 : inscription à la formation gratuite (WhatsApp et code d'accès ou non), titres des 16 chapitres et 20 leçons d'IA Mastery Program | Informations absentes des sources | À fournir par Isaac |
| 16/12/2026 | Icône d'onglet créée à partir de l'emblème d'Isaac | Elle manquait ; l'emblème reste lisible en petit, pas le logo complet | Décidé (Marc) |
| 16/12/2026 | CSS intégré dans chaque page au lieu d'un fichier séparé (`inlineStylesheets: 'always'`) | Un aller-retour réseau de moins sur connexion lente ; le CSS pèse moins de 4 Ko compressé. À revoir en V22 | Décidé (Marc) |
| 16/12/2026 | Espace insécable ordinaire (U+00A0) dans tous les textes du site, y compris « 25 000 FCFA », et non l'espace fine (U+202F) | L'espace fine est absente des polices choisies : rendu variable selon les téléphones | Décidé (Marc), s'applique à V09, V10, V23 |
| 16/12/2026 | Les liens des formations du pied de page déclenchent `clic_formation` (`emplacement = pied`) | Le plan de suivi ne citait que les cartes | Décidé (Marc), à reporter dans `docs/plan-suivi.md` en V11 |
| 16/12/2026 | Composants communs validés (V08) : gabarit, en-tête, menu mobile, pied de page, bouton WhatsApp et boutons servent de base à V09, V10 et V11. Une correction faite après revue : le menu ne se referme plus seul à la fin d'un chargement lent | Relecture et test dans Chrome à 360, 768 et 1280 px | Validé (Marc) |
