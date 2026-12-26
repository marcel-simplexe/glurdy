# Glurdy

**Écrire un poème en jouant l’image.**

Glurdy est un instrument de livecoding visuel et poétique dans la continuité d’[Hydra](https://hydra.ojack.xyz). L’artiste écrit un vers, Glurdy propose des gestes visuels, l’artiste choisit, corrige et joue. Le code direct reste toujours possible. [Lire l’intention](VISION.md).

## État réel

**Aucun instrument jouable n’existe encore.** Le dépôt contient :

- une page témoin, qui vérifie la chaîne de fabrication d’un HTML autonome. Ce n’est pas une version de Glurdy ;
- des [essais](essais/RESULTATS.md) sur le moteur d’image et sur l’interprétation d’un vers ;
- les documents qui cadrent la suite.

## Prochaine étape

Construire un premier `live.html`, dont le contenu est fixé dans [DECISIONS.md](DECISIONS.md#premier-livehtml). Les [questions ouvertes](DECISIONS.md#questions-ouvertes) indiquent celles à trancher avant de commencer.

## Usage

Sous Linux x86-64, avec la version de Node indiquée dans `.node-version`, depuis la racine :

```sh
./scripts/prepare   # contrôle les sources, installe les outils de test
./scripts/build     # fabrique un HTML par dossier de src/
./scripts/test      # contrôle la fabrication, les documents et l’essai de lecture
./scripts/verify    # ouvre la page témoin hors ligne et actionne son bouton
```

La page témoin est produite dans `dist/temoin.html`. L’intégration continue lance les mêmes commandes sur chaque demande de fusion et joint le résultat. Les bancs d’essai lourds se lancent à part, selon leur propre notice.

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
