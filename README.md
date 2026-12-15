# Site vitrine E-digi Learning : guide de démarrage dans VS Code

Ce dossier est le point de départ du projet. Il contient l'équipe d'agents, les règles du projet
et le plan. Le site lui-même sera créé par les agents, tâche par tâche.

```
edigi-vitrine/
├── CLAUDE.md                  ← règles du projet, lues par Claude à chaque conversation
├── .claude/
│   ├── agents/                ← les 6 agents (design, frontend, backend, QA, devops, contenu)
│   ├── skills/                ← tes 3 commandes : /lancer-tache, /revue-livrable, /point-projet
│   └── settings.json          ← ce que Claude peut faire sans te demander, et ce qui est interdit
├── .vscode/                   ← extensions recommandées
├── docs/
│   ├── plan-projet.md         ← toutes les tâches V01 à V33 et leur statut
│   ├── decisions.md           ← décisions et hypothèses
│   └── source-plateforme/     ← tes textes existants (accueil, FAQ, bio, quiz) en FR et EN
└── README.md                  ← ce guide
```

---

## Étape 1 : installer les outils (gratuits)

| Outil | Où | Vérification dans un terminal |
|---|---|---|
| **VS Code** 1.94 ou plus récent | https://code.visualstudio.com | Menu Aide → À propos |
| **Node.js**, version LTS | https://nodejs.org (bouton « LTS ») | `node -v` affiche un numéro |
| **Git** | https://git-scm.com/downloads | `git --version` affiche un numéro |

Sous Windows, garde les options proposées par défaut pendant l'installation de Git et de Node.
Redémarre VS Code après les installations.

> **Abonnement Claude** : l'extension Claude Code fonctionne avec un abonnement Claude payant
> (Pro ou supérieur). C'est le seul coût du projet, et c'est celui que tu utilises déjà pour parler avec moi.

## Étape 2 : installer l'extension Claude Code

1. Dans VS Code, ouvre le panneau **Extensions** (`Ctrl+Maj+X`).
2. Cherche **Claude Code** (éditeur : Anthropic) et clique sur **Installer**.
3. Installe aussi les extensions recommandées. VS Code te les proposera à l'ouverture du dossier :
   **Astro**, **Prettier** et **Live Preview** (pour ouvrir les maquettes HTML dans VS Code).

## Étape 3 : créer le dossier du projet

1. Décompresse le kit, par exemple dans `Documents`. Tu obtiens un dossier `edigi-vitrine`.
2. Vérifie que `CLAUDE.md` et `README.md` sont directement dans `edigi-vitrine`, et pas dans un sous-dossier.
   Attention : le dossier `.claude` commence par un point. Sous Windows, il peut être masqué,
   mais il est bien là. Dans VS Code, il apparaît normalement.
3. Copie ton cahier des charges dans `docs/` sous le nom `cahier-des-charges.pdf`.
4. Dans VS Code : **Fichier → Ouvrir le dossier…** → choisis `edigi-vitrine`.
5. Ouvre un terminal (`Ctrl+ù` ou menu **Terminal → Nouveau terminal**) et tape :
   ```
   git init
   git add .
   git commit -m "Kit de démarrage du projet"
   ```
   Git garde ainsi une copie de chaque étape : tu peux toujours revenir en arrière.
   Si Git demande ton nom et ton e-mail, tape une seule fois :
   `git config --global user.name "Isaac Nginya"` et `git config --global user.email "ton@email.com"`.

## Étape 4 : ouvrir Claude et te connecter

1. Ouvre n'importe quel fichier, par exemple `README.md`.
2. Clique sur l'**icône Claude** (étoile orange) en haut à droite de l'éditeur.
3. Choisis **Claude.ai subscription** et connecte-toi avec ton compte Claude dans le navigateur.
4. Vérifie que tout est chargé :
   - Tape `/` dans la zone de message : tu dois voir **lancer-tache**, **revue-livrable** et **point-projet**.
   - Tape `@` : tu dois voir les 6 agents (design-uiux, frontend, backend, qa-tests, devops, contenu-marketing).
   - Si un élément manque, ferme et rouvre VS Code.
5. Premier message à envoyer : `Présente-toi et résume le projet en 5 lignes.`
   Claude doit répondre en tant que **Marc Ébène** et citer la stack gratuite. Sinon, vérifie que `CLAUDE.md` est à la racine.

## Étape 5 : régler le mode de travail

Par défaut, Claude peut modifier les fichiers sans te demander (mode automatique). **Pour les premiers jours,
passe en mode Manuel** (sélecteur de mode, sous la zone de message) : tu valideras chaque modification et tu verras
comment travaillent les agents. Tu pourras revenir au mode automatique quand tu seras à l'aise.

Garde-fous déjà en place dans `.claude/settings.json` :
- Claude **ne peut pas** faire `git push` (tu publies toujours toi-même), ni lire le fichier `.env`, ni supprimer des dossiers entiers.
- Il peut lancer sans te demander `npm run build`, `npm run dev`, `git status`, `git add` et `git commit`.

## Étape 6 : la routine de travail quotidienne

```
1.  /point-projet                 → où on en est, quoi lancer maintenant
2.  /lancer-tache V01             → Marc briefe l'agent responsable, qui fait la tâche
3.  tu regardes le résultat       → maquette dans le navigateur, ou site sur http://localhost:4321 (npm run dev)
4.  /revue-livrable V01           → Marc relit : validé / à corriger / tâche suivante
5.  commit                        → git add . puis git commit -m "V01 : …" (Marc te propose le message)
```

Conseils pour bien utiliser ton abonnement :
- **Une tâche = une nouvelle conversation** (bouton « + » du panneau Claude). Le contexte reste propre et les limites durent plus longtemps.
- Pas plus de **2 agents en même temps**.
- Tape `/usage` pour voir ce qu'il te reste. Si tu approches de la limite, termine la tâche en cours et reprends plus tard.
- Si une modification ne te plaît pas, tu peux revenir en arrière avec les **points de restauration** du panneau,
  ou avec Git (`git restore .` annule les changements non commités).

## Étape 7 : ce que tu fais toi-même (les agents te guident)

Les agents n'ont pas accès à tes comptes. Tu feras donc toi-même, avec leurs instructions pas à pas :
- créer les comptes gratuits : **GitHub**, **Cloudflare**, **Web3Forms**, **Google Analytics**, **Meta Business** (tâches V02 et V11) ;
- envoyer le code sur GitHub (`git push`), ce qui publie automatiquement le site sur Cloudflare Pages ;
- fournir les contenus manquants (photos, témoignages réels, chiffres, traductions) : liste dans `docs/contenus-a-fournir.md` après V04 ;
- tester sur ton téléphone Android et sur un iPhone (checklist fournie par l'agent QA) ;
- valider les maquettes par écrit avant le développement.

## Premières tâches à lancer

1. `/lancer-tache V03` (contenu : arborescence et plan de suivi) et `/lancer-tache V04` (inventaire des contenus).
   Elles ne dépendent de rien.
2. `/lancer-tache V01` (frontend : squelette du site), puis `V05` (design system) et `V02` (publication).

## En cas de problème

| Problème | Solution |
|---|---|
| Pas d'icône Claude | Vérifie que l'extension est activée, puis redémarre VS Code |
| Les agents ou les commandes `/` n'apparaissent pas | Le dossier ouvert doit être `edigi-vitrine` lui-même, pas son dossier parent |
| `npm` n'est pas reconnu | Réinstalle Node.js LTS, puis redémarre VS Code |
| Claude ne répond pas en Marc | `CLAUDE.md` doit être à la racine du dossier |
| Limite d'usage atteinte | Attends la remise à zéro indiquée par `/usage` ; le travail est sauvegardé dans les fichiers et dans Git |

Documentation officielle de l'extension : https://code.claude.com/docs/en/vs-code
