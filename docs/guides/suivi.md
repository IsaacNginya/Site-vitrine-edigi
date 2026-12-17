# Guide : brancher la mesure d'audience (Google Analytics et Meta Pixel)

Pour : Isaac. Durée : environ 45 minutes, en deux fois si besoin.
Tout est gratuit.

**Ce que vous allez faire**
1. Créer un compte Google Analytics (GA4) et copier un identifiant.
2. Créer un Pixel Meta et copier un identifiant.
3. Donner ces deux identifiants (à Marc, puis dans Cloudflare).
4. Vérifier que ça marche.

**Bon à savoir**
- Un identifiant n'est pas un mot de passe. Il se voit dans le code du site. Vous pouvez l'envoyer à Marc.
- **Ne donnez jamais votre mot de passe** à Marc ni à personne.
- Tant que vous n'avez rien mis, le site ne mesure rien et n'affiche pas de bannière de cookies. C'est normal.
- Dès qu'un identifiant est en place, la bannière « Accepter / Refuser » apparaît toute seule.
- Vous pouvez faire GA4 seul, ou le Pixel seul. Le site s'adapte.

> Les noms des menus de Google et de Meta changent parfois. Les mots entre « guillemets » ci-dessous sont ceux que nous avons trouvés. Quand un nom n'a pas pu être vérifié, il est marqué **(nom à vérifier)**. Si vous ne trouvez pas un bouton, envoyez une capture d'écran à Marc.

---

## Partie 1. Google Analytics (GA4)

### Étape 1.1. Créer le compte
1. Allez sur https://analytics.google.com et connectez-vous avec le compte Google de l'école.
2. Cliquez sur « Commencer la mesure » (ou « Créer un compte ») **(nom à vérifier)**.
3. Nom du compte : `E-digi Learning`.
4. Décochez les cases de partage de données avec Google que vous ne voulez pas. Vous pouvez tout décocher.
5. Cliquez sur « Suivant ».

### Étape 1.2. Créer la propriété
1. Nom de la propriété : `Site vitrine E-digi`.
2. Fuseau horaire : `Cameroun` (ou `Afrique/Douala` si la liste est en anglais).
3. Devise : `Franc CFA (XAF)`.
4. Cliquez sur « Suivant », puis choisissez ce qui décrit l'école (formation, éducation). Peu importe, ce n'est pas important.

### Étape 1.3. Créer le « flux de données » (l'identifiant se trouve ici)
1. Choisissez la plateforme « Web ».
2. URL du site : `https://edigilearning.pages.dev`
3. Nom du flux : `Site vitrine`.
4. **Désactivez la « mesure améliorée »** (interrupteur « Mesure améliorée » **(nom à vérifier)**, en anglais : **Enhanced measurement**). Pourquoi : activée, GA4 envoie tout seul des événements que nous n'avons pas prévus (défilement, liens sortants avec leur adresse, donc le message WhatsApp prérempli). Cliquez ensuite sur « Créer le flux ».
   **Si le flux est déjà créé** : « Admin », colonne « Propriété », « Flux de données » **(nom à vérifier)**, cliquez sur votre flux, trouvez « Mesure améliorée » et mettez l'interrupteur sur désactivé. Enregistrez.
5. Une page s'ouvre. En haut à droite, vous voyez un **« ID de mesure »** **(nom à vérifier)**. Il commence par `G-`. Exemple : `G-ABC123DEF4`.
6. **Copiez-le** et gardez-le dans un message à vous-même. C'est l'identifiant n° 1.

### Étape 1.4. Garder les données 2 mois seulement
La politique de confidentialité du site promet 2 mois. Il faut donc régler GA4 en conséquence.
1. En bas à gauche, cliquez sur la roue « Admin » (en anglais : **Admin**).
2. Colonne « Propriété » (en anglais : **Property**) : ouvrez **Data Settings** (« Paramètres des données » **(nom à vérifier)**), puis **Data Retention** (« Conservation des données » **(nom à vérifier)**).
3. « Conservation des données d'événement » (en anglais : **Event data retention**) : choisissez **2 mois**.
4. Cliquez sur « Enregistrer ». Le changement prend effet après 24 heures.

### Étape 1.5. Désactiver les signaux Google
1. Toujours dans « Admin », colonne « Propriété ».
2. Ouvrez **Data Settings** puis **Data Collection** (« Collecte de données » **(nom à vérifier)**).
3. Trouvez « Signaux Google » (en anglais : **Google signals**) **(nom à vérifier)**.
4. Si c'est activé, **désactivez**. S'il y a un message qui dit que c'est déjà désactivé, c'est parfait.
5. Dans la même page, laissez désactivées toutes les options de publicité personnalisée.

Le site désactive déjà ces signaux dans son code. Ce réglage est une deuxième sécurité.

### Étape 1.6. Marquer les « événements clés »
Un « événement clé » est une action importante (quelqu'un termine le test, quelqu'un clique sur WhatsApp). GA4 les compte à part.

Les quatre à marquer :
- `test_termine`
- `clic_inscription`
- `clic_whatsapp`
- `formulaire_envoye`

1. Dans « Admin », colonne « Propriété », cherchez « Événements clés » (en anglais : **Key events**) **(nom à vérifier)**.
2. Cliquez sur « Nouvel événement clé » (**New key event**) **(nom à vérifier)**.
3. Tapez le nom exact, par exemple `test_termine`. Enregistrez.
4. Recommencez pour les trois autres.

> Si GA4 refuse un nom parce qu'il ne l'a encore jamais reçu, attendez que le site ait envoyé l'événement une fois (voir la partie 4), puis cherchez-le dans « Événements » (**Events**) et activez l'interrupteur « Marquer comme événement clé ». **(nom à vérifier)**

`formulaire_envoye` ne sera envoyé que quand la page Contact existera (plus tard).

---

## Partie 2. Meta Pixel

Il vous faut un compte Facebook et, de préférence, un compte « Meta Business » (gratuit).

### Étape 2.1. Ouvrir le gestionnaire d'événements
1. Allez sur https://business.facebook.com et connectez-vous.
2. Dans le menu, cherchez « Gestionnaire d'événements » (en anglais : **Events Manager**) **(nom à vérifier)**.

### Étape 2.2. Créer le Pixel
1. Cliquez sur « Connecter des sources de données » (ou le bouton vert « + ») **(nom à vérifier)**.
2. Choisissez « Web », puis « Meta Pixel ».
3. Nom du Pixel : `E-digi Learning`.
4. URL du site : `https://edigilearning.pages.dev`
5. Quand Meta propose d'installer le code, **choisissez l'installation manuelle** et **ne copiez pas le code** : le site contient déjà tout ce qu'il faut. Nous avons seulement besoin du numéro.
6. Le **numéro du Pixel** (« ID du Pixel », en anglais : **Pixel ID**) est une suite de chiffres, par exemple `123456789012345`. **Copiez-le.** C'est l'identifiant n° 2.

### Étape 2.3. (Facultatif mais conseillé) Couper la « correspondance avancée automatique »
Cette option de Meta lit des champs de formulaire (e-mail, téléphone). Le site la désactive déjà dans son code. Pour être tranquille :
1. Ouvrez votre Pixel, puis « Paramètres » (**Settings**).
2. Trouvez « Correspondance avancée automatique » (**Automatic advanced matching**) **(nom à vérifier)** et désactivez-la.

> La vérification de domaine de Meta peut exiger un vrai nom de domaine. Si elle est bloquée sur `pages.dev`, vos publicités marchent quand même, avec moins d'options de mesure. Ce n'est pas bloquant pour le début.

---

## Partie 3. Donner les identifiants

### Étape 3.1. Envoyer les identifiants à Marc
Écrivez à Marc un message comme celui-ci (avec vos vrais numéros) :

```
GA4 : G-ABC123DEF4
Pixel : 123456789012345
```

Rien d'autre. Pas de mot de passe.

### Étape 3.2. Les mettre dans Cloudflare
(Marc peut le faire avec vous, ou vous le faites seul.)
1. Allez sur https://dash.cloudflare.com et connectez-vous.
2. Menu « Workers & Pages ». Cliquez sur le projet du site.
3. Onglet « Settings » (« Paramètres »), puis **« Variables and Secrets »**.
4. Cliquez sur le bouton pour **ajouter une variable** **(nom du bouton à vérifier)**.
5. Ajoutez ces deux variables. **Les noms doivent être exactement ceux-ci**, en majuscules, sans espace :

| Nom de la variable | Valeur |
|---|---|
| `PUBLIC_GA4_ID` | votre identifiant GA4 (commence par `G-`) |
| `PUBLIC_META_PIXEL_ID` | votre numéro de Pixel (chiffres seulement) |

6. Type : **texte** (« Plaintext »). Ce n'est pas un secret.
7. Choisissez « Production » **(nom à vérifier)**. Si Cloudflare propose aussi « Preview » (essais), vous pouvez ajouter les mêmes valeurs.
8. Enregistrez.
9. **Important** : les variables ne servent qu'à la **prochaine publication** du site. Demandez à Marc de relancer la publication (ou cliquez sur « Retry deployment » **(nom à vérifier)** sur le dernier déploiement).

Si une valeur est mal écrite, la publication échoue **avec un message clair** qui dit quoi corriger. Rien n'est cassé en ligne : l'ancienne version reste visible.

---

## Partie 4. Vérifier que ça marche

### Étape 4.1. La bannière
1. Ouvrez le site dans une **fenêtre privée** de votre navigateur.
2. Vous devez voir un cadre en bas de l'écran avec « Accepter » et « Refuser ».
3. En bas de n'importe quelle page, vous devez voir « Gérer les cookies ».

### Étape 4.2. Avec « Refuser »
1. Cliquez sur « Refuser ».
2. Cliquez sur quelques boutons du site.
3. Dans GA4, menu « Rapports » puis « Temps réel » (**Realtime**) **(nom à vérifier)** : vous ne devez **rien** voir venir de vous.

### Étape 4.3. Avec « Accepter »
1. Ouvrez une nouvelle fenêtre privée. Cliquez sur « Accepter ».
2. Cliquez sur « Faire le test gratuit », répondez au test jusqu'au résultat.
3. Dans GA4 « Temps réel », vous devez voir : `page_view`, `test_demarre`, `test_termine`, `clic_test`.
4. **Pour voir le détail** (utile pour Marc) : ajoutez `?edigi_debug=1` à la fin de l'adresse (exemple : `https://edigilearning.pages.dev/fr/?edigi_debug=1`), acceptez les cookies, puis ouvrez dans GA4 « Admin » puis **DebugView** **(nom à vérifier)**. Vous y verrez chaque événement avec ses détails. Le code ne marche que pour la page où vous l'avez écrit.

### Étape 4.4. Le Pixel
1. Dans le Gestionnaire d'événements, ouvrez votre Pixel, puis l'onglet « Tester les événements » (**Test events**) **(nom à vérifier)**.
2. Tapez l'adresse du site et cliquez sur « Ouvrir le site » **(nom à vérifier)**.
3. Dans la fenêtre qui s'ouvre, cliquez sur « Accepter », puis sur quelques boutons.
4. De retour dans l'outil de test, vous devez voir : `PageView`, puis `ClicTest`, `Lead`, `Contact`, etc.

### Étape 4.5. Envoyer des captures à Marc
Envoyez à Marc une capture d'écran de **DebugView** et une de **Tester les événements**. Elles montrent que tout est bon (le plan de suivi les demande). Marc compare avec ce qui est attendu.

### Un test important : l'origine des visiteurs des publicités
1. Dans une fenêtre privée, ouvrez ce lien (il imite une publicité Facebook) :
   `https://edigilearning.pages.dev/fr/?utm_source=facebook&utm_medium=paid_social&utm_campaign=pub-test-gratuit&utm_content=visuel-1&edigi_debug=1`
2. **Ne répondez pas** à la bannière. Cliquez sur « Politique de confidentialité » en bas de page.
3. Sur cette deuxième page, ajoutez `?edigi_debug=1` à la fin de l'adresse et appuyez sur Entrée. Restez dans le même onglet. Cliquez ensuite sur « Accepter ».
4. Dans DebugView, le premier `page_view` doit montrer la page d'accueil et `facebook / paid_social`. C'est ce qui permet de compter les visiteurs des publicités.

Si ça ne s'affiche pas comme ça, envoyez une capture à Marc.

---

## En cas de problème
- **La bannière n'apparaît pas** : les variables ne sont pas arrivées. Vérifiez les noms (`PUBLIC_GA4_ID`, `PUBLIC_META_PIXEL_ID`) et relancez la publication.
- **Rien dans GA4 « Temps réel »** : avez-vous cliqué sur « Accepter » ? Un bloqueur de publicités peut aussi empêcher l'envoi. Essayez sans bloqueur.
- **La publication échoue avec un message qui commence par `[V11]`** : un identifiant est mal écrit. Le message dit lequel et comment il doit être.
- **Vous voulez retirer un outil** : supprimez sa variable dans Cloudflare et relancez la publication. Les visiteurs seront interrogés de nouveau.
- **Un visiteur change d'avis** : « Gérer les cookies » en bas de page. Il peut refuser à tout moment.

## Ce qui est mesuré, en une phrase
Seulement ce que la politique de confidentialité annonce : pages vues, clics sur les boutons, résultat du test (score et niveau). Jamais un nom, un téléphone, un e-mail ni vos réponses au test.
