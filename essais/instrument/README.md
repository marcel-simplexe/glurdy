# Propositions pour le premier Récital

**Validées par le créateur du logiciel le 26 décembre 2026**, et inscrites dans [DECISIONS.md](../../DECISIONS.md). La page d’essai permet de les juger à l’œil. Le code vit désormais dans `src/recital/`.

```sh
./scripts/prepare
npm ci --prefix essais/instrument --ignore-scripts --no-audit --no-fund
node essais/instrument/build.js    # produit reports/essai-gestes.html
node essais/instrument/mesure.js   # contrôle la page et les bornes
```

## 1 · L’instrument standard

Une scène, un horizon ondulant, et huit motifs : marée, nuit, brume, orage, braise, verre, souffle, mémoire. [Leur code](../../src/recital/standard.js). Les mots et les motifs sont inventés pour l’essai.

**La règle** : la scène vit dans la sortie `o1` d’Hydra, et chaque motif la transforme vers `o0`, celle que l’on voit. La scène continue donc sous le motif.

**Sa limite** : un motif remplace le précédent. Jouer « nuit » après « marée » redresse l’horizon d’un coup. Pour cumuler les deux, il faut écrire un motif qui les réunit.

## 2 · Les bornes des fonctions Hydra

[Une plage par argument](../../src/recital/bornes.js), pour 51 fonctions. Elles visent des images lisibles plutôt que tous les extrêmes. Elles ne concernent que le modèle.

- **`sum()` est écartée** : elle ne compile dans aucune des quatre écritures essayées avec `hydra-synth` 1.4.0.
- `invert(0.5)` donne un gris uni, et `a()` une image presque blanche sur une scène opaque. Elles restent permises.
- Les vitesses sont limitées, mais cela **ne garantit pas** l’absence de clignotement, dangereux pour les personnes photosensibles.
- Les valeurs liées au son n’ont pas été essayées.

## 3 · La fonction de durée

Essayée ici, puis [retirée de Glurdy](../../DECISIONS.md) au profit du seul vocabulaire d’Hydra.

```js
rotate(vers(0, 0.5, 10))   // de 0 à 0,5 en 10 secondes
```

- **Trois valeurs : départ, arrivée, secondes.** Le départ est écrit, car sa valeur neutre change selon la fonction : 0 pour une rotation, 1 pour une taille.
- **Le mouvement est adouci** au départ et à l’arrivée, puis l’image tient la valeur d’arrivée. La page permet de comparer avec une vitesse constante.
- Le compte commence à la première image après Jouer, sur l’horloge d’Hydra. Si l’artiste change `speed`, la durée change aussi.
- Le modèle reste entre 0,25 et 60 secondes.

## Ce qui a été mesuré

Chromium 143.0.7499.0 sans interface, rendu logiciel, hors ligne. 241 réglages, chaque argument à son minimum et à son maximum, les autres au milieu : aucune erreur, 15 images unies, toutes issues de `solid()`, `invert(0.5)` et `a()`. Les huit motifs donnent une image non unie après 16 secondes. Les combinaisons de fonctions et la fluidité ne sont pas mesurées. L’intérêt visuel relève de l’artiste.
