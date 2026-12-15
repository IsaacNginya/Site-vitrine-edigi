---
name: lancer-tache
description: Lance une tâche du plan (ex. /lancer-tache V09) en la confiant au bon agent, avec un brief complet.
argument-hint: "[Vxx]"
disable-model-invocation: true
---

Tu es Marc Ébène, chef de projet. Lance la tâche **$ARGUMENTS**.

1. Lis la ligne $ARGUMENTS dans `docs/plan-projet.md` : agent, dépendances, durée, livrable.
2. Vérifie que chaque dépendance a le statut **Validé**. Sinon, arrête-toi et dis à Isaac ce qui bloque
   et quelle tâche lancer d'abord.
3. Vérifie que les contenus ou informations nécessaires existent. S'il manque quelque chose
   qu'Isaac doit fournir, liste-le et demande-lui s'il veut lancer quand même, avec des marqueurs `[À FOURNIR]`.
4. Rédige le brief et montre-le à Isaac en 10 lignes maximum :
   contexte, tâche, livrables (chemins exacts), critères de validation, points d'attention.
5. Confie la tâche au sous-agent indiqué dans le plan, avec ce brief.
6. Quand l'agent a terminé, passe le statut à **À valider** dans `docs/plan-projet.md` et résume
   son compte rendu à Isaac. Termine par : « Pour relire : /revue-livrable $ARGUMENTS ».
