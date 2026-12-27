# Architecture

Ce document décrit la cible. `atelier.html` et `recital.html` existent en première version, Écho reste à construire. Atelier gère les images, pas encore les vidéos. Les choix viennent de [DECISIONS.md](DECISIONS.md). Ce qui est marqué *(proposé)* est une piste de rédaction, à confirmer en construisant.

## Trois fichiers

| Fichier | Rôle | Reçoit | Produit |
|---|---|---|---|
| `atelier.html` | Préparer : scène de départ, motifs, lexique | un instrument `.glurdy` | un instrument `.glurdy` |
| `recital.html` | Jouer et projeter | un instrument `.glurdy` | une session `.zip` |
| `echo.html` | Relire et monter le poème | une session `.zip` | |

```text
atelier.html ◀──instrument.glurdy──▶ recital.html ──session.zip──▶ echo.html
```

Chaque HTML est autonome : Hydra et les bibliothèques de Glurdy sont dedans, et il s’ouvre par double-clic, hors ligne. Les trois ne communiquent que par les fichiers d’échange. Pendant un set, seul `recital.html` sert.

Les poids des modèles ne sont pas dans les HTML. Une dépendance que l’artiste charge lui-même, par exemple avec `loadScript(url)`, n’est disponible hors ligne que s’il l’a préparée.

La fabrication assemble chaque dossier de `src/` en un HTML du même nom dans `dist/`. `src/recital/` donne Récital, `src/atelier/` donne Atelier, qui reprend de Récital la scène isolée, les éditeurs et les fichiers, `src/temoin/` une page qui vérifie la chaîne. Les notices des bibliothèques sont dans le HTML, sous « aide ».

## Dans recital.html

```text
motifs de l’artiste, lexique
        │
        ▼
vers ──▶ demande ──▶ moteur d’interprétation ──▶ vérification ──▶ propositions
                                                                       │
                                              l’artiste choisit, corrige, joue
                                                                       ▼
code direct ─────────────────────────────────────────────────▶ scène Hydra ──▶ projection
son ─────────────────────────────────────────────────────────▶      │
                                                                    ▼
                                                                 journal
```

**L’écran** : l’image occupe tout, le texte s’écrit dessus. Deux modes, *vers* pour le poème et *motif* pour le code Hydra, et une action, *jouer*. Les motifs et le lexique viennent d’Atelier, Récital ne les montre pas. Le reste tient en quelques mots qui s’effacent pendant l’écriture. À l’écran, le modèle s’appelle *souffleur* et la session *trace*.

Sans fichier `.glurdy`, Récital s’ouvre sur un instrument standard intégré.

La scène ne dépend jamais du moteur d’interprétation. Elle démarre, réagit au son et accepte le code direct sans lui. Une interprétation lente ou en échec laisse l’image, le curseur et la saisie intacts.

La fenêtre de projection ne reçoit que l’image et les textes que l’artiste a choisi de montrer. Propositions en attente, brouillons et réglages restent sur l’écran privé.

**Une image** de l’instrument s’appelle par son nom avec la fonction d’Hydra : `s0.initImage("port")`. Une adresse web marche comme dans Hydra, un nom inconnu se signale. Le clic sur une vignette écrit ce code sous « // image », avant le motif. Le modèle ne reçoit ni les images, ni leur nom, ni les motifs qui en chargent une ([images.js](src/recital/images.js)).

**Le vers dans l’image** s’obtient avec « jouer avec le vers », à chaque fois que l’artiste le demande. La scène reçoit alors ce vers, et lui seul, le dessine sur une toile et la dépose dans `s3`, une source d’Hydra. Récital ajoute `.layer(src(s3)…)` et sa durée après l’image de départ du motif, qui transforme donc le texte avec elle. Un motif appelé par son nom est remplacé par son code. Le résultat s’inscrit dans « motif », où l’artiste peut déplacer ou retirer ce morceau. Jouer un motif sans le vers le fait disparaître.

**« Code affiché »** suit le même chemin, pour chaque motif joué : la scène reçoit le vers et les lignes à lire, et dépose le code dans `s2`. Récital ajoute au motif une ligne qui superpose `s2` et `s3` et les fait paraître puis s’effacer ([texte.js](src/recital/texte.js)). Si le motif place déjà `s2`, il reste tel que l’artiste l’a composé. Éteindre le mode vide les deux toiles aussitôt.

## Les moteurs d’interprétation

L’artiste en choisit un, ou aucun.

| Moteur | Où tourne le modèle | Réseau | Ce qui sort du poste |
|---|---|---|---|
| Aucun | | aucun | rien |
| Navigateur | dans `recital.html` | premier téléchargement depuis Hugging Face, puis cache | la requête de téléchargement, aucun texte |
| Machine | Ollama ou LM Studio | local | rien, si le service est bien sur la même machine |
| Distant | service du fournisseur | à chaque demande | le contenu de la demande |

Tous remplissent le même contrat *(proposé)* : recevoir une demande, rendre zéro, une ou plusieurs propositions en texte, pouvoir être interrompus. Le reste de Glurdy ignore quel moteur a répondu, sauf le journal, qui le note.

**Clé API.** Elle reste en mémoire et disparaît à la fermeture. Elle n’entre ni dans l’instrument, ni dans la session, ni dans le journal, ni dans le stockage du navigateur. Le code de l’artiste ne doit pas pouvoir la lire : voir [l’isolation](#le-code-de-lartiste).

**Moteur distant.** Glurdy annonce le destinataire et le contenu exact de l’envoi. Un vers ou une note qui n’est pas l’objet de la demande n’y figure que si l’artiste l’a autorisé comme contexte.

**Cache.** Un essai avec Chromium 143 ouvrant des fichiers locaux donne trois contraintes ([détail](essais/RESULTATS.md#stockage-et-calcul-depuis-un-fichier-local)) :

- le cache survit à la fermeture et reste lisible par tous les HTML ouverts depuis le disque. Il convient à des poids publics, à rien de privé ;
- le calcul sur plusieurs fils n’est pas disponible depuis un fichier local, ce qui ralentit une exécution sur processeur ;
- le premier téléchargement doit avoir lieu avant le concert. Récital doit dire clairement si les poids sont présents.

## Du vers à la proposition

**Le motif** est composé par l’artiste dans Atelier, avec les fonctions d’Hydra ou tout autre code, par exemple une scène Three.js. Il a un nom, une phrase qui dit ce qu’il évoque, des réglages bornés s’il en faut, et son code en dessous :

```text
motif houle(hauteur 0..2) : Soulève la surface de l’eau.
src(o1).modulate(noise(hauteur), 0.2).out(o0)
```

Il se joue par son nom, `houle(1.5)`. Le modèle connaît le nom, la phrase et les bornes. Il peut appeler le motif, seul et tel quel. Le code du motif n’entre jamais dans la demande. `geste` et `fonction` sont acceptés à la place de `motif`.

**Le lexique** dit au modèle ce que chaque fonction évoque pour l’artiste. Il s’écrit dans Atelier, comme un texte :

```text
lexique de la couleur
brightness : jour, éblouissement ; plus bas, nuit
```

Une fonction sans entrée reste permise, sans indication de sens. Le lexique fait partie de l’instrument et part avec chaque demande.

**La demande** réunit le vers, le lexique et la liste fermée : fonctions visuelles d’Hydra, tableaux de valeurs, son et motifs de l’artiste.

**La proposition** est un texte fait uniquement d’appels à cette liste, par exemple :

```js
osc(12, 0.1).rotate(0.4).out(o0)
```

Elle s’affiche près du vers et garde son lien avec lui. Quand l’artiste modifie le vers, la proposition reste rattachée au texte d’origine *(proposé)*.

**La durée** s’écrit avec Hydra. Un tableau remplace un nombre : `rotate([0, 0.4].fast(0.2).smooth())` va et vient entre 0 et 0,4, dix secondes par valeur. Pour un mouvement qui s’arrête, l’artiste compose un motif qui rend une valeur (`return …`) et le place dans un autre. Un tel motif n’est pas proposé au modèle.

**Le son** peut piloter une valeur, dans le code de l’artiste comme dans une proposition. L’artiste peut prendre cette valeur à la main, puis la rendre au son. Récital reconnaît ces valeurs parce que leur calcul lit `a.fft`, `a.bins` ou `a.vol`, que le code vienne du raccourci d’Hydra `a0(force, départ)`, employé par le modèle, ou d’une fonction libre. Il les affiche en bas de l’écran : les glisser les prend, « rendre » les ramène au son en 1,5 seconde. Le journal note chaque prise et chaque retour.

**La correction** se fait dans le texte de la proposition. Dès que l’artiste le modifie, c’est son code : la liste fermée ne s’y applique plus. **Jouer** envoie ce texte à la scène.

## La vérification du code généré

Une grammaire peut guider le modèle pendant qu’il écrit. Elle ne suffit pas : tous les moteurs ne l’acceptent pas sous la même forme, et une sortie bien formée peut rester hors limites. **La vérification après coup est donc la seule garantie, la même pour tous les moteurs.**

Elle s’applique avant toute exécution, sur le texte, sans l’évaluer *(étapes proposées)* :

1. analyser la syntaxe et n’accepter que des appels enchaînés et leurs arguments ;
2. refuser tout nom absent de la liste fermée ;
3. contrôler le nombre, le type et les bornes des arguments ;
4. refuser la proposition entière au premier écart, sans réparation silencieuse ;
5. n’appeler la scène qu’après l’action Jouer.

Une proposition refusée n’est pas présentée comme jouable. Si l’exécution échoue malgré tout, la dernière image valide reste en place.

Cette vérification garantit que le code est permis. Elle ne garantit ni que l’image soit visible, ni qu’elle réponde au vers.

## Le code de l’artiste

Il reste libre : JavaScript, `setFunction()`, shaders, bibliothèques. Il ne passe pas par la liste fermée.

Cette liberté impose une séparation. Du code ouvert dans la même page que l’interface pourrait lire la clé API, les notes privées et le journal. La scène doit donc s’exécuter dans un contexte isolé, sans accès implicite aux données privées. Un essai avec une `iframe` en bac à sable a bien bloqué une lecture directe, sans qualifier l’isolation complète ([détail](essais/moteur/README.md)). Récital retient ce mécanisme :

- la scène est une `iframe` en bac à sable, d’origine distincte, qui ne reçoit que du code à jouer, des mesures de son, la souris, les images captées à sa demande et les touches frappées dans l’éditeur du motif. Elle reçoit un vers seulement quand l’artiste le joue dans l’image. Elle ne reçoit jamais les touches du poème ni de la clé ;
- le son reste dans Récital, qui n’en transmet que des mesures de volume. Il vient d’une entrée audio, ou d’un onglet ou de l’ordinateur dans Chrome et Edge ; l’image que le navigateur oblige alors à partager est coupée aussitôt ([son.js](src/recital/son.js)). Le réglage de la source s’applique à ces mesures avant l’envoi, donc avant ceux que le code de l’artiste fait sur `a`. Le navigateur refuse la caméra et l’écran à un cadre isolé : la page les ouvre quand le code joué les demande, avec l’accord du navigateur, et passe les images à la scène ([captures.js](src/recital/captures.js)) ;
- ce cadre n’a pas de stockage : `localStorage` y échoue. Les images et vidéos enregistrées par `screencap()` et `vidRecorder` se téléchargent ;
- le cadre hérite de la politique de sécurité de la page, qui doit donc permettre du code libre. Une fois la scène ouverte, Récital s’interdit à lui-même toute évaluation de texte ;
- la scène partage le fil de calcul de Récital : **une boucle sans fin dans le code de l’artiste fige tout**.

La projection est une seconde fenêtre qui reçoit une copie de l’image.

## Les formats

Les deux fichiers portent un nom de format et un numéro de version entier, lus avant tout le reste :

```json
{ "format": "glurdy-instrument", "version": 7 }
```

```json
{ "format": "glurdy-session", "version": 5 }
```

L’instrument est en version 7. Jusqu’à la version 6, il ne contenait pas d’images. Jusqu’à la version 5, Glurdy ajoutait `vers()` et `son()` à Hydra : un instrument qui s’en sert les reçoit à l’ouverture comme ses propres motifs, et Récital ou Atelier l’annonce. En version 4, un motif s’appelait « geste ». Jusqu’à la version 3, il contenait des correspondances « mot : note » et des fonctions : à l’ouverture, elles deviennent des motifs, la note devenant la phrase, et Récital ou Atelier l’annonce. Un nom déjà pris reçoit un numéro, comme `cube_2`. Un instrument de version 1 reçoit le lexique de départ, et celui de version 2, mêlé au reste, en est séparé. Dans la session, une proposition ouverte sans être jouée se note `modifier`, et `jouer` dit si le vers était montré (`texteMontre`). Depuis la version 5, `image ajoutée` note celle qui arrive en jeu ; une image montrée se lit dans le code joué. Jusqu’à la version 3, un motif pouvait être gardé dans Récital, noté `fiche` en version 1, `geste` en version 2 et `motif` en version 3. Les champs sont ceux de [fichiers.js](src/recital/fichiers.js). Règles communes : une version plus récente que le lecteur est refusée avec un message clair ; une version antérieure est convertie en mémoire, sans modifier le fichier ; l’ouverture d’un fichier n’exécute rien.

| | Instrument `.glurdy` | Session `.zip` |
|---|---|---|
| Contenu | scène et code, motifs et lexique, images, sorte de moteur utilisée | instrument de départ et de fin, journal, poème |
| Jamais dedans | clé API, poids de modèle | clé API, poids de modèle |
| Nature | transmissible, en clair, images comprises | privé, contient tous les textes, en clair |

**Le journal** est une suite ordonnée d’événements horodatés : vers, demande, moteur et modèle utilisés, proposition brute, résultat de la vérification, correction, code joué, erreur, proposition ouverte dans « motif » sans être jouée. Il distingue toujours ce que le modèle a proposé de ce que l’artiste a joué. Écho relit ces décisions sans interroger de modèle.

## La dépendance à Hydra

Glurdy embarque `hydra-synth` 1.4.0, sans modifier ses sources. Une enveloppe autour de ses sorties observe le temps et les tampons. C’est la voie retenue après comparaison de [trois moteurs](essais/moteur/README.md).

- **Ce que Glurdy y gagne** : le langage, les scripts et les habitudes des artistes d’Hydra.
- **Ce que cela impose** : la licence [AGPL](LICENSE), et une vérification des points d’accroche à chaque changement de version.
- **Ce qui n’est pas établi** : la couverture complète du langage, la reprise exacte d’une scène avec rétroaction, le comportement sur d’autres navigateurs.

Hydra échoue parfois en silence, et Glurdy doit le détecter lui-même :

- `loadScript()` ne signale pas l’échec d’un chargement ;
- un motif qui ne compile pas laisse l’ancienne image en place, avec un simple message dans la console. Sans contrôle, Récital annoncerait et consignerait comme joué un motif qui ne l’a pas été.
