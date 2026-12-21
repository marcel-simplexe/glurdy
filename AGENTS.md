# Consignes permanentes pour Codex

## Avant chaque intervention

Lire d’abord `VISION.md`. Consulter `docs/Glurdy-note-de-concept-v1.8.md` puis `docs/Glurdy-Cahier-developpement-v1.8.md`. Lire les décisions, le journal, la feuille de route et les exigences concernées. Inspecter le dépôt et les changements existants. Préserver le travail en cours.

Le cahier fixe les exigences et la recette. La vision guide les choix ouverts d’architecture, d’interface et d’interaction. En cas de contradiction, documenter le conflit et demander un arbitrage avant de changer le périmètre. Continuer les travaux indépendants. Préserver les textes de référence sauf demande explicite.

Une tâche couvre la session demandée. La session 00 précède la passe 1. Les instructions propres à cette initialisation figurent dans `SESSION-00.md`. Ne pas la rejouer à chaque tâche.

## Conception

- Distribuer un seul `dist/glurdy.html` autonome. Construire depuis les sources, sans modifier manuellement ni versionner la sortie. Maintenir une scène partagée entre Live, Studio et Archives. Garder la projection indépendante.
- Viser la compatibilité hydra-synth 1.4.0 à entrées et dépendances équivalentes. Distinguer une cible de compatibilité d’un résultat mesuré. Aucune extension graphique en phase 1.
- Préserver le jeu direct, les liaisons son → image, Prendre/Rendre et la continuité du rendu. Le poème doit rester éditable pendant l’inférence. Une proposition Vibe attend toujours l’action Jouer et ne déplace jamais le curseur.
- Le dictionnaire restitue les choix de l’artiste. La recherche retrouve les voisins. Le micro-LLM compose les relations. Le moteur valide puis exécute. Un seul modèle local, fixé pendant le set. Respecter les permissions des textes et la séparation des données privées et publiques.
- Aucun secret, poids volumineux, média privé ou archive personnelle dans Git. Documenter les droits de redistribution et la provenance des ressources. Le réseau nécessaire à la préparation du poste ne doit pas devenir une dépendance native en concert.

## Modules et preuves

Sous `src/`, réserver `engine` au moteur et à l’état partagé, `audio` aux mesures et liaisons, `live` au jeu et à la projection, `studio` aux préparations, `archives` à la relecture et à l’édition, `vibe` à l’interprétation, `library` aux fiches et à la recherche, `interoperability` aux adaptateurs et `ui` aux composants communs. Créer chaque module quand il a une fonction réelle.

À partir de la session 00, fournir puis maintenir les commandes DEP02, dans cet ordre.

```sh
./scripts/prepare
./scripts/build
./scripts/test
./scripts/verify
```

Pour une anomalie, reproduire puis ajouter un test de régression. Pour un format modifié, tester la migration d’un document antérieur. Distinguer mesures, simulations, contrôles automatisés, essais sur matériel et validation artistique. Un test omis ou impossible n’est jamais réussi. Signaler les limites et fournir un protocole reproductible.

## Fin de session

Actualiser `DEVELOPPEMENT.md`, `EXIGENCES.md`, `ROADMAP.md` et, en cas de décision, `DECISIONS.md`. Rendre compte en français des résultats, commandes, fichiers, limites et essais manuels. Fournir la prochaine consigne. Préparer une demande de fusion ciblée. Ne pas fusionner, publier une release ou déclarer une validation artistique sans demande explicite.

Rattacher la contribution à sa passe et aux identifiants concernés. Utiliser uniquement des exemples autorisés dans les tests et comptes rendus publics. Dans la demande de fusion, citer les fichiers, la procédure de reproduction et les preuves manquantes. Exécuter DEP02 depuis la racine avec la version de Node indiquée dans .node-version. Conserver les rapports hors de dist/.

## Identité Git obligatoire

Ce dépôt utilise exclusivement le compte GitHub `marcel-simplexe`. À l’initialisation de chaque copie, configurer localement l’identité suivante.

```sh
git config --local user.name 'Marcel Simplexe'
git config --local user.email '296315948+marcel-simplexe@users.noreply.github.com'
```

Avant chaque commit et chaque push, même automatisé, exécuter `git var GIT_AUTHOR_IDENT` et `git var GIT_COMMITTER_IDENT`. Les deux identités effectives doivent être exactement `Marcel Simplexe <296315948+marcel-simplexe@users.noreply.github.com>` hors date et fuseau. Contrôler aussi les auteurs conservés lors d’une reprise ou modification de commit et les éventuelles mentions de coauteur.

Avant chaque push, contrôler la destination avec `git remote get-url --push origin` et vérifier que le compte authentifié pour l’envoi est `marcel-simplexe`. La cible attendue est `github.com/marcel-simplexe/glurdy`. Examiner avec `git log --format=fuller` chaque commit à envoyer, y compris tout l’historique lors du premier envoi. Vérifier auteur et validateur de chacun. Si un contrôle échoue, si une autre identité apparaît ou si la vérification est impossible, suspendre l’opération et signaler le problème. Ne jamais publier de jeton ou d’adresse personnelle.
