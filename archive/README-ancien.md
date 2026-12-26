> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Glurdy

**Écrire un poème en jouant l’image.**

Le [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md) définit les usages et les critères fonctionnels. Le cahier de développement v1.8 reste la référence technique avec les précisions de [DECISIONS.md](DECISIONS-anciennes.md). Pour contribuer, lire [AGENTS.md](AGENTS-ancien.md), appliquer [DIALOGUE.md](DIALOGUE.md) et suivre [REPRISE.md](REPRISE.md).

Glurdy est un projet d’instrument de livecoding visuel et poétique dans la continuité d’Hydra. L’artiste peut écrire un vers, modifier le geste proposé et décider quand le jouer. Le son anime l’image. La performance laisse des traces à partir desquelles l’artiste compose un poème.

[Vision artistique](VISION-ancienne.md) · [Note de concept](docs/Glurdy-note-de-concept-v1.8.md) · [Cahier de développement](docs/Glurdy-Cahier-developpement-v1.8.md)

## MAND-02 · écrire, interpréter, jouer

[Essayer les deux fiches, construire le HTML autonome et consulter les limites](../essais/lecture/README.md). Le prototype expérimental est construit séparément. La CI ne télécharge aucun poids et conserve le témoin léger de 01.1.

## MAND-01 · prototype

[Comparer les trois voies du moteur et reproduire les essais](../essais/moteur/README.md)

**Artistes.** Le HTML propose un premier geste sur des lignes animées. Aucun modèle ni version qualifiée. Voir [la reprise](REPRISE.md).

**Contributeurs.** Depuis la racine d’une copie propre de la révision choisie, sous Linux x86-64 avec Node 24.22.3 et npm 11.19.1, exécuter dans cet ordre sur une machine de développement isolée.

```sh
./scripts/prepare
./scripts/build
./scripts/test
./scripts/verify
```

La préparation lit les trois sources et installe via npm ci les outils de test verrouillés (accès au registre npm à froid). Playwright Core 1.58.2 pilote Chromium fourni par @sparticuz/chromium 143.0.4. Utiliser uniquement le fichier de test de confiance dans ce navigateur sans interface. La compilation hors ligne insère CSS et JavaScript dans le gabarit. Ne rien déposer dans dist/ ni modifier la sortie. Les tests comparent la matrice à la référence fonctionnelle, contrôlent les renvois et la doctrine et provoquent des erreurs dans des copies temporaires. La vérification compare les octets aux sources, affiche taille et SHA-256, puis ouvre une copie isolée dans un profil neuf hors ligne et actionne le bouton. Les résultats restent dans la console.

Pour reproduire la comparaison, extraire deux fois la même révision avec `git archive HEAD | tar -x -C DOSSIER` dans deux dossiers vides distincts. Dans chacun, lancer prepare puis build comme ci-dessus et comparer les sorties de `sha256sum dist/glurdy.html`.

### Récupération et essai manuel

1. Dans GitHub Actions, ouvrir « Vérification Glurdy » pour la demande de fusion. Après succès, télécharger sous Artifacts l’archive `glurdy-dev-<SHA>` de la révision testée par GitHub et en extraire uniquement glurdy.html. Comparer son SHA-256 au journal de verify.
2. Placer ce seul fichier dans un dossier vide, couper le réseau, ouvrir un profil vierge et ouvrir le fichier directement. Observer le faisceau en mouvement.
3. Activer « Resserrer » puis « Déployer » au clavier et à la souris. Répéter à froid et noter les délais perçus, erreurs, navigateur, système et révision.

## Démarrage initial avec Codex Web · archive de la session 00

Instructions historiques conservées pour retracer l’initialisation. Ne pas les rejouer.

Ce dépôt contient le cadrage initial v1.8. Aucune application jouable n’est encore livrée.

1. Décompresser le ZIP. Ajouter les fichiers et le dossier `docs/` à la racine du dépôt GitHub, sur la branche de départ. Vérifier que `AGENTS.md` et `VISION.md` sont visibles au même niveau que ce README. Si un README existe déjà, conserver les informations utiles.
2. Ouvrir dans Codex Web une tâche sur ce dépôt et sur la branche contenant ces fichiers. Copier la consigne ci-dessous.
3. À la fin de la tâche, examiner les changements, demander les corrections éventuelles puis ouvrir la demande de fusion. Vérifier les résultats de l’intégration continue et récupérer l’artefact si la compilation a abouti.
4. Après acceptation, fusionner. Lancer la [session suivante](REPRISE.md) depuis la branche mise à jour.

### Première consigne à copier

```text
Glurdy — Session 00. Lis VISION.md, AGENTS.md et SESSION-00.md.
Exécute maintenant toute la session 00 dans ce dépôt, y compris les
modifications, la compilation et les contrôles réalisables. Respecte
les limites de la session et rends compte en français. Prépare la
demande de fusion sans fusionner ni publier. Arrête-toi avant 01.1.
```

## Suivi

[Session 00](SESSION-00.md) · [Feuille de route active · 57 sessions](ROADMAP.md) · [Matrice des exigences](EXIGENCES.md) · [Journal](DEVELOPPEMENT.md) · [Décisions](DECISIONS-anciennes.md) · [Consignes Codex](AGENTS-ancien.md)

Le HTML minimal de la session 00 a servi à vérifier la fabrication. L’instrument destiné aux artistes sera distribué en un seul fichier autonome, `glurdy.html`, après qualification.
