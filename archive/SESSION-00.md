> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Session 00 — Préparer le développement

## Résultat attendu

Une nouvelle tâche Codex doit pouvoir repartir du dépôt, fabriquer un HTML minimal, reproduire les contrôles et identifier le premier essai de faisabilité. Livrer les fichiers et exécuter les contrôles dès cette session.

## Travail à réaliser

1. Lire les trois références intégralement et examiner l’état Git. Auditer le cadrage. Consigner les risques prioritaires, le moyen de les mesurer et le moment de la décision. Signaler les contradictions sans modifier la vision ou le cahier.
2. Vérifier les documents fournis. Compléter les consignes, le journal et la feuille de route en conservant les identifiants. Contrôler le recensement des 131 rubriques de niveau 4 et des huit scénarios G01 à G08 de niveau 3. Conserver les sous-identifiants C08.1 à C08.7. Relier chaque élément à la passe pertinente, puis à une preuve lorsqu’elle existe.
3. Mettre en place le socle DEP01 à DEP04. Choisir la chaîne minimale, documenter le choix et fixer les versions. Ajouter les exclusions Git et les prérequis. Ne pas choisir une licence du projet à la place de l’auteur.
4. Implémenter les quatre scripts exécutables de DEP02. Construire depuis des sources distinctes une page locale indiquant clairement « Glurdy · vérification de compilation ». Ajouter une interaction simple vérifiable. Inclure styles et scripts dans le HTML, sans ressource distante. Le prototype ne doit prétendre embarquer ni Hydra ni un modèle.
5. Contrôler que la sortie contient seulement `dist/glurdy.html`. Comparer les empreintes SHA-256 de deux constructions propres, tester une ressource absente et vérifier le lancement depuis un dossier isolé, sans réseau, sur profil vierge. Distinguer inspection statique et essai réel du navigateur. Décrire toute limite du cloud.
6. Préparer un workflow GitHub Actions pour les demandes de fusion. Utiliser des droits minimaux, sans secret nécessaire au test. Lancer les quatre commandes sur un environnement propre. Après succès, joindre comme artefact de développement le seul HTML testé, identifié par la révision. Conserver les rapports hors de dist. Une exécution locale ne prouve pas le succès du workflow sur GitHub.
7. Documenter dans le README la construction, les tests et la récupération de l’artefact. Préserver les instructions de démarrage et le statut réel. Mettre à jour le journal et présenter le bilan de la session.

## Critères de sortie

- Les changements sont relisibles et rattachés aux exigences. Aucun résultat n’est anticipé.
- Le rapport précise les versions, les tests exécutés et leurs résultats, les preuves manquantes, la taille et l’empreinte du HTML s’il a été produit.
- Fournir un essai manuel en quelques étapes et la consigne de reprise. Si une vérification critique manque, indiquer comment la terminer avant d’annoncer la session validée.
- Préparer le titre et le corps de la demande de fusion. Ne pas fusionner ni publier.

S’arrêter avant le développement du moteur, de l’interface de scène et de l’inférence. L’intégration du modèle réel, sa licence et les performances seront éprouvées en passe 1. L’artefact de session 00 ne valide pas l’autonomie de l’instrument complet.
