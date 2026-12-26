# Glurdy

**Écrire un poème en jouant l’image.**

Glurdy est un instrument de livecoding visuel et poétique dans la continuité d’[Hydra](https://hydra.ojack.xyz). L’artiste écrit un vers, Glurdy propose des motifs visuels, l’artiste choisit, corrige et joue. Le code direct reste toujours possible. [Lire l’intention](VISION.md).

## Le nom

Glurdy emprunte son nom à la *hurdy-gurdy*, la vielle à roue. Sur cet instrument, une main tourne une roue qui frotte les cordes et entretient un son continu, le bourdon. L’autre main, au clavier, y fait naître la mélodie. Jouer, c’est transformer une matière qui ne s’arrête pas.

C’est le geste de Glurdy :

| Vielle à roue | Glurdy |
|---|---|
| La roue, qui tourne sans cesse | la boucle de rendu, qui redessine l’image en continu |
| Le bourdon, toujours présent | l’image en mouvement, qui vit sous les motifs |
| Le clavier, sous les doigts | le lieu d’écriture, où un vers peut devenir un motif |

Comme la vielle, Glurdy ne joue pas seul : la matière continue, mais c’est l’interprète qui lui donne une phrase.

Le mot garde d’autres échos. *Gurdy* désigne en anglais une [manivelle](https://kaikki.org/dictionary/English/meaning/g/gu/gurdy.html), et *hirdy-girdy*, en ancien écossais, le [tumulte](https://www.dsl.ac.uk/entry/dost17730). En français, on y entend *bourdon*, la note qui ne s’arrête pas, et [*ourdir*](https://dictionnaire-academie.fr/article/A9O0964), tendre les fils d’une trame, et d’abord commencer. Ce sont des voisinages de sons, pas une étymologie.

## État réel

**Un premier `atelier.html` prépare un instrument, un premier `recital.html` le joue**, en version 0.1.0. Ils ont passé des contrôles automatiques dans un seul navigateur, avec un micro simulé et un rendu sans carte graphique. Ils n’ont encore été ni essayés sur scène, ni jugés par une ou un artiste. Écho n’existe pas.

Le dépôt contient :

- `recital.html`, dont le [contenu est fixé](DECISIONS.md#premier-recitalhtml) ;
- `atelier.html`, où se préparent la scène de départ, les motifs, le lexique et les images ;
- une page témoin, qui vérifie la chaîne de fabrication d’un HTML autonome. Ce n’est pas une version de Glurdy ;
- des [essais](essais/RESULTATS.md) sur le moteur d’image et sur l’interprétation d’un vers ;
- les documents qui cadrent la suite.

## Prochaine étape

Essayer Atelier et Récital sur un vrai poste, avec du son et un second écran, puis corriger. Les [questions ouvertes](DECISIONS.md#questions-ouvertes) listent ce que cet essai peut trancher.

## Usage

Sous Linux x86-64, avec la version de Node indiquée dans `.node-version`, depuis la racine :

```sh
./scripts/prepare   # contrôle les sources, installe les outils de test
./scripts/build     # fabrique un HTML par dossier de src/
./scripts/test      # contrôle la fabrication, le langage, les fichiers et les documents
./scripts/verify    # joue Atelier, Récital et la page témoin dans un navigateur
```

**Pour jouer** : ouvrir `dist/recital.html` par un double-clic et choisir un « souffleur », le modèle de langage. Écrire un vers comme « La marée monte dans la nuit », puis Entrée : il propose des motifs, à corriger si besoin et à jouer avec Ctrl + Entrée. Sans souffleur, on écrit le code dans « motif ». Le reste est dans « plus », puis « aide ».

**Pour préparer** : ouvrir `dist/atelier.html`, écrire, essayer avec Ctrl + Entrée, enregistrer, puis ouvrir le fichier `.glurdy` dans Récital.

L’intégration continue lance les mêmes commandes sur chaque demande de fusion et joint le résultat. Les bancs d’essai lourds se lancent à part, selon leur propre notice.

## Où trouver quoi

| Document | Contenu |
|---|---|
| [VISION.md](VISION.md) | L’intention et les principes stables |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Les fichiers, les moteurs, les échanges, la vérification |
| [DECISIONS.md](DECISIONS.md) | Les choix, les contradictions relevées, les questions ouvertes |
| [AGENTS.md](AGENTS.md) | Les règles pour contribuer, avec ou sans agent |
| [essais/](essais/RESULTATS.md) | Les mesures et les bancs qui les ont produites |
| [archive/](archive/README.md) | Les anciens documents, qui ne font plus foi |

## Licence

[GNU AGPL](LICENSE), version 3 ou ultérieure.
