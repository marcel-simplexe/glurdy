> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Consignes permanentes pour Codex

## Avant chaque intervention

Lire d’abord [VISION.md](VISION-ancienne.md). Lire et appliquer [DIALOGUE.md](DIALOGUE.md) dès le premier échange. Consulter la [note de concept](docs/Glurdy-note-de-concept-v1.8.md), le [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md), notamment ses § 1 et 2, puis le [cahier de développement v1.8](docs/Glurdy-Cahier-developpement-v1.8.md) pour les prescriptions techniques. Lire les décisions, le journal, la feuille de route et les exigences concernées. Le dépôt et son suivi constituent la mémoire du développement. Ne présumer aucun contexte de conversation. Vérifier la branche, les changements en cours, les acquis, les décisions, les limites et les preuves manquantes. Préserver le travail existant.

Respecter le découpage des sessions. La session 00 précède la passe 1. Ses consignes figurent dans `SESSION-00.md`. Ne pas la rejouer à chaque tâche. Suivre [ROADMAP.md](ROADMAP.md). Proposer au besoin un regroupement cohérent en conservant chaque identifiant, dépendance, résultat attendu et preuve. Respecter le périmètre explicitement confié, sans jamais démarrer de session hors mandat. Appliquer la démarche de conception continue des [fiches](docs/SESSIONS.md) et respecter l’arbitrage obligatoire après 01.3 avant tout choix durable du moteur graphique.

## Décisions de conception

Le cahier fonctionnel fait foi pour les capacités, les comportements observables et la recette fonctionnelle. Les arbitrages de [DECISIONS.md](DECISIONS-anciennes.md) précisent la portée des références. Les moyens prescrits restent obligatoires. Aucun plan, test ou prototype ne réduit un engagement. Pour les choix ouverts d’architecture, d’interface et d’interaction, se guider en permanence sur la vision et la note de concept. Préserver les textes de référence sauf demande explicite. Toute conversion d’une orientation artistique en fonctionnalité ou critère de recette exige un arbitrage explicite.

Appliquer les quatre niveaux d’autonomie.

1. Préserver les invariants du § 1, DOCT-01 à DOCT-09. Toute modification exige un arbitrage explicite.
2. Analyser et critiquer les engagements. Pour tout écart constaté, envisagé ou probable, même une régression, un report ou une nouvelle dépendance structurante, consulter le créateur dès sa découverte selon le § 2. Suspendre seulement la partie dépendante. Continuer les vérifications indépendantes.
3. Concevoir et expérimenter librement les interactions laissées ouvertes dans les limites validées.
4. Organiser et optimiser le code, les tests et les structures internes conformes sans solliciter d’accord de routine.

Présenter le geste touché, les exigences et points DOCT, les preuves et incertitudes, les options dont la voie conforme si elle existe, leurs conséquences, coûts et réversibilité. Donner un avis motivé, préciser travaux suspendus et contrôle attendu puis demander un choix explicite. Appliquer le registre de DECISIONS.md. Le silence ne vaut jamais accord.

Ne jamais simplifier l’intention en silence. Examiner les effets de toute convention technique ou ergonomique avant de la substituer à un choix artistique.

Se limiter aux fonctions demandées. Privilégier des solutions simples, explicites, maintenables et compatibles avec la distribution autonome. Éviter les abstractions prématurées et les dépendances superflues. Justifier toute refonte architecturale importante et obtenir un accord préalable.

## Écriture et jeu

- Dans l’interface, l’interprétation, la performance, les archives et l’édition, préserver l’autonomie et l’égale importance de l’œuvre visuelle et de l’œuvre littéraire. Toutes deux peuvent émerger au cours du même set. Un vers garde sa valeur littéraire même sans interprétation visuelle, code exécutable ou geste joué.
- Distinguer écrire, interpréter et jouer. Faire coexister programmation directe, injonction et rumination écrite. Respecter le rythme, les silences, les hésitations, les répétitions, les ambiguïtés et les tensions poétiques intentionnelles. Ne pas normaliser les choix esthétiques ou linguistiques. La normalisation de recherche prévue par R01 laisse l’original intact.
- Laisser l’artiste modifier, refuser ou ignorer une proposition Vibe. Sa réception ne déplace jamais le curseur. Seule l’action `[ Jouer ]` la déclenche.

## Bibliothèques et correspondances sensibles

Les bibliothèques de l’artiste sont au cœur de l’instrument. Préserver la possibilité de construire, organiser, enrichir et transformer ses correspondances au fil des préparations et des performances. Respecter les singularités, les contradictions et les associations de cette grammaire personnelle. Donner priorité au dictionnaire d’auteur et empêcher le modèle d’uniformiser ce répertoire.

Le dictionnaire restitue les choix de l’artiste. La recherche retrouve les voisins. Le micro-LLM compose les relations. Le moteur valide puis exécute. L’artiste décide de jouer. Ne déléguer au modèle aucune autre responsabilité de cette chaîne.

Préserver la provenance, les permissions et la confidentialité des textes et des bibliothèques. Distinguer conservation privée, utilisation par Vibe et diffusion publique.

## Continuité de la performance

- Distribuer un seul `dist/glurdy.html` autonome. Construire depuis les sources, sans modifier manuellement ni versionner la sortie. Maintenir une scène partagée entre Live, Studio et Archives. Garder la projection indépendante.
- Viser la compatibilité hydra-synth 1.4.0 à entrées et dépendances équivalentes. Distinguer une cible de compatibilité d’un résultat mesuré. Aucune extension graphique native livrée en phase 1. Préserver JavaScript, setFunction(), shaders personnels et dépendances autorisées sous isolation. Aucune admission automatique dans Vibe. Appliquer ARB-002 et ARB-005.
- Maintenir le rendu audiovisuel, l’écriture et le jeu direct pendant la recherche et l’interprétation. Garder le poème éditable pendant l’inférence. Préserver les liaisons son → image et Prendre/Rendre.
- Utiliser un seul modèle local, fixé pendant le set. Le réseau nécessaire à la préparation du poste ne doit pas devenir une dépendance native en concert. Respecter l’autonomie locale exigée par le cahier.
- Séparer l’espace privé de l’artiste de la sortie choisie pour le public. Permettre la reprise, la relecture et la recomposition des traces sans altérer la performance originale.

## Modules et preuves

Sous `src/`, réserver `engine` au moteur et à l’état partagé, `audio` aux mesures et liaisons, `live` au jeu et à la projection, `studio` aux préparations, `archives` à la relecture et à l’édition, `vibe` à l’interprétation, `library` aux fiches et à la recherche, `interoperability` aux adaptateurs et `ui` aux composants communs. Créer chaque module quand il a une fonction réelle.

À partir de la session 00, fournir puis maintenir les commandes DEP02, dans cet ordre.

```sh
./scripts/prepare
./scripts/build
./scripts/test
./scripts/verify
```

Exécuter DEP02 depuis la racine avec la version de Node indiquée dans `.node-version`. Conserver les rapports hors de `dist/`. Vérifier les acquis des sessions précédentes en rejouant les scénarios concernés. Pour une anomalie, reproduire puis ajouter un test de régression. Pour un format modifié, fournir une migration et tester l’ouverture d’un document antérieur.

- Ne jamais déclarer une exigence satisfaite sans preuve adaptée ni modifier les critères pour faire passer un test. Un test omis ou impossible n’est jamais réussi.
- Identifier toute simulation, maquette, substitution déterministe ou réponse préenregistrée. Préciser sa portée, ses limites et les conditions de son remplacement. Ne jamais la présenter comme la fonction réelle.
- Séparer mesures, estimations et objectifs. Distinguer compilation, fonctionnement, performances, compatibilité et qualité d’interprétation. La validation artistique appartient à l’artiste. Ne jamais l’anticiper ni la déclarer sans demande explicite.
- Distinguer contrôles automatisés et essais sur matériel. Signaler les limites du cloud et celles du matériel en scène. Documenter les dépendances matérielles, logicielles et réseau. Pour le modèle local, relever dès que possible poids, consommation mémoire, temps de chargement et d’inférence. Fournir un protocole reproductible pour les vérifications restantes.

## Fin de session

Contrôler les versions et les liens depuis les points d’entrée, les identifiants, les textes modifiés et leur correspondance avec les décisions explicites. Exécuter les contrôles documentaires de DEP02. Un titre inchangé ne garantit pas un comportement inchangé. Conserver les réponses, réserves et preuves attendues selon DIALOGUE.md et le § 2.4.

Rattacher la contribution à sa passe et aux identifiants concernés. Actualiser `DEVELOPPEMENT.md`, `EXIGENCES.md`, `ROADMAP.md` et, en cas de décision, `DECISIONS.md`. Consigner décisions, résultats, difficultés, régressions éventuelles et travail restant.

Rendre compte en français des résultats, commandes, fichiers, limites et essais manuels. Fournir une consigne de reprise autonome pour une nouvelle conversation Codex, avec la révision de départ, la prochaine tâche et les preuves attendues. Préparer une demande de fusion ciblée indiquant les fichiers, la procédure de reproduction et les preuves manquantes.

## Protection du dépôt

Travailler sur une branche dédiée à chaque intervention. Sans autorisation explicite, ne jamais pousser directement sur `main`, fusionner, réécrire l’historique, supprimer une branche distante ou publier une release.

Exclure de Git les secrets, poids volumineux, médias privés et archives personnelles. Ne jamais publier de données personnelles, secrets, médias privés ou contenus artistiques non autorisés. Documenter la provenance et les droits de redistribution des ressources. Utiliser uniquement des exemples autorisés dans les tests et comptes rendus publics.

## Identité Git obligatoire

Ce dépôt utilise exclusivement le compte GitHub `marcel-simplexe`. Dans chaque nouvel environnement Codex, à l’initialisation de chaque copie, configurer localement l’identité suivante.

```sh
git config --local user.name 'Marcel Simplexe'
git config --local user.email '296315948+marcel-simplexe@users.noreply.github.com'
```

Avant chaque commit et chaque push, même automatisé, exécuter `git var GIT_AUTHOR_IDENT` et `git var GIT_COMMITTER_IDENT`. Les deux identités effectives doivent être exactement `Marcel Simplexe <296315948+marcel-simplexe@users.noreply.github.com>` hors date et fuseau. Contrôler aussi les auteurs conservés lors d’une reprise ou modification de commit et les éventuelles mentions de coauteur.

Avant chaque push, contrôler la destination avec `git remote get-url --push origin` et vérifier que le compte authentifié pour l’envoi est `marcel-simplexe`. La cible attendue est `github.com/marcel-simplexe/glurdy`. Examiner avec `git log --format=fuller` chaque commit à envoyer, y compris tout l’historique lors du premier envoi. Vérifier auteur et validateur de chacun. Si un contrôle échoue, si une autre identité apparaît ou si la vérification est impossible, suspendre l’opération et signaler le problème. Ne jamais publier de jeton ou d’adresse personnelle.

Avant toute publication, revérifier les identités effectives de l’auteur et du committer, le compte authentifié (`marcel-simplexe`, identifiant `296315948`) et la destination. Au moindre doute, suspendre la publication et le signaler.

## Mandats de réalisation

La session réunit conception, réalisation et vérification. La passe rassemble les sessions d’un jalon. Le créateur confie explicitement un mandat pour une ou plusieurs sessions cohérentes. Les niveaux AUT règlent l’enchaînement. Les quatre niveaux de décision ci-dessus restent applicables, ainsi que le cahier v1.9, les neuf invariants, les décisions, la confidentialité, l’identité et les autorisations distinctes de publication.

- **AUT-1** · Itérer, tester et corriger une session désignée puis s’arrêter.
- **AUT-2** · Régime habituel des regroupements. Enchaîner les sessions désignées dès que leurs prérequis sont réunis, sans validation administrative intermédiaire. Poursuivre les corrections et validations réalisables jusqu’au résultat attendu.
- **AUT-3** · Organiser une passe complète autorisée selon ses dépendances et engagements. Présenter les jalons exigeant l’intervention du créateur et le résultat final.

Dans le mandat, organiser fichiers et prototypes, installer les dépendances nécessaires compatibles avec les licences, tester les hypothèses, diagnostiquer et corriger les échecs, chercher des alternatives, optimiser, refactoriser localement et affiner les interactions ouvertes. Livrer versions manipulables et preuves. Continuer après un premier échec. Réserver le fil aux avancées significatives, incidents, écarts, essais disponibles et décisions.

Dès qu’un choix engage l’architecture, Hydra ou JavaScript, un geste de référence, le périmètre, l’autonomie locale, les permissions, la confidentialité, une licence, un coût ou une dépendance commerciale, appliquer le § 2 et [DIALOGUE.md](DIALOGUE.md). Même règle si une appréciation humaine conditionne la suite. Inscrire la consultation dans [DECISIONS.md](DECISIONS-anciennes.md) et poursuivre les tâches indépendantes autorisées.

À chaque sortie de session, contrôler critères et régressions, conserver une révision récupérable et actualiser le suivi par identifiant. Distinguer preuves bloquantes et essais ouverts avant de vérifier les prérequis suivants. En cas de limite de contexte, temps, calcul ou matériel, laisser une [reprise autonome](REPRISE.md). Aucun niveau ne permet de dépasser le mandat explicite.
