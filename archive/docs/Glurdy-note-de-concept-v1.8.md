> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../../README.md).

# Glurdy — Écrire un poème en jouant l’image

*Note de concept pour une discussion critique · Décembre 2026 · D’après le cahier de développement v1.8*

## Vision artistique

Glurdy est un instrument de livecoding visuel et poétique qui s’inscrit dans la continuité d’Hydra.

Sur scène, l’artiste improvise un texte et des images. Chaque vers peut devenir un geste visuel, interprété par un petit modèle de langage embarqué localement, à partir d’un répertoire de fonctions et d’associations poétiques que l’artiste enrichit au fil de sa pratique.

Une métaphore peut infléchir un mouvement, une répétition entretenir une boucle, un vers suspendre une transformation. L’artiste reste libre de modifier le code proposé, de le jouer au moment choisi, de l’écarter ou de programmer directement dans le langage d’Hydra.

Le son traverse également l’image. L’artiste peut saisir les relations qui les unissent, les infléchir, les suspendre et les rendre au mouvement de la musique.

L’image nourrit à son tour l’écriture. Le public peut assister à cette conversation entre les mots, le code et la matière visuelle.

Chaque performance laisse une trace. Les vers, les gestes et les transformations sont conservés dans une archive à partir de laquelle l’artiste peut composer un poème autonome et préparer ses prochaines improvisations.

Glurdy emprunte son nom à la hurdy-gurdy, la vielle à roue. Comme elle, il entretient une matière continue que les doigts de l’interprète viennent transformer.

La roue est devenue une boucle de rendu. Le bourdon, une image en mouvement. Le clavier, un lieu d’écriture.

*Texte de référence repris de [VISION.md](../VISION-ancienne.md).*

## Le pari de Glurdy

Pour un artiste habitué à improviser en code avec Hydra, que change le fait d’écrire en vers ? Le pari de Glurdy est qu’un même vers peut avoir deux vies. Sur scène, il suggère un geste visuel que l’artiste décide de jouer. Après le concert, il peut tenir sa place dans un poème, même séparé de l’image.

La question décisive est celle de l’écriture. **Le texte garde-t-il une liberté poétique quand on attend de lui un effet précis, au bon moment ?** Glurdy propose de laisser chaque artiste construire peu à peu son propre rapport entre les mots, le son et l’image. Le projet est au stade de la spécification. Les performances et les usages décrits ici restent à éprouver.

## Une minute de jeu

*Scène fictive, destinée à rendre l’interaction discutable.*

Dans Studio, une artiste a associé le mot « marée » à une inclinaison lente de l’horizon. Dans son instrument, le contrôle `angle` pilote la rotation de l’image. Les basses font légèrement osciller cette valeur.

Le soir, elle ouvre Glurdy. L’image occupe l’écran, le code se lit en surimpression. Elle choisit de projeter l’image, le poème et le dernier code joué. Elle passe à l’écriture Vibe et tape un premier vers.

> la marée entre sans bruit

Elle presse **Ctrl + Entrée**. Pendant que Glurdy retrouve sa fiche « marée », elle poursuit son écriture. Le public voit apparaître le deuxième vers au fil de la frappe.

> les verres restent droits

Une proposition privée apparaît sous le premier vers. Le curseur reste au bout du deuxième.

```js
vj.to({ angle: 0.4 }, 8)
```

Elle retrouve la proposition sans resélectionner le premier vers et remplace `8` par `12`. Le public voit toujours le code précédent. Elle attend que la basse se taise, puis choisit **[ Jouer ]**. L’horizon commence à s’incliner pour douze secondes. Au même instant, le code corrigé apparaît sur l’écran public. Le second vers reste sans geste.

À la reprise des basses, elle choisit **Prendre** pour tenir l’horizon à sa valeur courante, puis **Rendre** pour laisser le son reprendre progressivement la main. Plus tard, dans Archives, elle place « les verres restent droits » avant « la marée entre sans bruit ». Ce montage laisse intact le déroulement du concert.

Une fiche suffit à expliquer le mouvement de l’horizon. Pour comprendre ce que le micro-LLM apporte au jeu, il faut lui demander de composer plusieurs gestes à partir des relations exprimées dans un vers.

## Ce que Glurdy ajoute à la pratique d’Hydra

**Une écriture qui agit sur la scène.** Vibe désigne la manière d’écrire le poème dans Glurdy. Le passage lui-même sert à demander une interprétation. L’artiste lit la proposition, la corrige, la joue ou l’écarte. Il peut aussi jouer directement son code Hydra, avec les raccourcis familiers de ligne, bloc et document. Une réponse tardive ne prend jamais la main sur le clavier ou la projection.

**Des liaisons son → image que l’on peut saisir.** Dans un script, la part du son dans un mouvement peut être difficile à isoler en plein jeu. Glurdy rend visibles la source, la valeur de base, la contribution du son et le résultat. L’artiste peut intervenir sans réécrire la formule. Les prises et restitutions sont horodatées. Leur continuité perceptible est un critère de réussite.

**Une mémoire exploitable après le set.** Une frise relie les vers aux propositions, aux corrections, aux exécutions et aux gestes manuels. L’artiste peut retrouver un instant, reprendre une préparation ou monter un poème. L’édition associe chaque vers retenu au code effectivement joué, le cas échéant. Un vers seul et un fragment de code direct ont aussi leur place.

## Un instrument, trois espaces

Glurdy s’ouvre sur **Live**. L’artiste peut immédiatement coller un script et jouer. L’interface privilégie l’image, une typographie monospace et des commandes discrètes entre crochets. Une seconde fenêtre projette l’image seule par défaut. À tout moment, l’artiste peut y ajouter le poème en train de s’écrire, puis le dernier fragment de code effectivement joué en direct ou via Vibe. La zone de code reste vide jusqu’à la première exécution. Les propositions en attente, les brouillons de code et les commandes restent privés. Ces changements préservent le rendu et l’espace de travail. Pendant le set, la scène continue de tourner quand l’artiste change d’espace. Le modèle et l’instrument actif restent verrouillés. Un média peut être préparé à la volée puis introduit sur décision explicite.

**Studio** sert à préparer la scène, les médias, les liaisons, les scripts et surtout la bibliothèque personnelle. Chaque fonction peut recevoir des notes libres, des exemples et des associations poétiques. L’artiste choisit les textes qui peuvent orienter Vibe. Il peut exporter son instrument au format `.glurdy` pour l’emporter sur un autre ordinateur.

**Archives** ouvre le set dès sa clôture ou importe une session antérieure au format `.zip`. L’artiste y compose une édition du poème et peut renvoyer une sélection dans Studio pour préparer le prochain set. La préparation initiale et la performance originale restent intactes. Le passage entre espaces se fait en mémoire. La conservation durable passe par une sauvegarde explicite.

## Comment les mots deviennent des gestes

| Composant | Responsabilité |
|---|---|
| Dictionnaire | Restituer les associations explicitement décidées par l’artiste. |
| Recherche sémantique | Retrouver des associations voisines malgré une formulation différente. |
| Micro-LLM | Interpréter les relations entre les éléments du texte et composer un geste. |
| Moteur | Garantir la validité technique et exécuter le geste. |

L’artiste associe « marée » à une inclinaison de l’horizon et « nuit » à un assombrissement. La recherche sémantique peut rapprocher « la mer monte » de « marée ». Pour **« la nuit tombe avant que la mer monte »** et **« la nuit tombe après que la mer monte »**, les mêmes fiches peuvent convenir. Ce qui change, c’est l’ordre des mouvements. Le micro-LLM doit pouvoir proposer d’abord l’assombrissement dans le premier cas et d’abord l’inclinaison dans le second.

Si une fiche décrit déjà le geste complet, Glurdy peut le proposer sans appeler le modèle. Dans tous les cas, l’artiste garde la main sur le code et sur le moment du déclenchement.

Le dictionnaire d’auteur a priorité. Viennent ensuite les fiches de modules tiers que l’artiste a activées une à une après aperçu. Si deux modules revendiquent la même expression, Glurdy expose les deux lectures et attend un choix. Le journal conserve la fiche, le module et sa version.

Pour les passages encore ouverts, un **petit modèle de langage embarqué** peut proposer un geste à partir des fonctions disponibles et des extraits autorisés de la bibliothèque. Studio prépare un index de recherche local, selon le principe du RAG. Annoter une fonction enrichit le contexte que le modèle peut consulter sans réentraîner celui-ci. Les notes privées sont exclues par défaut. Les fiches tierces n’ont pas libre accès au carnet ou au poème.

L’artiste règle la liberté d’interprétation. Face à un vers inconnu, Glurdy peut inviter à créer une fiche, proposer d’élargir la recherche ou suggérer un geste inédit dans le catalogue autorisé. Les bornes techniques sont contrôlées par le moteur. En l’absence de proposition valide, le vers reste écrit et la scène poursuit son cours.

## Les choix techniques qui engagent le projet

| Choix | Intérêt et difficulté à vérifier |
|---|---|
| Un seul `glurdy.html` autonome | Les sources modulaires sont assemblées puis distribuées via GitHub Releases. L’application doit démarrer hors ligne sur un poste vierge. Le poids du modèle et des outils de composition du PDF pourrait compromettre cette simplicité. |
| Moteur propre compatible avec hydra-synth 1.4.0 | L’objectif est de reprendre les scripts à l’identique, à dépendances et entrées équivalentes. Le moteur doit exposer horloges, graines et états pour la reprise. La fidélité du rendu, notamment des boucles de rétroaction, reste à démontrer. Aucune nouvelle méthode graphique en première version. |
| Un modèle local par instrument | Le modèle natif peut être remplacé dans Studio après avertissement. Il reste fixe pendant le set. Le code direct doit être jouable avant le chargement du modèle et en cas d’échec de l’inférence. Il faut mesurer la concurrence entre rendu et génération. |
| Ouverture contrôlée | JavaScript libre, shaders et adaptateur Three.js sont facultatifs. Studio vérifie les dépendances, les droits et la disponibilité hors ligne. Une source distante ou une caméra peut rester indispensable à un script particulier. |
| Relecture fondée sur les décisions enregistrées | Le lecteur rejoue le code retenu et les mesures conservées sans relancer le modèle. Sans piste sonore enregistrée, l’influence des basses peut être visible dans une relecture silencieuse. Les passages incomplets doivent être signalés. |

À la fin du set, trois objets répondent à trois usages. Le **dossier privé** conserve les états et le journal. Son PDF chronologique, composé localement en LaTeX, reprend heure par heure les vers soumis, les réponses brutes et le code joué, y compris les interventions directes. La bibliothèque figure en annexe. Le **lecteur HTML autonome** permet de transmettre une relecture sans embarquer le modèle. Le **poème** résulte des choix de montage de l’artiste.

## Une première expérience pour éprouver l’idée

Proposer à des artistes familiers d’Hydra quatre improvisations courtes sur une même matière sonore, en variant l’ordre des essais. Conserver les mêmes contrôles et la même scène de départ. Comparer le code direct, Vibe avec le seul dictionnaire d’auteur, puis avec la recherche sémantique en plus, enfin avec les deux fonctions et le micro-LLM. Introduire à chaque fois un imprévu musical et, dans les trois essais Vibe, une image poétique absente du dictionnaire.

Observer les occasions de jeu manquées, les corrections, les abandons et les retours au code. Mesurer aussi le temps de préparation des fiches, le délai de réponse et les irrégularités du rendu. Le lendemain, proposer à chaque artiste de composer un texte qu’il aurait envie de partager. Lui demander quels vers il garde, lesquels il a écrits pour se faire comprendre de la machine, et pourquoi. Alterner image seule et projection du poème. Demander aux artistes si le fait de rendre la frappe publique change leur manière d’écrire, puis aux spectateurs à quel moment ils ont perçu le lien entre vers, code et mouvement.

Si les artistes reviennent au code aux moments décisifs, examiner le coût du double geste. Si les gestes composés par le modèle n’apportent rien de plus que les fiches retrouvées par la recherche sémantique, réexaminer le poids de son embarquement. Si l’archive est utile mais qu’aucun texte ne mérite d’être repris, la promesse poétique reste à construire.

## Question à transmettre avec cette note

> Évalue Glurdy du point de vue d’un artiste de live coding, puis d’un concepteur d’instruments numériques. Quelle est la raison la plus convaincante de l’adopter quand on utilise déjà Hydra ? Quelle objection menace le cœur du projet ? Examine en particulier la liberté d’écriture, le rythme du geste Vibe → code → exécution, l’apport propre du micro-LLM et la pertinence d’un moteur compatible développé séparément. Distingue ce qui est souhaitable, ce qui paraît faisable et ce qui demande une preuve. Propose enfin le plus petit prototype capable de mettre la promesse en défaut et indique ce que tu retirerais de la première version.
