---
name: design-system-v05
description: Choix du design system (tokens.css) : nommage, couples de couleurs, polices, règles de contraste à respecter dans les maquettes
metadata:
  type: project
---

`src/styles/tokens.css` (V05, 16/12/2026) est la référence. Variables: palette `--color-night/blue/steel/gold/gold-dark/cream/surface/white` ; usage `--color-bg`, `--color-text`, `--color-text-muted` (acier), `--button-primary-*`, `--button-secondary-*` et `-on-dark-*`, `--color-focus` (nuit) / `--color-focus-on-dark` (doré).

- Fond de page = surface #faf6ec, sections alternées crème, cartes blanches.
- Polices à fournir en V08 : Cormorant Garamond 600 ; Inter 400 et 600 ; pas d'italique.
- Pas de couleur d'erreur ni de survol ajoutée : survol bouton secondaire = fond plein (bleu ou doré).
- Interdits : doré en texte sur clair, acier ou doré foncé en texte sur nuit, succès/blanc en petit texte, blanc sur orange, bordure #e6dfcf en champ.

V06 (accueil, 16/12/2026) : composants posés dans `maquettes/accueil-page.html` : classes `.btn-primary`, `.btn-secondary-dark`, `.card`, `.card-feature` (carte bleue pour IA Mastery), `.missing` (marqueur [À FOURNIR], bordure pointillée acier), `.ico` (pastille nuit + icône dorée), `.link-arrow`, `.dark` (zones sombres). Menu = `<details>` replié sous 1280 px, nav en ligne à partir de 1280 px. Cadre de téléphone « gris » fait en crème + acier (pas de gris dans la charte). WhatsApp flottant : anneau de focus nuit + anneau blanc. Planche `accueil.html` : iframes 360 et 1280, états recopiés en HTML statique.

**Why:** cohérence entre V06, V07, V08.
**How to apply:** les maquettes réutilisent ces noms de variables et notent les ratios fournis par Marc.
