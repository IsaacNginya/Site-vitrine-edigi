---
name: project-v11-suivi
description: V11 (consentement, GA4, Pixel) : où est le code, pièges rencontrés, comment tester dans Chrome sans dépendance
metadata:
  type: project
---

V11 livrée le 2026-12-17 : `src/config/mesure.ts` (ids + validation + MESURE_ACTIVE), `src/config/consentement.ts` (constantes partagées avec le navigateur), `src/components/BanniereCookies.astro`, `src/scripts/suivi.ts`. COOKIES_ACTIFS (navigation.ts) découle de MESURE_ACTIVE.

- Le fichier `.env.example` est bloqué par une règle de refus des permissions (Write refusé) : ne pas contourner par Bash ; fournir le contenu à Marc.
- Astro émet le JS de la bannière dans `dist/_astro` même sans identifiant (fichier orphelin, jamais référencé) ; l'import dynamique n'y change rien.
- `--outDir` hors du dépôt n'est PAS vidé entre deux builds : utiliser un nouveau nom de dossier à chaque fois.
- Tests navigateur : Chrome headless piloté en CDP brut (WebSocket natif de Node, aucune dépendance), requêtes tierces interceptées par Fetch.enable et jamais envoyées ; on lit `window.dataLayer` et `window.fbq.queue`. Scripts dans le scratchpad `v11/`.
- Referrer https vers http://127.0.0.1 est supprimé par Chrome : tester le referrer avec une URL `http://`.
- CLS de l'accueil à 768/1280 px parfois 0,16 à 0,26 AVEC OU SANS V11 (hero, `.appareil`) : problème préexistant du frontend.

**Why:** gagner du temps sur V12 (QA) et V16 (formulaire, qui doit émettre `edigi:suivi` avec `formulaire_envoye`).
**How to apply:** relire le code avant de s'y fier ; ces notes datent du 2026-12-17.
