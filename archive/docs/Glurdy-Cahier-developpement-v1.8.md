> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../../README.md).

# Glurdy — Cahier des charges pour le développement avec ChatGPT

**Version 1.8 · 21 décembre 2026 · Spécification de développement**

> Hydra fait l’image. Glurdy en garde la trace et la voix.

Cette version remplace la v1.7. Elle introduit la vision artistique dans les consignes de démarrage et de reprise. Les exigences fonctionnelles et les critères de recette restent inchangés.

### Références du projet

Lire en premier [VISION.md](../VISION-ancienne.md), à la racine du dépôt. La [note de concept](Glurdy-note-de-concept-v1.8.md) montre comment cette intention se traduit dans le jeu. Le présent cahier fixe les exigences et les critères de recette.

Quand le cahier laisse un choix ouvert, s’appuyer sur la vision pour trancher. Préserver la continuité de l’image, la liberté de saisir puis de rendre les liaisons son → image, le dialogue entre écriture et projection, la maîtrise du déclenchement et l’autonomie du poème. Si une exigence contredit cette vision, décrire le conflit et demander un arbitrage avant de changer le périmètre.

## 1. Mission de développement

Construire **un seul fichier autonome, `glurdy.html`**, qui ouvre directement une scène jouable dans **Live**. Studio et Archives sont des espaces de la même application. Leur ouverture conserve la scène, le poème, les brouillons, les matières et le journal. Aucun passage entre espaces ne demande une sauvegarde, un téléchargement ou une réimportation.

`glurdy   [ Live ]   [ Studio ]   [ Archives ]`

**Parcours témoin.** L’artiste colle un script, écrit un vers et joue sa proposition. Il ouvre Studio pour annoter la fonction, retrouve dans Archives un geste d’un set antérieur déjà ouvert et le réserve. De retour dans Live, il choisit quand le jouer. Pendant tout le parcours, le public continue de voir la scène initiale. À la clôture, le set est disponible dans Archives avant même de produire un fichier.

Le produit ajoute trois capacités à Hydra 1.4.0. Il permet de saisir les liaisons son → image, de retrouver les décisions d’un set et d’écrire un poème dont les vers deviennent des gestes. La première version ne crée aucune méthode graphique supplémentaire.

### Session 00 — Initialiser le dépôt dans Codex Web

> Lis d’abord `VISION.md`, puis la note de concept et le cahier v1.8 dans `docs/`. Inscris dans `AGENTS.md` la règle de lecture et d’arbitrage de la section « Références du projet ». Prépare le dépôt selon DEP01 à DEP04, le suivi des exigences et les sept passes. Vérifie la chaîne de compilation sur un exemple minimal. Présente les risques et les choix à arbitrer avant de commencer la passe 1.

### Consigne pour commencer le développement

> Lis d’abord `VISION.md`, puis la note de concept et ce cahier dans leur intégralité. Lis les consignes du dépôt dans `AGENTS.md` si le fichier existe. Inspecte les sources et les tests disponibles. Commence par la passe 1, ou reprends la première passe inachevée si le dépôt contient déjà des preuves. Écris et exécute le code, livre les fichiers construits et les tests reproductibles. Ne remplace pas un modèle réel par une simulation dans une livraison annoncée fonctionnelle. Distingue ce qui fonctionne, ce qui a seulement été simulé et ce qui reste à vérifier. Conserve les décisions fonctionnelles et les identifiants d’exigences. En fin de passe, mets à jour le journal de développement et indique comment reprendre sans dépendre de l’historique de conversation.

### Règles de réalisation

- Maintenir des sources modulaires et une fabrication reproductible. Produire une unique application dans `dist/glurdy.html`. Les outils de développement et les dépendances de compilation restent dans le dépôt. Le public n’installe rien.
- Versionner sources, dépendances, schémas, jeux d’essai, notices et instructions de fabrication. Séparer l’application distribuée, les données personnelles et les œuvres exportées. Préserver les données de l’utilisateur et les prototypes précédents.
- Tenir un fichier de suivi, par exemple `DEVELOPPEMENT.md`, avec la passe, les exigences couvertes, les commandes effectivement lancées, les résultats, le profil matériel, les limites et la prochaine tâche. Ne jamais noter « validé » pour un test non exécuté.
- Si une preuve exige du matériel absent, livrer le banc d’essai et documenter le test restant. Continuer les travaux indépendants. Une impossibilité technique doit être signalée avant de modifier le périmètre, le fonctionnement hors ligne ou la confidentialité.
- Les maquettes HTML antérieures servent de références visuelles. Leur moteur simulé et leurs règles par mots-clés ne valident ni la compatibilité Hydra ni l’inférence locale.

## 2. Développement en sept passes

Les passes sont des jalons vérifiables. Chacune peut demander plusieurs itérations. La première cherche les incompatibilités coûteuses avant la construction de toute l’interface.

| Passe | Réalisation attendue | Preuve de sortie |
|---|---|---|
| 1 — Faisabilité | Initialiser le dépôt, les consignes et les contrôles DEP01 à DEP04. Construire un HTML unique minimal. Comparer une chaîne à Hydra 1.4.0, charger un vrai micro-LLM local, changer d’espace et rejouer un geste. Mesurer la coexistence du rendu et de l’inférence. | Hors réseau sur profil vierge, jouer avant le chargement du modèle, interpréter un vers inédit, lire le code et l’exécuter. Vérifier la continuité sur les trois vues et la relecture sans inférence. Mesurer taille, mémoire, délais et écarts. |
| 2 — Live et Code | Moteur instrumenté, langage natif, navigation, éditeur, exécution directe, imports, verrou de scène, projection et journal. | Comparer au corpus Hydra. Tester erreur, perte de source, les trois modes de projection (PJ01 à PJ03, REC01), noir et navigation privée pendant le rendu. |
| 3 — Son et mémoire | Liaisons, Prendre/Rendre, états A1/L1, horloges, frise, transitions et repères complets. | Reproduire S08, perdre le son, reprendre une transition et vérifier le feedback à trois repères. |
| 4 — Vibe et Code | Finaliser l’inférence, la portée du texte, la proposition éditable en ligne, les réserves et la provenance des décisions. | Tester la composition à fiches constantes (R06). Réussir G01 à G08 et REC02 à REC03 avec le modèle réel. Vérifier notamment qu’une réponse tardive ne joue rien et ne déplace pas le curseur. |
| 5 — Studio | Bibliothèque, RAG local, modules, remplacement du modèle hors session, application en mémoire et export unique. | Vérifier la recherche et la chaîne complète (R06). Préparer A1 et le jouer sans fichier intermédiaire. Vérifier le refus de remplacement pendant L1. Tester séparément la réouverture sur profil vierge avec le modèle natif puis avec un remplaçant. |
| 6 — Archives | Accès direct au set clos, reprise vers A2, PDF chronologique LaTeX (F08), dossier privé et lecteur HTML autonome. | Passer de L1 à son édition poétique sans export. Exécuter T01 à T05. Ouvrir le lecteur seul sur un second poste hors réseau sans poids de modèle. |
| 7 — Qualification | Intégration de l’application unique, comparaison Hydra, essais prolongés, accessibilité et distribution. | Vérifier la reproductibilité et la publication selon DEP02 et DEP04. Livrer un seul HTML de travail, les résultats H01 à H05 et U01 à U06, des exemples d’exports et les limites par profil. |

**La passe 1 est prioritaire.** Ne pas déduire d’une démonstration réussie sur quelques chaînes que le moteur est compatible avec tous les scripts. Ne pas confondre une page utilisable après mise en cache avec un fichier réellement autonome.

## 3. Interaction de référence en live

### G01 — Le poème et la proposition partagent la même surface

Le poème est le texte soumis. Aucun champ de traduction technique ne s’interpose. Le fragment apparaît **immédiatement sous le passage sélectionné**, par-dessus l’image privée. Il reste associé à son vers et à sa révision. Il ne fait pas partie du texte brut du poème. L’artiste lit, modifie et joue sans ouvrir de panneau ni devoir appuyer sur F2.

Exemple de passage dans un instrument où le contrôle `angle` existe déjà.

> le noir revient par petites vagues

```js
vj.to({ angle: 0.4 }, 8)
```

Ctrl + Entrée dans le poème demande une interprétation. L’artiste peut écrire un autre vers, puis remplacer 8 par 12 dans la proposition et choisir `[ Jouer ]` au moment voulu. Le geste dure douze secondes à compter du déclenchement. La réponse brute de huit secondes reste dans le journal privé.

### G02 — Un geste distinct pour chaque décision

| Contexte | Ctrl + Entrée | Alt + Entrée | Ctrl + Maj + Entrée |
|---|---|---|---|
| Vibe | Interpréter le vers ou la sélection | Interpréter la strophe | Interpréter le poème |
| Proposition prête, explicitement ciblée dans son éditeur | Activer `[ Jouer ]` pour cette proposition entière | Aucune exécution | Aucune exécution globale |
| Code direct | Jouer la ligne | Jouer le bloc | Jouer le document de code |

Ctrl + Entrée dans le poème demande toujours une interprétation, même si une proposition est prête. Le raccourci de `[ Jouer ]` exige que l’artiste ait lui-même placé le focus dans la proposition concernée. Les commandes de Code direct gardent leurs portées Hydra. Le clavier et le bouton appellent la même action, une seule fois.

### G03 — Attente et curseur

À réception, rattacher chaque proposition valide au passage et à sa révision. Préserver le curseur, la sélection, la saisie en cours et le défilement, même si l’artiste est resté sur le vers initial. Conserver les propositions distinctes en cas de réponses désordonnées. Une touche maintenue ou un appui pendant le calcul ne doit jamais provoquer un départ différé.

### G04 — Refus, erreurs et reprise

Chaque proposition comporte `[ Jouer ]` et `[ Écarter ]`. Écarter retire uniquement cette proposition des choix prêts, sans modifier le poème, la projection ni les autres propositions. Échap quitte l’édition sans écarter. Une erreur laisse le code modifiable et la dernière chaîne valide en jeu. Vérifier la cible au déclenchement selon X04.

### G05 — Déclencher à la demande

Seule l’action `[ Jouer ]` déclenche une proposition Vibe, quel que soit le degré de liberté du modèle. La différer consiste à la garder prête jusqu’à la décision de l’artiste. Aucun départ automatique, programmé ou lié à la réception de la réponse. Le code direct reste accessible dès l’ouverture.

### G06 — Continuité après exécution

Après succès, marquer la proposition comme jouée et conserver le lien au fragment final. Rétablir la dernière position de saisie et la sélection mémorisées dans le poème, même si elles concernent un autre vers. Un bloc lancé en Code direct conserve son point d’édition.

### G07 — Langage visuel et accessibilité

Utiliser DM Mono droite embarquée, les vers plus grands que le code, un fond de lecture réglable, des commandes entre crochets et un mode actif souligné. Les commandes gardent des noms accessibles, une cible tactile confortable et un focus clavier visible. Toutes ont un équivalent à l’écran. La sortie publique ne reçoit aucune décoration de l’éditeur.

### G08 — Test de bout en bout

1. Soumettre le vers témoin en Vibe par un seul appui. Vérifier que la scène ne change pas.
2. Modifier la durée dans le fragment affiché sous le vers, puis choisir `[ Jouer ]`. Vérifier un seul départ immédiat et une durée de douze secondes.
3. Refaire le test en continuant à écrire pendant l’attente, puis en recevant deux réponses dans l’ordre inverse. Contrôler le curseur, les révisions et l’absence d’exécution intempestive.
4. Refuser un fragment, essayer un code invalide et lancer une ligne en Code direct. La sortie publique reste propre.
5. Vérifier dans le journal le vers, la réponse brute, la correction, le code joué et les heures exactes. Dans le poème édité, conserver le couple vers et code final.

## 4. Architecture et fichiers

**Frontière de distribution.** Le répertoire de livraison de l’application contient uniquement `glurdy.html`. Les autres fichiers du tableau sont produits à la demande par l’artiste. Ils ne sont jamais requis pour naviguer dans une session.

| Fichier | Rôle | Quand le produire |
|---|---|---|
| `glurdy.html` | Application complète avec Live, Studio, Archives, moteur graphique, modèle natif, polices, lecteur et génération locale du PDF. | À la construction de chaque version. |
| `instrument.glurdy` | Unique format d’instrument. Décrit une préparation et ses ressources, avec le remplaçant du modèle natif si nécessaire. | Pour sauvegarder, transmettre ou rouvrir l’instrument ailleurs. |
| `session.zip` | Dossier de travail privé contenant les états, traces, ressources et documents de la session. | À la clôture pour la conservation durable. |
| `relecture.html` | Lecteur autonome d’une œuvre, sans poids du micro-LLM, sans éditeur généraliste ni dépendance envers Glurdy. | Pour transmettre une restitution, seule ou dans le dossier. |
| `selection.glurdy` | Sélection facultative pour transmettre des fragments vers un autre projet. Son manifeste indique le type « sélection ». | Pour un échange externe. La reprise en interne crée directement A2. |

La fenêtre publique est créée par l’application en cours. Elle n’est pas un fichier à installer. L’édition HTML du poème, lorsqu’elle est demandée, est elle aussi une publication de l’artiste.

Fixer les schémas dès la première passe puis les versionner. Maintenir des identifiants stables pour les sessions, révisions, sources, contrôles, fiches, passages et interventions. Les relations ne doivent dépendre ni d’une position dans une liste ni d’un nom de fichier. Les archives privées conservent les textes. Les journaux de diagnostic et les exports publics n’en héritent pas automatiquement.

Exemple minimal de décision de jeu pour les tests. Les identifiants renvoient à des entrées du même dossier. L’événement de proposition contient séparément la réponse brute.

```json
{"schema":1,"session":"L1","seq":19,"id":"E019","type":"execution","origine":"Vibe","passage":"P07@2","proposition":"E018","tempsMs":840002,"date":"2026-12-21T22:00:02+01:00","codeJoue":"vj.to({ angle: 0.4 }, 12)","statut":"joué"}
```

### Règles d’intégration

- Partager un seul moteur d’état entre les espaces. Distinguer les opérations de rendu public, d’aperçu privé, d’inférence et de journalisation. Un aperçu ne doit pas consommer l’état aléatoire ou les textures de la scène active.
- Utiliser des messages de proposition typés et validés contre le catalogue, les bornes, les permissions et la révision de la cible. Une sortie du modèle ou une note importée ne doit jamais être évaluée comme du JavaScript libre.
- Enregistrer les faits au moment où ils surviennent. À la relecture, consommer seulement les décisions jouées et les entrées archivées, sans redemander une interprétation. Une horloge monotone ordonne le jeu, une horloge civile situe le document.
- Les noms et formats internes ci-dessus servent de point de départ. Documenter les choix d’implémentation et prévoir les migrations. Aucun fichier ne doit être chargé automatiquement depuis un chemin local arbitraire.

## 5. Exigences fonctionnelles et critères de réception

Les identifiants ci-dessous reprennent le cahier 1.1. Pour le focus, la mise en attente et l’exécution d’une proposition, appliquer les précisions G01 à G08. Les exemples de code supposent les contrôles déclarés. Le manuel utilisateur reste la référence pédagogique séparée.

### 5.1 — Trois promesses à tenir

La scène reste familière aux artistes qui utilisent Hydra. Glurdy rend accessibles les relations sonores, l’histoire du jeu et les mots qui accompagnent l’image.

#### P01 — Conserver le langage et le rendu

Prendre hydra-synth 1.4.0 comme référence. Tout script existant doit pouvoir être repris tel quel, à entrées, dépendances et environnement équivalents. Préserver arguments omis, ordre, temps, sorties, transparence, feedback et erreurs. Toute différence constatée ouvre une anomalie de compatibilité.

#### P02 — Manipuler les relations entre le son et l’image

Exposer la source sonore, la base, la contribution et le résultat. Un artiste peut prendre la main sur une valeur puis la rendre à la règle. La liaison et ses changements restent identifiables dans le journal.

#### P03 — Garder la mémoire du jeu

Séparer l’état de préparation A1 de la session L1. Enregistrer les gestes réalisés, les horloges et les données de reprise. Livrer un dossier privé et une relecture HTML autonome dont le niveau de fidélité est explicite.

#### P04 — Écrire un poème pendant le set

Le micro-LLM embarqué propose des gestes à partir des mots de l’artiste. Conserver les vers, le code retenu et leurs liens. En fin de set, laisser l’artiste monter une œuvre qui associe écriture et code final.

#### P05 — Limiter strictement le vocabulaire graphique

Extension différée. Dans la v0.19, les anciennes pages 16, 43 et 44, ainsi que tout exemple dépendant de .erode(), .persist(), .project() ou vj.points(), sortent de la phase 1. Ce report des anciennes extensions graphiques ne concerne pas la fenêtre publique de Live. Ne proposer aucun de ces noms dans Vibe, les exemples actifs ou la complétion.

> Le moteur propre sert à observer et à restaurer le jeu. Les commandes vj pilotent l’état. Le mode Libre et l’adaptateur Three.js restent des voies d’interopérabilité facultatives.

### 5.2 — Un fichier, trois espaces, une scène

Ouvrir `glurdy.html` par double-clic dans un navigateur qualifié. Aucun compte, serveur, dossier adjacent ni cache préalable. Afficher Live immédiatement, sans écran de choix initial. Le sélecteur d’espace reste sur le poste privé.

#### A01 — Live, point d’entrée

Ouvrir une scène jouable sans configuration. Accepter le collage de code, un script local ou un instrument préparé. Le premier rendu et l’édition de Code ne dépendent ni de l’initialisation du modèle ni de l’ouverture des outils de Studio ou d’Archives.

#### A02 — Studio, préparation et bibliothèque

Retrouver immédiatement la bibliothèque, les matières et le geste sélectionné. Préparer l’instrument et tester les variations dans un aperçu privé. Studio seul permet le remplacement du modèle, hors session active. Appliquer la préparation en mémoire ou en conserver une copie portable. Voir M01 à M04.

#### A03 — Archives, relecture et édition

Consulter les sets clos de la séance et ouvrir des dossiers externes sur demande. Rechercher, sélectionner et éditer les fragments. La relecture utilise les décisions résolues, sans initialiser le micro-LLM. L’ouverture d’Archives pendant un set ne doit pas décharger le modèle actif ni prendre la sortie publique.

#### A04 — Passer d’un espace à l’autre

Les trois espaces accèdent aux mêmes identifiants et révisions. Passer de Studio à Live rend la préparation disponible. La clôture de Live inscrit le set dans Archives. Une sélection d’Archives rejoint Studio par référence puis copie des modifications. Le changement de vue seul ne valide, ne déclenche et ne clôture rien.

#### A05 — Vérifier le premier lancement

Sur un profil vierge hors connexion, déplacer et renommer le seul HTML. Ouvrir Live, visiter Archives sans inférence, puis interpréter un vers inédit dans Studio et Live avec le même modèle. Vérifier le démarrage sans dépendance voisine. Une panne du modèle exclut le profil de la qualification Vibe. Aucun recours à un service distant.

Une ressource externe demandée pendant le jeu peut exiger une connexion. Le démarrage et toute restitution annoncée autonome doivent fonctionner sans cette ressource distante.

#### A06 — Distinguer répétition, session et navigation

L’ouverture place l’artiste dans Live en répétition. Le jeu direct est disponible sans assistant. Conserver un historique de travail dès le premier geste. Proposer `[ Démarrer le set ]` pour figer A1, créer L1, fixer le modèle et activer le verrou de scène. La première commande de projection publique propose ce démarrage si nécessaire. Ne pas imposer de démarrage pour expérimenter ou sauvegarder une répétition.

`[ Clore le set ]` est une décision explicite. Mettre la projection au noir, sceller L1 et ouvrir sa fiche dans Archives. Laisser le journal en mémoire si l’export échoue. Sortir d’Archives ou déverrouiller un panneau ne démarre pas de nouvelle session.

#### A07 — Préserver un état commun sans confondre les versions

| État | Périmètre | Effet d’une modification |
|---|---|---|
| Projet de travail | Ressources, bibliothèque, dictionnaire et révisions du poème | Une note enregistrée est retrouvée dans les autres espaces. Les autorisations Vibe restent explicites. |
| A1 | Révision de départ du set | Lecture seule pendant et après L1. |
| L1 | Scène jouée, horloge, gestes et journal | Seules les commandes de jeu validées modifient la sortie. À la clôture, conserver les décisions et le texte final. |
| Aperçu | Essai Studio ou lecture privée Archives | État, temps et textures séparés. Aucune émission sonore parasite ni écriture dans le journal de performance. |
| A2 | Variante éditable préparée depuis la sélection | Ne modifie pas A1, L1 ou l’édition du poème. |

Ne pas recopier tous les médias à chaque bascule. Partager les ressources immuables par référence et isoler les valeurs modifiées. Les révisions nécessaires à un état figé restent récupérables. Une suppression signale toutes les références encore utilisées.

#### A08 — Faire durer la scène au-delà de la vue

Le moteur public, l’horloge, l’audio et le journal appartiennent à la session. Démonter une vue ne doit pas interrompre leurs activités. Garder une seule boucle de rendu public, une seule capture de chaque entrée active et une seule instance du modèle de jeu. Préserver les rappels, la sélection, le défilement, le mode de saisie, les brouillons et les propositions en attente. Un résultat tardif reste attaché à son identifiant de passage.

Le premier besoin d’un outil peut déclencher son initialisation locale. Libérer les ressources des aperçus inactifs en priorité. Empêcher la multiplication des abonnements, contextes graphiques et tâches d’inférence. Mesurer séparément la lecture du fichier, le premier rendu et la disponibilité de Vibe.

#### A09 — Verrou de scène

Afficher `[ Scène verrouillée ]` dans les trois espaces pendant L1. La commande de noir public reste accessible même dans une fiche. Le verrou protège le moteur actif tout en autorisant le travail léger.

| Pendant L1 | Comportement |
|---|---|
| Écrire, jouer, importer des matières, rappeler une réserve | Autorisé avec contrôle des ressources et de la cible. |
| Consulter une fiche ou archiver une note | Autorisé. Une note ne réécrit jamais une décision déjà jouée. |
| Retrouver un ancien geste | Lecture privée, puis `[ Réserver dans Live ]` après validation. Aucun lancement au changement de vue. |
| Refaire un index lourd, exporter un gros dossier ou ouvrir un second rendu coûteux | Différer ou suspendre sur alerte de charge. Ne pas lancer automatiquement à la clôture. |
| Installer ou retirer un module, remplacer le modèle, substituer l’instrument entier, redémarrer le moteur ou projeter une autre session | Interdit jusqu’à clôture. Aucune réaffectation implicite de la sortie. |

En cas de saturation, suspendre les aperçus et travaux différables avant de toucher à la projection. Signaler les tâches suspendues et laisser l’artiste décider de leur reprise.

#### A10 — Distinguer mémoire de séance et sauvegarde durable

Un changement d’espace préserve le travail en mémoire. Un rechargement du navigateur peut le perdre. Afficher les modifications non sauvegardées et proposer la sauvegarde adéquate avant toute opération interne qui abandonne l’état. Après fermeture, permettre une restauration par fichier sur profil vierge. Un stockage local facultatif ne remplace jamais l’export autonome. Ne pas promettre de récupération après incident sans essai concluant.

### 5.3 — Retrouver le geste Hydra

Le rendu occupe la fenêtre. Une seule zone de saisie sur l’image alterne entre Code et Vibe. L’artiste retrouve sélection, position et brouillon en revenant dans chaque écriture.

#### L01 — Entrer directement dans le code

Au premier lancement, ouvrir Code avec un exemple sélectionnable en une action. Coller et exécuter sans assistant. Conserver les commentaires et la mise en page. Une erreur désigne sa ligne et laisse tourner la dernière chaîne valide.

#### L02 — Garder les portées d’exécution

Ctrl + Entrée joue la ligne, Alt + Entrée le bloc, Ctrl + Maj + Entrée le document. Dans Vibe, ces gestes ciblent le vers ou la sélection, la strophe et le poème. Une ligne vide reste sans effet. Entrée seule crée une ligne.

#### L03 — Naviguer sans déclencher

F2 retrouve le fragment lié. Depuis un autre vers, la commande permanente `[ Propositions ]` donne accès au clavier à chaque fragment prêt, identifié par son passage, sans resélection du texte source. Maj + F2 ouvre la fiche. Échap revient à la sélection. Ctrl + Maj + H masque le code, F avec les mêmes modificateurs le formate et S capture la sortie. Garder G sans partage automatique. Afficher les alternatives cliquables et signaler les conflits de touches.

> Essai. Coller le même bloc dans Hydra et Live, corriger une erreur, masquer le texte et revenir au vers. Compter les gestes et vérifier qu’aucune étape Studio n’a été imposée.

### 5.4 — Préparer en privé, jouer en public

Le poste de travail contient le texte et les réglages. La seconde fenêtre reçoit la sortie choisie. Une seule horloge pilote les deux vues.

#### L04 — Ouvrir au noir

`[ Projection ]` ouvre ou rappelle une seule fenêtre noire. L’artiste la déplace vers le second écran en bureau étendu et peut demander le plein écran. Après vérification, `[ Montrer ]` révèle o0 ou la sortie choisie, selon le mode de projection actif, sans interface ni son supplémentaire.

#### L05 — Protéger l’image

Afficher le statut privé et garder `[ Au noir ]` accessible en saisie. Prévoir un raccourci réaffectable. Ne jamais recopier le bureau pour produire la sortie. Si la fenêtre est refusée ou fermée, conserver la scène locale. Après une perte détectée, rouvrir au noir. Vérifier le mode miroir avant le set.

#### PJ01 — Changer de mode pendant le jeu

Dans Live, garder le mode actif visible sur le poste de travail. Permettre le changement à tout moment, y compris pendant une transition ou une génération. Modifier uniquement les couches de texte publiques. Conserver le rendu, l’horloge, l’audio, le contenu et la disposition de l’éditeur, la sélection et le point de saisie.

| Mode | Contenu visible par le public |
|---|---|
| Image seule (par défaut) | La sortie visuelle choisie. |
| Image et poème | L’image et le texte du poème, actualisé au fil de la frappe. |
| Image, poème et code | L’image, le poème et le dernier fragment de code effectivement joué, en direct ou via Vibe. |

Le noir masque toutes les couches. Changer de mode au noir prépare la prochaine révélation sans rallumer la projection. Retirer immédiatement toute couche désactivée.

#### PJ02 — Lire le poème dans l’éditeur

Utiliser le texte courant du poème de Live, y compris les vers en cours de frappe, jamais soumis ou jamais joués. Répercuter aussi corrections, effacements et retours à la ligne. Indiquer clairement à l’artiste quand sa frappe est publique. Une modification du poème reste indépendante du déclenchement d’un geste. La navigation vers Studio ou Archives ne change pas la source projetée.

#### PJ03 — Lire le code dans le journal des exécutions

Dans la session active, retenir par ordre d’exécution le dernier événement de statut `joué` provenant de Code direct ou de Vibe. Afficher exactement son champ `codeJoue`. Laisser la zone vide jusqu’à la première exécution, sans exemple ni texte d’attente. En revenant au mode complet, retrouver le dernier succès même s’il est intervenu dans un autre mode. Une erreur, un aperçu, une correction en attente ou un refus laissent ce fragment inchangé.

Transmettre à la fenêtre publique uniquement l’image et les textes autorisés par le mode actif, sous forme de texte littéral. Ne jamais lui envoyer le journal complet, les brouillons de code, les propositions en attente, les fiches, le carnet, le curseur ou les commandes de l’interface.

#### L06 — Jouer une réserve

En mode Jeu, les chiffres rappellent les gestes préparés. En saisie, ils écrivent. Vérifier la révision de la cible au rappel. Si elle a changé, montrer l’écart avant lancement. Une réserve jouée reste disponible. Annuler la dernière intervention ne supprime pas sa trace.

#### L07 — Rendre les commandes lisibles

DM Mono droite, vers plus grands que le code, commandes entre crochets, mode actif souligné. Rendre le focus visible et prévoir 44 pixels de hauteur tactile. Préserver les libellés sans couleur. Les crochets de l’interface restent absents du poème exporté.

### 5.5 — Importer pendant la performance

Hydra accepte des sources vidéo, une caméra, des images, le partage d’écran et des bibliothèques chargées par script. Live doit maintenir ces chemins, y compris si l’artiste arrive sans préparation.

#### I01 — Alimenter la session

Ctrl + O, `[ + Matière ]` ou dépôt préparent un lot. Ctrl + I ouvre les matières. Accepter images, fichiers audio et vidéo, caméra, micro, écran et sources distantes. Demander les accès au geste concerné. Sur refus, conserver la source précédente et offrir un fichier local.

#### I02 — Passer du dépôt à l’image

Afficher vignette, nom, identifiant stable, statut et doublons. `[ Insérer ]` protège le brouillon, `[ Réserver ]` diffère, `[ Jouer ]` applique. Conserver les entrées valides d’un lot partiel. Les noms servent de suggestions dans Vibe. Résoudre explicitement les homonymes. Pour le code, produire les références natives s0 à s3 et montrer les réaffectations.

#### I03 — Accepter une dépendance imprévue

Sur loadScript(url), rechercher la copie déjà associée à cette URL et version. À défaut, afficher origine, effets possibles, besoin réseau et statut de relecture. Après accord, tenter le chargement en mode Libre ou proposer une copie locale. Tester la nouvelle chaîne avant substitution. Signaler les restrictions d’origine ou de décodage.

#### I04 — Isoler le mode Libre

Autoriser JavaScript, bibliothèques, shaders personnalisés et canevas Three.js dans un espace séparé des données privées. N’exposer que les textures, valeurs et événements autorisés. Si une dépendance exige l’accès au document hôte, signaler la limite avant exécution. Aucun chargement Live ne crée de vocabulaire Vibe.

#### I05 — Distinguer analyse et diffusion

`[ Analyser ]` active la mesure après décodage réussi. `[ Diffuser ]` est volontaire. Couper la diffusion conserve les mesures. Journaliser les sources, permissions, erreurs et remplacements. Au terme du set, choisir les ressources à reprendre dans A2 ou dans la bibliothèque personnelle.

> Essai. Jouer un script avec URL en ligne, puis réseau coupé avec et sans copie. Une absence doit être localisée. La scène précédente et le poème restent intacts. Voir les références techniques en fin de document.

### 5.6 — Voir ce que le son fait à l’image

La fonction graphique reste celle d’Hydra. Glurdy rend une relation inspectable et lui attribue une identité stable pour qu’elle puisse être jouée, interrompue et retrouvée.

```js
vj.set("angle", 0.1)
vj.bind("angle", () => a.fft[0], 0.25)
osc(12).rotate(() => vj.get("angle")).out(o0)
```

#### S01 — Décrire la liaison

Déclarer un contrôle angle en radians, domaine de 0 à 1, base 0,10. Associer son identifiant au paramètre de rotation, à la source audio, à la bande, au gain et à la version de la règle. Montrer la valeur mesurée et l’instant de lecture.

#### S02 — Calculer dans un ordre défini

Lire la base après transition. Calculer contribution = gain × mesure. Borner la somme au domaine puis appliquer la priorité manuelle. Pour une mesure de 0,60 et un gain de 0,25, afficher 0,10 + 0,15 = 0,25 rad. Signaler toute saturation.

#### S03 — Préserver le script collé

Pour une expression simple reconnue, montrer la liaison et proposer sa conversion explicite avec aperçu du changement. Pour une fonction JavaScript opaque, afficher la valeur observable et le code original. Ne pas inventer une décomposition ou réécrire la fonction sans accord.

#### S04 — Exposer quatre commandes

vj.get lit le résultat effectif. vj.set fixe la base. vj.bind lie une source et un gain. vj.to fait évoluer les bases en parallèle depuis la valeur courante au déclenchement. Refuser ensemble les cibles invalides ou verrouillées. Durée zéro pour un changement immédiat.

> Le contrôle est déclaré dans Studio ou depuis la sélection dans Live. Le fragment de cette section suppose cette déclaration. Le script Hydra d’origine peut continuer à tourner sans elle.

### 5.7 — Prendre et rendre sans saut

Le son continue pendant que l’artiste intervient. L’interface montre la règle en arrière-plan et la valeur réellement envoyée au rendu.

#### S05 — Prendre à la valeur jouée

À la prise, copier le résultat courant dans la commande manuelle. Ne pas modifier la base ni la liaison. Un contrôleur physique décalé attend de recroiser cette valeur ou agit par déplacement relatif. Aucun saut au premier événement.

#### S06 — Rendre à une règle qui bouge

Au retour, interpoler entre la dernière valeur manuelle et la règle recalculée à chaque instant. Au départ, le poids de la règle vaut zéro. À la fin, il vaut un. Si l’artiste reprend en cours de retour, repartir de la valeur interpolée. Proposer 300 ms, réglables.

#### S07 — Traiter le silence et les coupures

Distinguer une mesure nulle valide d’une entrée perdue. En cas de perte, signaler la liaison et tenir la dernière valeur valide. Garder la prise manuelle possible. Au rétablissement, appliquer la même transition de retour. Horodater chaque changement.

#### S08 — Contrôler la continuité

Prendre à 0,25, déplacer à 0,52 puis rendre pendant que les graves changent. La première valeur de retour vaut 0,52. À mi-course linéaire, si la règle vaut 0,30, le résultat vaut 0,41. À la fin, retrouver la règle du moment. Tolérance de calcul proposée de 0,0001 rad.

### 5.8 — Écrire dans le même espace

Le vers soumis est exactement le texte choisi. Il n’existe aucun second champ de consigne. Silences, ponctuation et passages jamais joués restent dans le poème.

#### V01 — Interpréter au bon moment

Envoyer la sélection, le vers, la strophe ou le poème selon le raccourci. Afficher la portée. Relever soumission, réponse, déclenchement et fin. L’artiste peut continuer à écrire. Une réponse tardive retrouve sa révision sans déplacer le curseur.

#### V02 — Régler la liberté d’interprétation

Fidèle applique les correspondances explicites et signale les absences. Interprétatif, proposé par défaut, autorise une lecture à partir des définitions et du contexte admis. Libre explore le vocabulaire autorisé même sans correspondance. Ces réglages ne changent ni le modèle, ni ses permissions, ni le langage graphique.

#### V03 — Garder la décision visible

Afficher la provenance et les différences. La proposition reste modifiable et disponible sous son passage et via `[ Propositions ]`, même après une nouvelle sélection ou un changement d’espace. Aucun passage par une réserve n’est requis. `[ Aperçu ]` teste une copie. `[ Réserver ]` conserve un geste pour rappel. Le rappel d’une proposition Vibe la présente prête à jouer. La règle G05 prévaut sur L06.

Au choix de `[ Jouer ]`, relire la dernière version corrigée, contrôler les bornes, permissions et révisions, puis déclencher une seule fois. À l’exécution effective, enregistrer le code final, la date et l’heure, le temps de session et les références du passage et de la proposition. Publier ce code selon PJ03. Un échec ne crée aucun événement de statut `joué`.

#### V04 — Préserver la voix de l’artiste

Garder séparés vers source, sortie brute, code corrigé, code effectivement joué. Une réinterprétation crée un événement supplémentaire. Elle ne répète pas le vers dans le poème. Aucun modèle ne réécrit le texte à la clôture.

### 5.9 — Une mémoire locale, mesurée et choisie

Le micro-LLM interprète un passage. Le moteur prend ensuite en charge le geste. Ni le rythme de rendu ni le rappel des réserves ne doivent attendre une nouvelle inférence.

#### V05 — Répartir le budget de contexte

Déterminer sur chaque profil la capacité du modèle, la place de la réponse et le budget de calcul. Garder en priorité le passage demandé, les contraintes, les signatures et les fiches retenues. Ajouter les vers précédents autorisés et les motifs épinglés dans la limite restante. Montrer ce qui a été exclu.

#### V06 — Rappeler un motif ancien

Proposer mémoire désactivée, fenêtre récente ou rappel par recherche locale. Avec accord, retrouver un motif marqué vingt vers plus tôt sans charger vingt vers entiers. Référencer les passages par identifiant et révision. Si le texte demandé seul excède le budget, demander une sélection avant de procéder.

#### V07 — Séparer les mémoires

Le journal peut couvrir une soirée entière. La fenêtre du modèle reste courte. Le fichier autonome limite les ressources embarquées, la mémoire vive limite les données simultanées. Ne pas confondre l’une ou l’autre avec la longueur du poème. Décharger les aperçus avant de dégrader la projection.

#### V08 — Qualifier le modèle embarqué

Intégrer une seule copie du modèle natif, de son moteur, de son tokenizer et de ses notices dans `glurdy.html`. Initialiser l’inférence à la demande. Réutiliser la même instance dans Live et Studio, sans la recréer à chaque navigation. Archives n’a pas besoin d’inférence. Mesurer premier geste, première lecture, pic mémoire, délai médian et p95 sur un set complet. Vérifier l’inférence à froid sans réseau ni cache.

#### V09 — Prévoir l’indisponibilité

Si le modèle échoue, continuer à écrire et à jouer du code ou des fiches déterministes. Signaler les demandes en attente. Ne pas les rejouer en bloc au rétablissement. Ne jamais basculer sur un autre modèle, même natif.

> Essai. Épingler un vers, saturer la fenêtre récente puis l’évoquer plus tard. Vérifier le contexte retenu avant et après retrait de l’autorisation. Les textes exclus doivent disparaître des nouvelles requêtes.

### 5.10 — Préparer un instrument portable

Le travail effectué dans Studio est disponible dans la même application. Hors set, `[ Préparer pour Live ]` vérifie la configuration et la rend disponible sans écrire de fichier. La commande distincte `[ Exporter ]` conserve un seul format portable, avec le modèle natif ou son remplaçant (M01 à M04).

#### ST01 — Rassembler A1

Associer scène de départ, scripts Hydra intacts, bibliothèque, dictionnaire, médias autorisés, paramètres audio, liaisons, réserves, raccourcis et réglages du modèle unique. Joindre les modules qualifiés requis, leurs versions, les fiches retenues et les ressources nécessaires.

#### ST02 — Contrôler la portabilité

Lister pour chaque dépendance son origine, sa taille, ses droits, sa copie locale, ses permissions et son effet en cas d’absence. Distinguer une bibliothèque JavaScript à résoudre, une source à rebrancher et une ressource déjà autonome. Tester sans réseau dans le même profil que Live.

#### ST03 — Appliquer une préparation avant le set

Vérifier en mémoire les références, autorisations, ressources et compatibilités. Une fois la préparation acceptée, revenir dans Live sans rechargement. Figer la version au démarrage de L1. Pendant le set, seule une intervention ciblée explicitement validée peut entrer dans la scène. Un import complet attend la prochaine session.

#### ST04 — Repartir d’une expérience

Depuis Archives, choisir `[ Reprendre dans Studio ]`. Comparer les fiches, passages et réglages avec A1 puis créer A2 en mémoire. Ne pas réécrire L1 ni les versions sur lesquelles ses gestes reposent.

### 5.11 — Un instrument, un seul modèle

Le modèle appartient à l’instrument. Par défaut, utiliser le modèle natif. Le choix fait dans Studio avant le set reste fixe dans tous les espaces pendant L1.

#### M01 — Remplacer dans Studio uniquement

Travailler avec un seul modèle à la fois. `[ Remplacer ]` inspecte un paquet local compatible avant chargement. Vérifier poids, tokenizer, configuration, moteur, droits et empreinte. Annuler laisse le projet intact. Ne pas constituer une liste de modèles de scène.

#### M02 — Avertir avant tout changement

Comparer la référence du modèle natif à celle du candidat. Afficher nom, version, taille ajoutée et effet possible sur les lectures. Exiger une confirmation avant remplacement. Rappeler cet écart lors de la préparation du set et du premier export après changement. Les notes du RAG ne modifient pas le modèle.

#### M03 — Produire un seul fichier .glurdy

Inscrire une seule référence avec son empreinte dans le manifeste. Si la référence native correspond, utiliser les poids intégrés à `glurdy.html`. Sinon, inclure automatiquement le seul remplaçant et ses ressources dans le fichier de données, après test hors ligne. Ne jamais modifier le HTML livré. Bloquer l’export si les droits ou les tests manquent.

#### M04 — Verrouiller la session et tracer

Vérifier la référence au démarrage du set. Aucun sélecteur ni import de modèle dans Live. Pendant L1, même Studio ne peut remplacer le modèle. En cas d’échec, garder Code et le texte Vibe, indiquer la cause et conserver la session sans substitution automatique. Le journal conserve identité, version, empreinte et réglages. Archives rejoue sans les poids.

> Recette. Exporter une fois avec le natif, puis avec son remplaçant. Vérifier la même commande et le même format. Tester annulation, paquet altéré, incompatibilité hors ligne et tentative de bascule pendant L1.

### 5.12 — Une bibliothèque qui parle votre langue

Le RAG personnalisé est une recherche documentaire locale avant interprétation. L’artiste écrit librement. Studio prépare l’index. Le modèle garde ses poids d’origine.

#### BIB01 — Garder une seule zone de notes

Séparer notice technique et note libre. Conserver mots, fragments, blancs et exemples sans formulaire. L’option « Utiliser ce texte pour orienter Vibe » est décochée par défaut. Un commentaire influence une lecture. Une borne contraignante doit être vérifiée par le moteur.

#### N03 — Indexer uniquement ce qui est autorisé

Construire dans Studio un index local de mots, synonymes, exemples et fonctions autorisés. Établir une référence lexicale puis évaluer la recherche sémantique sur des reformulations sans correspondance littérale. Mesurer son apport, son poids, sa latence et sa consommation mémoire. Documenter la méthode retenue et signaler toute indisponibilité de la recherche sémantique. Cette fonction ne nécessite pas de second modèle sélectionnable. Exporter index, version, langue, paramètres et références des révisions.

#### BIB04 — Répondre et expliquer

Live recherche dans les fiches actives avant d’appeler le modèle. Montrer les extraits retenus et leur origine. Si une note est décochée, invalider son index, les extraits et le contexte réutilisé avant la requête suivante. Reconstruire localement un index incompatible.

#### BIB06 — Distinguer conservation, usage et diffusion

Conserver les choix de l’auteur dans sa sauvegarde privée. Importer les notes d’un tiers sans activation. Ne jamais partager un index qui révélerait une note exclue. Reconstruire la version publique à partir des seuls éléments retenus et contrôler son inventaire.

### 5.13 — C08  /  Le contrat de module

Un module peut apporter des ressources, un adaptateur et des fiches candidates. Chaque fiche est une déclaration lisible par Glurdy. Elle ne contient aucune instruction JavaScript exécutable.

```json
{ "id": "flux", "revision": 3, "langue": "fr",
  "mots": ["vague", "ressac"], "vers": ["la mer revient"],
  "fonction": "vj.to", "cible": "angle",
  "arguments": {
    "angle": {"type":"nombre","min":0,"max":1,"valeur":0.4,"unite":"rad"},
    "duree": {"type":"nombre","min":1,"max":12,"valeur":8,"unite":"s"}
  }, "incompatibleAvec": [],
  "notice": "Amener la base de rotation à 0,4 rad en 8 secondes." }
```

#### C08.1 — Valider le manifeste

Exiger format et version de schéma, identifiant stable, version du module, empreinte du contenu, auteur, licence, API compatible, dépendances exactes, droits demandés, ressources, coût mesuré, capacités de reprise et liste des fiches, éventuellement vide. Rejeter les références hors paquet non déclarées.

#### C08.2 — Contrôler chaque fiche

Exiger id unique, révision, langue, mots, au moins un vers d’exemple, fonction qualifiée, arguments typés, bornes ou valeurs permises, contrôle visé, unité, notice et contraintes de coexistence. Vérifier arguments obligatoires, types finis, minimum inférieur ou égal au maximum et valeurs par défaut incluses.

#### C08.3 — Refuser une activation importée

Le statut appartient à Glurdy. À la première installation, chaque fiche est proposée et inactive, y compris si le fichier affirme le contraire. Une cible absente rend la fiche indisponible. Une fiche invalide reçoit un diagnostic précis sans condamner les autres fiches indépendantes.

> Exemple de déclaration de fiche. La cible angle doit être exposée par A1. Les champs du manifeste restent au niveau du module.

### 5.14 — Installer en voyant chaque effet

Studio lit le manifeste avant toute exécution. Le fait de pouvoir charger une bibliothèque JavaScript ne suffit jamais à lui donner le droit d’interpréter un vers.

#### C08.4 — Inspecter séparément les apports

Présenter provenance, version, licence, accès demandés et liste des fiches. Pour chaque entrée, afficher vers témoin, cible, valeurs actuelles et proposées, limites, durée, code généré et conflit éventuel. Tester sur une copie de la scène, sans publication.

#### C08.5 — Activer une fiche à la fois

Après qualification du module, demander une décision distincte sur chaque fiche. Autoriser conserver comme proposition, activer, écarter ou dériver. Aucune commande globale. Journaliser date, acteur local, version, empreinte, identifiant, décision et motif d’échec.

#### C08.6 — Transporter le consentement

Dans une préparation personnelle identifiée, retrouver les décisions exactes de Studio si les versions, empreintes et permissions correspondent. Si la provenance personnelle ne peut être établie, présenter les fiches comme proposées. Une importation tierce ou une nouvelle version ne reprend pas une autorisation par défaut.

#### C08.7 — Vérifier sur deux fiches

Activer « vague » seulement. Revenir dans Live en mémoire, puis répéter après export et réouverture de la préparation personnelle. Le vers lié à « brume » ne doit consulter aucune donnée de sa fiche. Inspecter le contexte sélectionné, le registre des activations et le journal.

### 5.15 — Résoudre un vers sans effacer les nuances

| Composant | Responsabilité |
|---|---|
| Dictionnaire | Restituer les associations explicitement décidées par l’artiste. |
| Recherche sémantique | Retrouver des associations voisines malgré une formulation différente. |
| Micro-LLM | Interpréter les relations entre les éléments du texte et composer un geste. |
| Moteur | Garantir la validité technique et exécuter le geste. |

Ces responsabilités peuvent être testées séparément. Une association explicite qui décrit intégralement le geste peut être restituée sans inférence. Une proximité sémantique fournit une piste et ne crée aucune règle d’auteur. Respecter R01 et R02 avant tout classement par proximité. Exclure les fiches désactivées.

L’artiste associe « marée » à une inclinaison de l’horizon et « nuit » à un assombrissement. La recherche sémantique peut rapprocher « la mer monte » de « marée ». Pour **« la nuit tombe avant que la mer monte »** et **« la nuit tombe après que la mer monte »**, les mêmes fiches peuvent convenir. Ce qui change, c’est l’ordre des mouvements. Le micro-LLM doit pouvoir proposer d’abord l’assombrissement dans le premier cas et d’abord l’inclinaison dans le second.

Le micro-LLM propose un plan structuré à partir du passage et des fiches autorisées. Le plan précise les cibles, les valeurs, les durées et les relations temporelles utiles. Le moteur vérifie l’ensemble avant de présenter le code éditable, puis contrôle sa dernière version au moment de `[ Jouer ]`. Une proposition techniquement valide peut rester une lecture poétique que l’artiste souhaite écarter.

#### R01 — Consulter le dictionnaire d’auteur

Normaliser casse et espaces pour la recherche uniquement. Retenir la correspondance explicite la plus précise parmi les fiches d’auteur actives. Conserver le vers original, y compris les blancs. Une fiche masquée reste consultable dans le détail des alternatives.

#### R02 — Chercher dans les modules activés

Pour chaque expression encore libre, consulter les fiches activées de modules qualifiés. Si deux modules revendiquent « vague », présenter leurs noms, versions, notices et aperçus côte à côte. Aucune priorité à la dernière installation. Suspendre cette interprétation jusqu’au choix.

#### R03 — Traiter les définitions ouvertes

En mode Fidèle, conserver les correspondances explicites et signaler toute relation non résolue. En modes Interprétatif et Libre, rechercher les formulations voisines pour les éléments encore ouverts. Si le texte relie plusieurs associations déjà connues, le modèle peut les composer même lorsque tous les mots clés ont trouvé une fiche. Respecter les décisions explicites de l’artiste. Si la relation demandée est impossible, signaler le conflit sans exécuter une partie du geste.

#### R04 — Quand rien ne correspond

Garder le vers tel quel. Fidèle propose de créer une fiche. Interprétatif indique l’absence de correspondance et propose d’élargir la recherche. Libre peut proposer un geste issu du catalogue autorisé, explicitement signalé comme inédit. Sans proposition valide, maintenir le rendu.

#### R05 — Résoudre pour une fois ou pour la suite

`[ Cette fois ]` ne vaut que pour la demande. `[ Créer ma version ]` copie la règle et ses bornes sous un nouvel identifiant d’auteur, avec un lien de provenance. Valider à nouveau les dépendances. Une mise à jour du fournisseur ne remplace jamais le texte personnel.

#### R06 — Isoler la contribution de chaque composant

| Essai | Résultat attendu |
|---|---|
| Dictionnaire seul | Avec une fiche complète pour « marée », désactiver la recherche sémantique et l’inférence. Retrouver la cible et les valeurs définies, sans départ automatique. |
| Recherche seule | Sans alias déclaré pour « la mer monte », comparer les fiches proposées par les recherches lexicale et sémantique. Vérifier si « marée » est retrouvée et à quel rang. Aucune modification du dictionnaire. |
| Micro-LLM à fiches constantes | Fournir au modèle réel les deux mêmes fiches dans le même ordre, sans relancer la recherche. Soumettre séparément les deux vers témoins du § 5.15. Vérifier que les deux plans inversent l’ordre des gestes et conservent les cibles. Une simple liste de fiches ne suffit pas. |
| Moteur seul | Injecter un plan valide puis une variante dont la seconde valeur dépasse une borne. Vérifier le refus intégral de la variante et le départ unique du plan valide sur `[ Jouer ]`. Répéter après une correction invalide dans l’éditeur. |
| Chaîne complète | Rejouer les deux vers sans imposer les fiches. Comparer les fiches retrouvées, l’ordre proposé et le résultat joué aux essais isolés. Identifier l’étape à l’origine de chaque écart. |

> Exemple. Ressac propose 8 secondes pour « vague ». L’artiste crée sa lecture de 12 secondes. Le même vers retrouve désormais 12 secondes. Désactiver cette lecture révèle à nouveau la fiche de 8 secondes, si elle reste admissible.

### 5.16 — Ce que le module peut connaître

Le moteur de Glurdy lit la fiche. Le module ne reçoit jamais directement le poème pour décider quel mot il reconnaît. Le rapprochement des mots et des règles se fait dans l’application.

#### D01 — Séparer les accès

Une fiche candidate est de la donnée. Elle ne lit ni le carnet, ni le texte, ni le journal. Un adaptateur exécuté reçoit uniquement les arguments validés et les flux désignés. Les vers non joués, les notes privées et les réponses brutes restent hors de son interface.

#### D02 — Limiter le contexte du modèle

Le modèle intégré reçoit le passage soumis, les extraits permis par N03, les signatures admissibles et le contexte autorisé. Une note sélectionnée n’est pas pour autant lisible par le module. Une demande de contexte supplémentaire contenue dans une notice reste du texte.

#### D03 — Contrôler l’exécution

Séparer le moteur privé du contexte Libre, refuser les accès implicites au stockage et au réseau. Filtrer les échanges selon un schéma. Appliquer les limites de l’instrument, même si le module déclare des bornes plus larges. Refuser les ensembles dont les domaines n’ont aucune intersection.

#### D04 — Tracer l’origine exacte

Journaliser l’identifiant et la révision du passage, le profil local, les fiches consultées et retenues, module, version, empreinte, arguments résolus, conflits et décisions. Relier la réponse brute au fragment corrigé et au déclenchement. Les traces privées suivent les règles de diffusion BIB06. Pour chaque proposition Vibe, distinguer correspondances explicites, rapprochements lexicaux ou sémantiques, composition par le modèle et verdict du moteur. Indiquer les étapes omises. Ne pas inventer de réponse brute si le modèle n’a pas été sollicité.

#### D05 — Tester le cloisonnement

Intégrer un mot témoin dans une note privée et un vers jamais soumis. Examiner le contexte envoyé au modèle et les messages de l’adaptateur. Les deux témoins doivent être absents. Autoriser la note pour Vibe seulement et vérifier qu’elle reste absente du module et de l’export public.

> Une dépendance libre qui exige les mêmes privilèges que l’application entière ne peut pas recevoir le statut de module isolé. Expliquer le refus et permettre de conserver le script comme texte.

### 5.17 — Quand une dépendance change

Une intervention invalide ne doit pas laisser une demi-transformation sur scène. La restauration s’appuie sur les versions jouées et sur la dernière chaîne valide.

#### X01 — Retrait d’un module actif

Lister les fiches, variantes, réserves et scènes concernées. Désactiver les fiches dépendantes pour les demandes suivantes. Si une scène l’utilise encore, différer le déchargement jusqu’à la relève ou au noir. Ne pas altérer les versions archivées.

#### X02 — Cible disparue ou signature modifiée

Marquer l’entrée « indisponible » et expliquer la différence. Montrer les références cassées au chargement, à la validation et au rappel. Ne pas réaffecter un nom ressemblant. Exiger une nouvelle validation de la fiche après correction.

#### X03 — Deux modules incompatibles dans un vers

Construire le plan entier avant application. Repérer conflits de versions, ressources exclusives ou commandes concurrentes sur une même cible. Proposer de choisir une lecture, de séquencer les gestes compatibles ou de renoncer. Aucun lancement partiel implicite.

#### X04 — Interruption pendant une proposition

Si une fiche est désactivée ou si la cible change après interprétation, comparer les versions au déclenchement. Invalider les écarts périmés et les recalculer avant accord. Conserver la proposition initiale dans le journal privé.

#### X05 — Archiver et récupérer

Si une fiche ne fait que produire du code natif, rejouer ce code sans installer son module. Si l’effet exige un adaptateur, embarquer la version qualifiée et autorisée ou sa capture. Si les deux manquent, marquer le segment incomplet et préserver ses textes.

> Recette. Retirer Ressac après mise en réserve, changer sa signature, puis combiner deux modules incompatibles. Dans les trois cas, vérifier la sortie précédente, le diagnostic ciblé et la décision horodatée.

### 5.18 — Ce que le moteur doit pouvoir figer

Le noyau est indépendant afin d’observer le temps, conserver les décisions et restaurer l’état. Le langage graphique reste celui de la version de référence.

#### J01 — Sceller le départ

A1 est l’état préparé. Si le jeu commence sans préparation, créer A1 à partir de la scène courante au démarrage du set. L1 contient sa copie logique de départ et son propre journal. Enregistrer versions, ressources, autorisations, graines, paramètres, code, dictionnaire et identifiants des sorties.

#### J02 — Ordonner sans ambiguïté

Chaque événement possède un numéro croissant, un temps monotone depuis le début, une date civile avec décalage horaire, un type, une origine et un résultat. Distinguer saisi, proposé, rejeté, joué, interrompu. Départager deux gestes simultanés par leur numéro.

#### J03 — Restaurer un repère

Capturer aux repères complets les horloges, positions de lecture, tampons de feedback, transitions en cours, états des contrôles et générateurs maîtrisés. Conserver les mesures dans l’ordre où elles ont été utilisées. Si un repère est partiel, repartir du précédent complet et avancer jusqu’à la cible.

#### J04 — Lire la frise

Aligner texte, mesures, gestes, liaisons et états sur un même axe. À droite du présent, distinguer la règle calculable et les mesures connues d’un fichier analysé. Laisser le futur du micro inconnu. Masquer une piste ne coupe pas sa liaison.

#### J05 — Prévenir la perte de données

Afficher le poids accumulé, les postes dominants et les coûts des repères. Proposer une sauvegarde intermédiaire hors cache. En cas de manque de mémoire, espacer les captures avant de réduire le journal des décisions. Indiquer à partir de quel instant la reprise devient partielle.

> Le JavaScript externe peut consulter une horloge ou un hasard que Glurdy ne maîtrise pas. Signaler ces sources. Ne certifier la relecture que des segments vérifiés avec les entrées requises.

### 5.19 — Un dossier privé pour chaque session

À la clôture, mettre la projection au noir, figer le texte et rendre L1 disponible immédiatement dans Archives. Préparer séparément le dossier privé téléchargeable, sans conditionner la consultation à sa réimportation. L’export, son annulation ou son échec ne modifient pas l’original.

```text
session.zip
  manifeste.json        etats/          journal.ndjson
  mesures/              reperes/        ressources/
  bibliotheque/         modules/        ecriture.pdf
  poeme.txt             code-final.js   relecture.html
```

#### F01 — Préparer le dossier complet

Proposer un téléchargement unique session.zip. Afficher le temps du set, les dépendances absentes, les médias retenus, la taille et la destination. Inclure les documents ci-dessus. Générer localement le PDF. Ne pas considérer le téléchargement comme une preuve de réouverture.

#### F02 — Garantir la correspondance

Le manifeste identifie session, versions, schémas, contenus, tailles, empreintes et segments de restitution. Vérifier les fichiers à l’ouverture, signaler toute divergence et permettre de consulter les données saines. Ne jamais exécuter un script à l’inspection.

#### F03 — Distinguer travail et diffusion

Le dossier personnel contient l’intégralité des traces autorisées de la session. `[ Publier ]` produit une copie filtrée. Exclure les secrets, accès locaux, notes privées et ressources sans droit documenté. Le PDF de travail et la bibliothèque complète restent privés par défaut.

#### F04 — Préserver l’autonomie

La restitution HTML intègre ses propres ressources. Les doublons entre cette œuvre et les données de travail peuvent alourdir le ZIP. Afficher le poids avant fabrication et permettre un export documentaire seul, clairement étiqueté comme tel.

### 5.20 — Le PDF « Écriture »

Ce document suit le temps du set. Il permet de lire ce que l’artiste a soumis, ce que le micro-LLM a réellement renvoyé et ce qui a finalement été joué.

```text
21 h  /  E018  /  21:59:54  /  Vibe
Vers soumis    le noir revient par petites vagues
Sortie brute   vj.to({ angle: 0.4 }, 8)
État           corrigé puis joué à 22:00:02  >  E019

22 h  /  E019  /  22:00:02  /  origine E018
Code joué      vj.to({ angle: 0.4 }, 12)

22 h  /  E020  /  22:04:17  /  Code direct
Code joué      osc(12).rotate(0, 0.1).out(o0)
```

#### F05 — Structurer heure par heure

Découper selon les heures civiles locales. Afficher date, fuseau, plage horaire et temps écoulé. Rattacher la soumission à son heure, puis renvoyer à l’exécution si elle tombe dans l’heure suivante. Conserver aussi les heures vides et distinguer un changement de date ou de décalage.

#### F06 — Ne perdre ni la demande ni la réponse

Pour chaque passage envoyé, conserver le texte exact, la sortie brute intégrale si elle existe, le statut et les versions jouées. En cas de refus, préciser « non joué ». Si le modèle échoue, inscrire son erreur. Un code direct figure à son heure sans inventer de vers ou de réponse.

#### F07 — Annexer la bibliothèque de l’utilisateur

Joindre à ce même PDF la bibliothèque privée de la session, y compris les fiches non invoquées, les notes libres, versions, origines, modèles de geste et statuts. Indexer les révisions citées dans le corps. Décrire les médias par identifiant et renvoyer aux originaux du dossier.

> Exemple fictif. Le renvoi E018 relie les deux heures. Le code à 22 h 04 est une intervention indépendante. Reproduire les sauts de ligne et les caractères accentués, même sur plusieurs pages.

#### F08 — Composer le PDF d’archive en LaTeX

Composer `ecriture.pdf` en **LaTeX**, dans une mise en page sobre et élégante. Appliquer au texte courant, aux vers, aux réponses brutes, au code et à l’annexe de bibliothèque un **corps de 10 points** et un **interligne de 1,2**, soit **12 points entre deux lignes de base**. Utiliser `\fontsize{10pt}{12pt}\selectfont` ou un réglage équivalent, sans multiplicateur supplémentaire.

Distinguer les heures et les entrées par les blancs et une hiérarchie discrète des titres. Composer le code en chasse fixe. Préserver les strophes, les retraits et les caractères spéciaux. Traiter les contenus de session comme du texte littéral, sans les interpréter comme des commandes LaTeX. La génération reste locale et hors ligne, sans installation LaTeX requise sur le poste de l’artiste.

### 5.21 — Jusqu’où peut-on rejouer le set ?

Le niveau dépend des entrées conservées, segment par segment. Un fichier HTML peut contenir un lecteur et ses données. Il ne peut pas reconstituer une caméra ou une musique dont aucun enregistrement n’existe.

#### AR01 — Trace documentaire

Conserver textes, codes, horodatage, références, décisions et valeurs. Autoriser recherche et montage. Une référence absente reste localisable. Ce profil ne vaut pas restitution visuelle complète.

#### AR02 — Relecture visuelle par défaut

Ajouter le moteur versionné, les médias visuels nécessaires et autorisés, les mesures effectivement lues, les graines contrôlées et les états de reprise. Rejouer sans micro, réseau ni modèle. Sans audio brut, les influences visuelles sont disponibles mais la piste musicale reste silencieuse.

#### AR03 — Relecture sonore ou captation en option

Proposer d’inclure le son avec autorisation et budget suffisant, ou de le rattacher dans Archives par identité de fichier, repère et décalage ajustable. Une captation d’un segment non déterministe peut garantir son apparence enregistrée. Elle ne rend pas ses paramètres de nouveau éditables.

#### AR04 — Connaître le coût avant export

À titre de calcul, une heure de 8 mesures à 60 Hz en 32 bits occupe 6,91 Mo. Une heure de PCM stéréo 48 kHz, 16 bits, occupe 691,2 Mo. Une piste à 128 kbit/s représente 57,6 Mo. Ces valeurs excluent index, conteneur et surcoût éventuel du HTML.

#### AR05 — Protéger l’exigence du fichier unique

Un seul tampon RGBA8 en 1 280 × 720 pèse 3,69 Mo. Les repères et la vidéo peuvent dominer le coût. Mesurer la mémoire de fabrication et de lecture. En cas de dépassement, proposer de réduire les captures ou le périmètre et recalculer la fidélité avant accord.

> Un fichier incomplet ne doit jamais porter la mention « relecture intégrale ». Si un segment dépend d’une source perdue, l’indiquer sur la frise et laisser accessibles tous les écrits.

### 5.22 — Retrouver un passage, en faire un poème

Archives est un lecteur et une table de montage du texte. Les modifications de la scène, des liaisons et du code destiné à une nouvelle performance se font dans Studio.

#### AR06 — Rechercher un instant

Sélectionner un vers, une commande, une liaison ou un repère. Montrer la forme jouée, l’état de la scène, la provenance, la réponse initiale et le statut du segment. Avancer sans relancer le modèle. Permettre une projection de relecture propre, initialement au noir.

#### AR07 — Monter les fragments

Créer une édition indépendante. Choisir, ordonner, répéter ou retirer des fragments. Chaque élément associe le texte soumis et sa dernière version de code effectivement jouée pour la décision retenue. Montrer les alternatives s’il existe plusieurs exécutions.

#### AR08 — Respecter les absences

Un vers sans exécution peut rester seul. Un code joué directement peut devenir un fragment autonome. Les brouillons jamais soumis apparaissent dans le carnet, à inclure seulement sur choix. La sortie brute du modèle reste dans le dossier documentaire.

#### AR09 — Publier et transmettre

Prévisualiser le poème avec son code final. Exporter une édition lisible en HTML ou PDF et une version texte. La sélection vers Studio conserve les liens de provenance, les médias permis et le repère d’origine. Créer A2 directement en mémoire. En cas de transfert externe, restituer cette même sélection depuis son fichier.

### 5.23 — Ouvrir une archive sur un autre poste

Une reprise fiable doit pouvoir expliquer ses lacunes. Les tests comparent séparément l’ordre des décisions, les valeurs produites et l’image obtenue.

#### T01 — Constituer un set témoin

Préparer A1 avec un fichier son, une liaison, un module et une source locale. Dans Live, jouer du code direct, corriger une proposition, en rejeter une, interrompre une transition et prendre la main pendant une boucle de feedback. Franchir une heure civile.

#### T02 — Vérifier le dossier privé

Comparer les entrées du PDF à celles du journal, y compris les réponses refusées et l’intervention sans vers. Contrôler l’intégralité de l’annexe, les caractères du code et les renvois entre heures. Aucun fragment simplement proposé ne doit apparaître comme joué. Vérifier sur le PDF produit hors ligne le corps de 10 points et les 12 points entre lignes de base dans un vers multiligne, une réponse brute, un bloc de code et une fiche de l’annexe. Tester les caractères réservés de LaTeX et les lignes longues sans débordement.

#### T03 — Déplacer le seul HTML

Sur une seconde machine qualifiée, vider le profil et couper le réseau. Ouvrir uniquement relecture.html. Vérifier trois repères dont une transition en cours. Comparer les contrôles selon S08, l’ordre exact des événements et les images selon le protocole de référence.

#### T04 — Éprouver les absences

Retirer un instantané et vérifier la reprise depuis le précédent. Produire un segment caméra sans capture. Vérifier le signalement. Relier ensuite une piste sonore de même nom mais différente. Demander confirmation avant substitution et préserver les mesures archivées.

#### T05 — Reprendre sans altérer

Dans Archives, réunir un vers, un code direct et une répétition volontaire. Exporter le poème puis transmettre les fragments à Studio. Rouvrir le dossier initial. Vérifier que les fichiers sources et le journal ont conservé leurs empreintes.

> Acceptation. Le lecteur ne réclame jamais la réinstallation d’un module pour lire les écrits. Tout segment annoncé autonome doit se rejouer sans téléchargement, cache initial ou inférence.

#### U01 — Démarrage autonome

Sur profil vierge, ouvrir le seul `glurdy.html` déplacé dans un dossier vide. Couper le réseau avant lancement. Jouer une ligne sans attendre le modèle. Ouvrir Archives puis revenir dans Live. Vérifier qu’aucun poids n’a été chargé en mémoire graphique du seul fait de ces visites. Interpréter ensuite un vers inédit.

#### U02 — Continuité sous charge

Pendant vingt minutes avec projection, son, feedback, transition et inférence, effectuer au moins vingt cycles Live → Studio → Archives → Live. Comparer à un essai identique sans navigation. Mesurer temps d’image, latence, mémoire, ruptures audio et doublons d’événements. Appliquer H04. Vérifier la continuité des horloges, l’absence de rechargement et le maintien de la sortie publique.

#### U03 — Brouillons et réponses tardives

Soumettre un vers, ouvrir Studio avant la réponse et ajouter une note. Revenir dans Live. Vérifier la position du curseur, la révision du vers, la note, la présence d’une seule proposition et l’absence d’exécution. Répéter en modifiant la cible pendant l’attente.

#### U04 — Cloisonnement de la scène

Pendant L1, tenter une installation de module, un remplacement du modèle depuis Studio et une projection d’archive. Ces actions doivent être bloquées sans interruption. Retrouver un geste ancien, le réserver et vérifier qu’il reste sans effet tant qu’il n’est pas joué. Activer le noir depuis chaque espace.

#### U05 — Clôture sans réimportation

Clore L1, annuler le téléchargement et sélectionner un passage dans Archives. Créer A2 dans Studio puis le préparer pour Live. Vérifier les contenus originaux de A1 et L1. Exporter ensuite le dossier de L1 et vérifier son intégrité sur un autre poste.

#### U06 — Distribution et reprise

Contrôler le contenu du répertoire de livraison et l’absence de fichiers obligatoires externes. Ouvrir séparément l’instrument sauvegardé, le dossier de session et le lecteur autonome dans leurs contextes prévus. Vérifier que le lecteur ne contient aucun poids du micro-LLM ni dépendance envers l’application.

### Recette Live — Projection et déclenchement différé

#### REC01 — Parcourir les trois modes

Pendant une animation, parcourir les trois modes dans les deux sens. Avant toute exécution de code de la session, vérifier que la zone de code est vide. Écrire puis effacer un vers sans le soumettre. Jouer ensuite un bloc direct en mode Image seule et revenir au mode complet. Comparer chaque sortie à PJ01. Vérifier la continuité du rendu, la stabilité de l’espace privé et l’absence de tout brouillon de code ou commande. Vérifier aussi le noir sur les trois couches.

#### REC02 — Continuer à écrire pendant la génération

Interpréter un premier vers puis écrire un second pendant la génération. Vérifier que la réponse ne déplace ni le curseur ni la sélection et que la scène poursuit son évolution sans geste supplémentaire. Changer de sélection et retrouver la proposition sans resélectionner le premier vers. Tester `[ Écarter ]`, puis répéter en conservant la proposition pour REC03. En projection du poème, seule la frappe fait évoluer le texte public.

#### REC03 — Distinguer proposition, correction et exécution

En mode Image, poème et code, partir d’un fragment direct déjà joué. Corriger `vj.to({ angle: 0.4 }, 8)` en `vj.to({ angle: 0.4 }, 12)`. Attendre au-delà de huit secondes. Vérifier que le fragment direct reste projeté et que la transition n’a pas commencé. Choisir `[ Jouer ]`. Vérifier un unique départ, une durée de douze secondes et l’apparition du code corrigé dès le déclenchement. Comparer l’heure et le code au journal. La proposition brute reste privée. Vérifier qu’une exécution en erreur ne remplace pas le dernier succès.

### 5.24 — Les preuves à obtenir avant livraison

La compatibilité de tous les scripts est une exigence de produit. Elle ne peut se déduire d’une liste de noms de fonctions ou d’une série de maquettes.

#### H01 — Comparer au moteur de référence

Figer hydra-synth 1.4.0, l’éditeur de référence, les dépendances, le navigateur, le GPU et la résolution. Construire un corpus avec les scripts des artistes et un essai par signature. Injecter les mêmes temps, entrées, graines maîtrisées et séquences de gestes. Remettre les tampons à zéro entre essais.

#### H02 — Comparer des images et le comportement

Tester valeurs omises, fonctions dynamiques, tableaux, ordre des méthodes, modulations, routage multi-sorties, alpha, canevas et feedback. Sur la même pile et à entrées déterministes, comparer les pixels aux images 1, 60 et 600. Viser zéro différence. Documenter les écarts et publier les limites par profil.

#### H03 — Éprouver les ouvertures

Tester webcam, écran, fichier vidéo, image distante, script externe, shader personnalisé et canevas Three.js. Essayer accords et refus, perte de réseau, bibliothèque déjà préparée et URL indisponible. Ne pas élargir le catalogue Vibe. Distinguer une source inaccessible d’une divergence de rendu.

#### H04 — Mesurer le jeu

Cibles à confirmer sur portable 8 Go et GPU intégré, en 1 280 × 720 pendant 20 min : au moins 30 images/s et latence p95 inférieure à 50 ms pour un geste simple. Répéter avec Vibe, import, feedback, journal et sortie secondaire. Publier les pires ralentissements et le pic mémoire.

#### H05 — Comparer le parcours à Hydra

Avec des habitués et des débutants, coller une chaîne, changer une valeur, jouer un bloc, récupérer une erreur puis masquer le code. Noter temps, actions et demandes d’aide. Viser un geste volontaire en moins de dix secondes à l’ouverture. Tester ensuite la bascule F2 et le rappel du vers.

> Critère de décision. Aucun écart inexpliqué sur le corpus déclaré compatible. Un essai omis reste à qualifier. Les objectifs chiffrés sont des seuils proposés et non des résultats de performance.

### 5.25 — Décisions, limites et sources

Les références de cette section documentent les comportements d’origine. Les formats de dossier, commandes de jeu, règles de résolution et seuils décrits dans ce cahier sont des choix de conception de Glurdy.

#### REF01 — Hydra et son éditeur

Le dépôt officiel illustre exécution, raccourcis, sources, rétroaction, JavaScript et bibliothèques externes. Le moteur de comparaison doit être épinglé à la version indiquée, indépendamment de la version courante du site.

#### REF02 — Origine des fichiers et autorisations

Le lancement depuis un fichier local ne garantit pas la lecture automatique des fichiers voisins. Utiliser une sélection explicite et intégrer les ressources de démarrage. La capture d’écran exige une action et un accord renouvelé. Tester le comportement par navigateur.

#### REF03 — Inférence locale

Les caches documentés de WebLLM ne suffisent pas à démontrer le démarrage hors ligne sur profil vierge. Qualifier la lecture directe des ressources intégrées avant d’arrêter le moteur et le modèle. Vérifier également les droits de redistribution.

#### REF04 — Décisions encore soumises aux mesures

Choisir les profils cibles, le modèle quantifié, la stratégie de recherche, la taille viable du HTML, la fréquence des repères et les tolérances intermachines après prototype. Le conditionnement des données et la performance du modèle restent à démontrer.

### 5.26 — Dépôt GitHub, compilation et publication

#### DEP01 — Organiser les sources

Le dépôt GitHub sert à construire, tester et maintenir Glurdy. Dès la passe 1, le README propose deux parcours. L’artiste télécharge `glurdy.html` dans GitHub Releases et l’ouvre localement. Le contributeur récupère les sources et suit la procédure de compilation. Avant la première publication, indiquer clairement le stade du prototype.

```text
glurdy/
├── src/
│   ├── engine/             # Moteur, horloges et état partagé
│   ├── live/               # Édition, jeu et projection
│   ├── studio/             # Préparation et sauvegarde des instruments
│   ├── archives/           # Journal, relecture, sélection et PDF
│   ├── vibe/               # Inférence et résolution des vers
│   ├── library/            # Fiches, dictionnaire et index local
│   ├── audio/              # Analyse et liaisons son → image
│   ├── interoperability/   # Imports, modules et adaptateurs
│   └── ui/                 # Composants communs et raccourcis
├── assets/                 # Polices et ressources embarquées
├── models/                 # Manifeste du modèle natif et licences
├── schemas/                # Formats versionnés et migrations
├── tests/                  # Scénarios et données redistribuables
├── docs/                   # Cahier, manuel et décisions techniques
├── scripts/                # Préparation, compilation et contrôles
├── .github/workflows/      # Vérifications et publication
├── dist/                   # Sortie générée, ignorée par Git
│   └── glurdy.html
├── .gitignore
├── VISION.md               # Intention artistique de Glurdy
├── AGENTS.md
├── DEVELOPPEMENT.md
├── README.md
└── LICENSE
```

Créer les modules au fil des passes. Les trois espaces utilisent les mêmes services pour le rendu, l’inférence, les états et les formats d’échange. Exclure du suivi Git les caches, les secrets et les travaux privés. Corriger les sources puis régénérer le HTML. Toute modification manuelle de la sortie serait perdue à la compilation suivante.

#### DEP02 — Reconstruire à partir d’une révision précise

Documenter dans le README les prérequis, leurs versions et les commandes exactes. Versionner le fichier de verrouillage des dépendances. Pour chaque ressource volumineuse, conserver sa provenance, sa version, sa licence et son empreinte SHA-256. Les poids peuvent être récupérés lors de la préparation du poste de développement. Toute ressource absente ou altérée doit faire échouer la préparation avec un diagnostic précis.

Fournir au dépôt les quatre commandes suivantes sous forme de scripts exécutables. Leur implémentation dépend de la chaîne retenue en passe 1.

| Commande | Résultat vérifiable |
|---|---|
| `./scripts/prepare` | Installe les dépendances verrouillées et vérifie les ressources, y compris les poids et le tokenizer. |
| `./scripts/build` | Après préparation, reconstruit hors ligne le seul fichier `dist/glurdy.html`, avec les scripts, styles, polices, modèle natif, moteurs d’exécution et ressources PDF. |
| `./scripts/test` | Lance les tests automatisés, signale les échecs et distingue les scénarios restant à exécuter sur matériel réel. |
| `./scripts/verify` | Contrôle le contenu de la distribution, calcule son empreinte et teste le HTML isolé sur profil vierge hors réseau. |

> Acceptation. Sur deux copies propres du même commit, avec le même environnement de référence, préparer puis compiler. Les empreintes SHA-256 doivent être identiques. Éliminer les dates variables, chemins locaux et variations d’ordre du fichier produit. Conserver les rapports hors de `dist/`. Vérifier qu’une ressource manquante bloque la compilation sans téléchargement implicite.

#### DEP03 — Encadrer les contributions de Codex

Consigner dans `AGENTS.md` la règle de lecture et d’arbitrage de la section « Références du projet », les commandes de DEP02, les responsabilités des modules et les règles de travail. Lire les consignes applicables et le journal avant toute modification. Rattacher chaque contribution à une passe et aux identifiants concernés. Préserver les travaux en cours et limiter les changements au périmètre annoncé.

Pour une correction, reproduire le défaut et ajouter un test de régression. Pour une évolution de format, fournir une migration et tester l’ouverture d’un document antérieur. Avant remise, reconstruire, exécuter les contrôles concernés et consigner dans `DEVELOPPEMENT.md` les résultats, limites et étapes restantes. La demande de fusion indique les fichiers touchés et la manière de reproduire le résultat. Utiliser uniquement des exemples autorisés dans les tests et les rapports publics.

#### DEP04 — Qualifier et publier une version

À chaque demande de fusion, l’intégration continue prépare un environnement propre et lance les commandes de DEP02. Un échec bloque la publication. Dès la passe 1, mesurer la taille réelle du HTML et vérifier qu’il peut être distribué en un seul fichier par le canal prévu. Signaler toute incompatibilité avant de retenir le modèle natif.

Pour chaque version destinée aux artistes, associer une étiquette Git à un commit qualifié. Après validation de la recette, publier sur GitHub Releases le fichier `glurdy.html` exact qui a réussi les contrôles. Indiquer dans les notes la version du logiciel, le commit, la taille, l’empreinte SHA-256, les profils testés, la compatibilité des documents et les limites connues. Distinguer les versions expérimentales des versions qualifiées pour la scène.

> Acceptation. Télécharger le HTML publié, comparer son empreinte à celle du fichier testé et reproduire U01 dans un dossier vide. En passe 7, vérifier aussi la génération du PDF hors ligne et la réouverture d’une session antérieure. Le parcours de l’artiste ne requiert ni clonage du dépôt, ni serveur, ni installation de dépendances.

## 6. Références techniques et remise

- [Hydra  /  dépôt et éditeur](https://github.com/hydra-synth/hydra)
- [hydra-synth  /  1.4.0](https://www.npmjs.com/package/hydra-synth/v/1.4.0)
- [MDN  /  origines locales](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy)
- [MDN  /  caméra et micro](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [MDN  /  capture d’écran](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)
- [WebLLM  /  stockage local](https://webllm.mlc.ai/docs/user/advanced_usage.html)

### Liste de contrôle à la fin de chaque passe

- [ ] Indiquer les exigences traitées, avec les fichiers modifiés et le moyen de les vérifier.
- [ ] Donner les commandes de construction et de test, les versions et les résultats effectivement observés.
- [ ] Distinguer test unitaire, simulation d’interface, navigateur réel, machine de scène et essai de l’artiste.
- [ ] Relancer les scénarios précédents touchés par les changements. Signaler les régressions et les cas non essayés.
- [ ] Mettre à jour le journal de développement, les choix encore ouverts et la prochaine action vérifiable.

### Définition de la livraison finale

La livraison du produit contient un seul fichier exécutable, `glurdy.html`. Le dépôt GitHub fournit séparément les sources reproductibles, les licences et mentions, les schémas versionnés, les données de démonstration redistribuables, le manuel actualisé, des exemples d’exports et le rapport de recette. Une livraison partielle doit nommer les fonctions absentes et les limites de compatibilité. Un succès en simulation ne suffit pas pour annoncer les performances en concert.

### Consigne de reprise pour une conversation suivante

> Relis d’abord `VISION.md` et les consignes de `AGENTS.md`. Reprends le projet Glurdy à partir de ce cahier, des sources et de `DEVELOPPEMENT.md` si ce fichier existe. Identifie la dernière passe réellement vérifiée et la première preuve manquante. Poursuis le développement à partir de cette preuve, sans recommencer les fonctionnalités déjà validées. Préserve l’autonomie HTML, la compatibilité Hydra, l’unicité du modèle et la confidentialité des données de l’artiste.
