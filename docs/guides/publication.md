# Guide : mettre le site en ligne avec Cloudflare Pages

Pour : Isaac. Tâche V02. Tout est gratuit : aucune carte bancaire ne doit être demandée.
Si un écran vous demande de payer ou de saisir une carte, **arrêtez-vous** et écrivez à Marc.

> Les écrans de Cloudflare changent souvent. Les noms de boutons ci-dessous viennent de la documentation de Cloudflare et n'ont pas pu être vérifiés sur le compte en direct. Si un libellé est un peu différent, cherchez le mot le plus proche. Si vous êtes bloqué, envoyez une capture d'écran à Marc.

## Ce qu'il faut savoir avant de commencer

- Le code du site est déjà sur GitHub : https://github.com/IsaacNginya/Site-vitrine-edigi (compte IsaacNginya). Il n'y a rien à recréer.
- Trois branches existent : `main` (la version publiée), `lot/id-maquettes` et `lot/v0-integration` (le travail en cours).
- Vous travaillez sur `lot/v0-integration`. Pour savoir s'il reste des envois (commits) à pousser : dans VS Code, regardez en bas à gauche le chiffre à côté de la flèche vers le haut (un chiffre supérieur à 0 = des commits à envoyer). Ou tapez `git status` dans le terminal : la ligne « Your branch is ahead of 'origin/...' by N commits » indique le nombre.
- **Seul vous poussez** vers GitHub. Les agents ne le font jamais.
- Ne mettez jamais un mot de passe, un jeton ou une clé privée dans un fichier du dépôt.

---

## Partie 1 : envoyer votre travail sur GitHub

### Avec VS Code (le plus simple)
1. Ouvrez le dossier du site dans VS Code.
2. En bas à gauche, vérifiez le nom de la branche : `lot/v0-integration`.
3. Cliquez sur l'icône **Contrôle de code source** (à gauche, trois ronds reliés).
4. S'il y a des fichiers modifiés, demandez à Marc s'il faut les enregistrer dans un commit. Message au format `Vxx : résumé`.
5. Cliquez sur **Synchroniser les modifications** (ou **Publier la branche** / **Push**). Si VS Code pose une question, répondez **OK**.
6. Si GitHub demande de se connecter, connectez-vous avec votre compte. Une fenêtre du navigateur s'ouvre, vous acceptez.

### Ou avec une commande
Dans le terminal de VS Code (menu **Terminal > Nouveau terminal**) :
```
git push
```

### Vérifier
Ouvrez https://github.com/IsaacNginya/Site-vitrine-edigi/commits/lot/v0-integration : votre dernier commit doit apparaître en haut.

---

## Partie 2 : créer le compte Cloudflare (gratuit)

1. Ouvrez https://dash.cloudflare.com/sign-up
2. Saisissez votre e-mail et un mot de passe solide (notez-le dans un gestionnaire de mots de passe, jamais dans le dépôt).
3. Cloudflare envoie un e-mail de vérification : cliquez sur le lien dedans.
4. Si on vous propose d'ajouter un site ou un domaine (« Add a site »), **passez cette étape** : vous n'avez pas encore de domaine.
5. Choisissez toujours la formule **Free** (gratuite). Aucune carte bancaire n'est nécessaire pour Pages.
6. Conseil : activez la double vérification (profil, puis **Authentication**) pour protéger le compte.

À savoir : la création du compte ne demande normalement pas de carte. Je n'ai pas pu le vérifier en direct ; si une carte est exigée, arrêtez-vous et prévenez Marc.

---

## Partie 3 : créer le projet Pages relié à GitHub

**Attention : Cloudflare propose deux produits, Workers et Pages. Il faut choisir Pages.** Le site statique se publie avec Pages.

1. Dans le menu de gauche de Cloudflare, ouvrez **Workers & Pages** (ou **Compute**, selon l'écran).
2. Cliquez sur **Create** (ou **Create application**).
3. Repérez l'onglet ou le lien **Pages**, avec la mention **Import an existing Git repository** (« Importer un dépôt Git existant »). Sur certains écrans, il est discret, en bas de page, sous la forme « Looking to deploy Pages? Get started ». Si vous ne voyez que « Workers », cherchez ce lien. Ne créez pas un Worker.
4. Cliquez sur **Connect GitHub** (ou **Connect to Git**), puis connectez-vous à GitHub.
5. GitHub demande d'installer l'application « Cloudflare Workers & Pages ». Choisissez **Only select repositories** (seulement certains dépôts), puis cochez **Site-vitrine-edigi**. Validez avec **Install & Authorize** (ou **Save**).
6. Revenez à Cloudflare, sélectionnez le dépôt **Site-vitrine-edigi** et cliquez sur **Begin setup**.
7. Remplissez les champs :

| Champ | Valeur |
|---|---|
| **Project name** | `edigilearning` |
| **Production branch** | `main` |
| **Framework preset** | `Astro` (si la liste existe) ou `None` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** (avancé) | laisser vide |

8. Ouvrez **Environment variables (advanced)** (variables d'environnement) et ajoutez cette variable **avant** le premier déploiement :
   - Nom : `NODE_VERSION`
   - Valeur : `22.23.4`
   - Si l'écran distingue les environnements, ajoutez-la pour **Production** et pour **Preview**.

   Pourquoi : le premier build prend `main`, où le fichier `.node-version` n'existe pas encore, et Astro refuse de démarrer avec une version de Node inférieure à 22.23.4. Si la version par défaut de Cloudflare est plus ancienne, le build échouerait.
9. Cliquez sur **Save and Deploy**. Le premier build dure 1 à 3 minutes.

### Si le nom `edigilearning` est déjà pris
Cloudflare refuse le nom ou en propose un autre (par exemple `edigilearning-abc`). **Arrêtez-vous et prévenez Marc avant de continuer.** Tout le projet suppose l'adresse `edigilearning.pages.dev` : réglage du site (`astro.config.mjs`), liens UTM de `docs/plan-suivi.md`, GA4, `public/_headers`. Un autre nom oblige à tout mettre à jour. Marc vous dira quel nom choisir.

### Ce qui sera publié au premier envoi
Le premier build prend la branche `main` : le squelette actuel, sans les changements de `lot/v0-integration`. La page `/fr/` affichera seulement « Site en construction ». C'est normal.

---

## Partie 4 : branche de production et aperçus

- La **branche de production** est `main` : chaque envoi sur `main` met à jour https://edigilearning.pages.dev.
- Les **autres branches** (par exemple `lot/v0-integration`) reçoivent un **aperçu** : une adresse de test, du type `https://lot-v0-integration.edigilearning.pages.dev` (l'adresse exacte s'affiche dans Cloudflare). Elle ne remplace pas le site public.
- Pour vérifier que les aperçus sont actifs : projet `edigilearning`, **Settings**, puis **Builds** (ou **Build configuration**), puis **Branch control** : choisissez que les aperçus sont **activés pour toutes les branches** (« All non-Production branches »).
- Les aperçus sont marqués « ne pas indexer » (voir `public/_headers`) : Google ne doit pas les référencer.

---

## Partie 5 : de `lot/v0-integration` vers `main`, et ce qu'on voit d'ici là

Tant que la branche n'est pas fusionnée dans `main` :
- l'adresse publique `edigilearning.pages.dev` montre la version de `main`, aujourd'hui une page « Site en construction » ;
- l'aperçu de `lot/v0-integration` montre le travail en cours ;
- la page d'accueil actuelle est **provisoire** (recette des composants) et marquée `noindex` : Google ne la référence pas.

Le moment venu (décidé par Marc), la fusion se fait par GitHub, sans risque :
1. Sur GitHub, onglet **Pull requests**, bouton **New pull request**.
2. Base : `main`. Compare : `lot/v0-integration`.
3. Marc relit, puis vous cliquez sur **Merge pull request**. Ne supprimez pas la branche.
4. Cloudflare publie `main` tout seul.

**V13 est la vraie publication de la V0** (accueil, test gratuit, WhatsApp, suivi), après la recette V12. Il ne faut pas annoncer l'adresse avant.

Les fichiers `public/_headers`, `public/_redirects` et `.node-version` (créés en V02) arrivent sur `main` avec cette fusion. D'ici là, sur `main`, l'adresse `/` redirige déjà vers `/fr/` grâce à l'ancienne redirection d'Astro (une page avec rafraîchissement automatique), mais elle **perd les paramètres `?utm_...`**. Après la fusion, c'est `public/_redirects` qui prend le relais et les conserve. Pas d'inquiétude : aucune publicité ne doit pointer vers le site avant V13.

---

## Partie 6 : variables d'environnement (plus tard)

Elles serviront en V11 (suivi : identifiants GA4 et Meta Pixel) et en V16 (clé publique Web3Forms).

Où les saisir : Cloudflare, projet `edigilearning`, **Settings**, **Variables and Secrets** (ou **Environment variables**), bouton **Add**. Choisissez l'environnement **Production**, puis **Preview** si on veut tester sur les aperçus. Après un changement, relancez un déploiement (**Deployments**, puis **Retry deployment**, ou envoyez un nouveau commit).

`NODE_VERSION` (partie 3) est déjà saisie à cet endroit ; ne la supprimez pas, même quand `.node-version` sera sur `main`.

Règles :
- Marc dira le nom exact de chaque variable.
- Les identifiants GA4 (`G-...`), du Pixel et la clé publique Web3Forms sont publics par conception, mais **ne les écrivez pas dans le dépôt** : ils restent dans le fichier `.env` sur votre ordinateur (jamais envoyé sur GitHub) et dans Cloudflare.
- Jamais de mot de passe ni de jeton dans un fichier du dépôt, ni dans un message à un agent.

---

## Partie 7 : vérifier que ça marche

1. Dans Cloudflare, projet `edigilearning`, onglet **Deployments** : la ligne la plus récente doit afficher **Success**.
2. Ouvrez https://edigilearning.pages.dev/fr/ sur votre téléphone : la page s'affiche.
3. Après la fusion V02 sur `main`, testez aussi :
   - https://edigilearning.pages.dev/ doit vous amener sur `/fr/` ;
   - https://edigilearning.pages.dev/?utm_source=test doit vous amener sur `/fr/?utm_source=test` (le `?utm_source=test` reste dans la barre d'adresse) ;
   - `/fr/test-gratuit` et `/fr/politique-confidentialite` (sans barre à la fin) doivent s'ouvrir sans changer d'adresse, une fois ces pages créées.
4. Envoyez à Marc une capture d'écran de la page et de la ligne **Success**.

## Revenir à une version précédente

1. Cloudflare, projet `edigilearning`, onglet **Deployments**.
2. Trouvez un déploiement de production qui fonctionnait.
3. Cliquez sur les trois points (**...**) de cette ligne, puis **Rollback to this deployment** (« Revenir à ce déploiement »). Confirmez.
4. Le site précédent revient en quelques secondes. Prévenez Marc : le code sur GitHub doit ensuite être corrigé, sinon le prochain envoi republie l'erreur.

Ne faites jamais de `reset --hard` ni de `push --force` pour « revenir en arrière » : Marc fera un commit de correction.

## Erreurs fréquentes

| Symptôme | Cause probable | Que faire |
|---|---|---|
| Le build échoue, message sur la version de Node | Variable `NODE_VERSION` absente ou mal écrite, ou version non reconnue par Cloudflare | Vérifiez dans **Settings**, **Variables and Secrets** que `NODE_VERSION` = `22.23.4` existe pour Production et Preview, puis relancez le déploiement. Si Cloudflare refuse cette version exacte, prévenez Marc (essai possible avec `22`) |
| Le build échoue : « command not found » ou « dist not found » | Mauvaise commande ou mauvais dossier | Revoyez le tableau de la partie 3 : `npm run build` et `dist` |
| Le site est en ligne mais ancien | Vous avez poussé sur une autre branche que `main` | Regardez la branche dans **Deployments** : seule `main` met à jour l'adresse publique |
| Le site affiche « 404 » | Page absente ou mauvaise adresse | Testez `/fr/` ; sinon envoyez l'adresse à Marc |
| GitHub n'apparaît pas dans la liste des dépôts | L'application Cloudflare n'a pas accès au dépôt | GitHub, **Settings**, **Applications**, **Cloudflare Workers & Pages**, **Configure**, ajoutez `Site-vitrine-edigi` |
| Un aperçu est visible dans Google | Ne devrait pas arriver | Prévenez Marc |

## Limites gratuites et risques de coût

Chiffres connus au moment de la rédaction ; à revérifier sur https://www.cloudflare.com/plans/ et dans la documentation Cloudflare Pages.

- Pages (formule Free) : environ **500 builds par mois**, bande passante des fichiers statiques **non facturée**, environ 100 domaines personnalisés par projet, fichiers de 25 Mo au maximum. Largement suffisant pour ce site.
- **Pourrait devenir payant** : les **Functions** / **Workers** (au-delà du quota gratuit), les options de la formule Pro, l'achat du domaine `edigilearning.com` (environ 6 000 à 9 000 FCFA par an, hors Cloudflare). Le site actuel n'utilise ni Functions ni Workers.
- Ne cliquez jamais sur **Upgrade** ni **Add payment method**. En cas de doute, demandez à Marc.
- Sauvegarde : le dépôt GitHub contient tout le code et les contenus. Rien d'important ne doit rester seulement sur votre ordinateur : poussez régulièrement.

## À faire plus tard (pas maintenant)
- Domaine `edigilearning.com` : branchement dans Cloudflare Pages (onglet **Custom domains**) et redirection de l'ancienne adresse. Un guide sera écrit quand vous aurez acheté le domaine.
