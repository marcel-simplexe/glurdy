# Consignes de contribution

Ces règles valent pour toute personne et tout agent. Écrire en français.

## Avant d’agir

1. Lire [VISION.md](VISION.md), [DECISIONS.md](DECISIONS.md), puis la partie utile de [ARCHITECTURE.md](ARCHITECTURE.md).
2. Vérifier l’état réel de Git : branche, changements en cours, demandes de fusion. Préserver le travail existant.
3. Ne pas se fonder sur [archive/](archive/README.md) : ces documents ne font plus foi.

## Décider

- Le **créateur du logiciel** développe Glurdy et tranche ce qui touche à l’usage, au périmètre, à la vie privée, aux licences, aux coûts et à la dépendance à Hydra. Lui poser une question courte, avec les options, leurs effets et un avis. Le silence ne vaut pas accord.
- Le mot **artiste** désigne la personne qui écrit et joue avec Glurdy. Ne pas confondre les deux rôles.
- Pendant l’attente, suspendre seulement ce qui dépend de la réponse.
- Le reste, structure interne, tests, optimisation, se décide sans demander.
- Une décision prise va dans DECISIONS.md. Une incertitude va dans ses questions ouvertes, jamais dans un texte affirmatif.

## Écrire

- Chaque information vit à un seul endroit. Ailleurs, mettre un lien.
- Faire court. Mettre à jour un document plutôt qu’en créer un nouveau.
- Préférer des solutions simples. Pas d’abstraction ni de dépendance sans besoin présent.

## Prouver

- Lancer les quatre commandes du [README](README.md#usage) avant de proposer un changement. Pour un bogue, ajouter un test qui le reproduit.
- Ne jamais annoncer comme acquis ce qui n’a pas été vérifié, ni affaiblir un test pour le faire passer. Identifier toute simulation.
- Consigner les mesures dans [essais/RESULTATS.md](essais/RESULTATS.md), avec leurs conditions et leurs limites. La validation artistique appartient à l’artiste.
- Quand un format de fichier change, augmenter son numéro de version et tester l’ouverture d’un fichier antérieur.

## Protéger

- Ne jamais versionner de secret, de clé, de poids de modèle, de média privé ni de texte personnel. Les exemples publics sont synthétiques ou autorisés.
- Noter la provenance et la licence de toute ressource ajoutée.
- `dist/` se fabrique depuis `src/`. Ne pas le modifier à la main ni le versionner.

## Git

- Une branche par intervention, une demande de fusion ciblée. Sans autorisation explicite, ne pas pousser sur `main`, fusionner, réécrire l’historique, supprimer une branche distante ni publier de version.
- Le dépôt utilise une seule identité, pour l’auteur, le validateur et les coauteurs :

```sh
git config --local user.name 'Marcel Simplexe'
git config --local user.email '296315948+marcel-simplexe@users.noreply.github.com'
```

- Avant chaque commit et chaque envoi, vérifier `git var GIT_AUTHOR_IDENT` et `git var GIT_COMMITTER_IDENT`. Avant l’envoi, vérifier aussi les commits avec `git log --format=fuller`, le compte GitHub authentifié (`marcel-simplexe`) et la destination (`github.com/marcel-simplexe/glurdy`). Au moindre écart, suspendre et le signaler.
