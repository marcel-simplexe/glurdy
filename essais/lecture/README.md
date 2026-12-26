# MAND-02 · Laboratoire du passage au geste

> Banc daté du 23 décembre 2026, conservé avec ses mesures. Les décisions actuelles sont dans [DECISIONS.md](../../DECISIONS.md). « DEP02 » désigne les quatre commandes du [README](../../README.md#usage), les autres repères renvoient à l’[archive](../../archive/README.md).
>
> Le 26 décembre, après déplacement dans `essais/lecture/`, le HTML complet a été reconstruit et ses contrôles `inspect` et `trial` rejoués avec succès. La notice de provenance qu’il contient ayant changé, son empreinte est désormais `0875670fd6fc266917c58b815a52a5a1fb72669089f757ad8f1580c3e5240356`. L’empreinte citée plus bas correspond à la version d’origine.

## 01.4 · Transport

Sur Linux x86-64, Node 24.22.3, après DEP02, depuis la racine. Utiliser un dossier privé hors dépôt, plusieurs Gio libres. Les installations et la préparation initiale nécessitent le réseau. Les essais suivants ouvrent chacun une copie renommée dans un dossier vide sur un profil neuf hors ligne.

```sh
npm ci --prefix essais/moteur --ignore-scripts --no-audit --no-fund
npm ci --prefix essais/lecture --ignore-scripts --no-audit --no-fund
D="$PWD/private"
sh essais/lecture/fetch.sh "$D" compare
python3 essais/lecture/size.py "$D"/*.gguf
for n in Smol Qwen E5; do
  node essais/lecture/build.js "$D" "$n"
  node essais/lecture/test.js "$D/$n.html"
done
```

[Provenances](fetch.sh) · [SHA-256 vérifiés à la construction](build.js) · [Versions npm](package-lock.json). Les essais study sont des sondes automatisées. Ne pas les confondre avec l’application.

Chromium 143.0.7499.0, deux CPU, limite 8 Gio, un fil WASM SIMD. Relevés unitaires avant enrichissement des notices, octets. Les données GGUF comprennent les tenseurs quantifiés et leur alignement. Tokenizer mesuré sur les champs tokenizer.*. Le solde couvre en-tête et index.

| Paquet Q4_K_M | Données | Tokenizer | Solde | HTML | Décodage / chargement total | Calcul |
|---|---:|---:|---:|---:|---:|---:|
| SmolLM2 135M Instruct |103668480|1768574|17378|143722883|158 / 1048 ms|7565 ms|
| Qwen2.5 0.5B Instruct |485452288|5930490|17254|658325256|641 / 1830 ms|19634 ms|
| E5 multilingual small, recherche seule |118004864|6332543|12897|168917681|144 / 1054 ms|284 ms|

Sur une question française inédite de chronologie, génération gloutonne limitée à 20 jetons. Smol répète le début de la question, Qwen identifie le bon événement. Préférence expérimentale pour Qwen, sans qualification linguistique. Le fichier Qwen s’ouvre en 5,06 s jusqu’à la mesure navigateur. Processus de rendu observé à environ 1,80 million de Kio résidents pendant le calcul. Un seul relevé, hors pic. Estimation de la copie binaire de décodage au minimum 491,4 Mo pour Qwen contre 105,5 Mo pour Smol, hors DOM, Blob et mémoire du moteur.

Base 01.1 mesurée à 2 288 octets. wllama 2.3.7 sur llama.cpp, WASM 2 158 740 octets, JS et enveloppe de la sonde Qwen environ 247 ko, notices comprises. Base64 ajoute 163 800 012 octets au seul Qwen. Le fichier dépasse le plafond Git ordinaire de GitHub (100 Mio). Canal d’essai privé par fichier dans l’espace de travail. Transport sur le poste du créateur à confirmer. Estimations de planification hors prototype, lecteur 0,1–1 Mo hors médias, DM Mono 0,05–0,3 Mo, LaTeX et ressources 10–100 Mo selon sous-ensemble. Aucune mesure F08 avant intégration réelle en 06.5.

WebLLM reste à examiner sur profil WebGPU avec poids, tokenizer et bibliothèque compilée lus depuis le fichier. Son cache seul ne prouve pas REF03. Pas d’essai WebLLM ici. La voie WASM évite cette dépendance GPU. Worker module et URL blob du WASM ont échoué sur file. Worker classique et URL de données intégrée réussissent. Avertissement munmap du moteur sans arrêt observé. E5 a reçu un EOS invalide (-1) au premier essai. Suppression des ajouts automatiques BOS/EOS dans cette sonde, fidélité au tokenizer amont à contrôler.

Qwen et Smol sous Apache 2.0, conversions GGUF indiquées dans fetch.sh. [E5 amont](https://huggingface.co/intfloat/multilingual-e5-small) MIT, conversion tierce sans mention de licence distincte dans sa fiche. wllama et llama.cpp MIT, modification de l’instanciation du worker à la compilation. Notices incluses. Aucun poids, tiers compilé ou HTML généré dans Git. Conserver les sources correspondantes et réexaminer les licences avant diffusion, notamment Hydra AGPL v3. Aucun choix de licence pour Glurdy.

## 01.5 · Lecture privée

```sh
node essais/lecture/build.js "$D" Qwen first
node essais/lecture/test.js "$D/Qwen.html" cold
node essais/lecture/test.js "$D/Qwen.html" outage
```

La commande cold affiche la réponse brute et le passage synthétique. Garder la sortie dans un dossier privé. La panne s’obtient en retirant les ressources du profil d’essai avant l’initialisation. Aucun modèle de secours. Le navigateur n’autorise aucune connexion HTTP. Pas de stockage du vers. Le prompt est reconstruit par demande avec deux autorisations indépendantes, sans réutiliser le cache de contexte. Fenêtre de 512 jetons, refus au-delà de 478 en entrée. La saturation reste à qualifier. Les tests de tests/lecture.test.js contrôlent exclusion, retrait, signature et refus global, sans faire d’inférence.

Le plan est limité à deux ordres possibles entre deux gestes dont les paramètres appartiennent à l’artiste. En 01.5, le modèle indique le premier identifiant. En 01.6, il propose la relation. Le moteur développe l’ordre et valide l’ensemble. Cette compression ne démontre ni interprétation générale ni capacité de proposer de nouvelles valeurs. Une tentative de réponse contrainte sur plusieurs jetons a produit une chaîne illisible et a été refusée. La syntaxe seule ne garantit jamais le sens.

## 01.6 · Essayer l’instrument

Reprendre la préparation de 01.4. Sans compare, Smol est facultatif. Le choix de moteur graphique reste ARB-006 A. Les scripts du laboratoire précédent demeurent les témoins. DEP02 et GitHub Actions construisent toujours le petit HTML 01.1. Le paquet expérimental complet se construit séparément. Le garder privé.

```sh
node essais/lecture/build.js "$D" Qwen app
node essais/lecture/test.js "$D/glurdy.html" trial
sha256sum "$D/glurdy.html"
node essais/lecture/build.js "$D" E5 vectors
node essais/lecture/test.js "$D/E5.html"
```

Placer uniquement glurdy.html dans un dossier vide. Fermer les onglets lourds, couper le réseau et ouvrir par double-clic dans un profil vierge de Chromium récent avec WebGL, WASM SIMD et Uint8Array.fromBase64. Attendre la fin de lecture du fichier. Ouvrir les détails de provenance après chaque proposition. L’écriture est locale. Ne pas communiquer une trace personnelle. Les champs et la dernière trace disparaissent au rechargement.

1. Dictionnaire seul, saisir « marée ». Essayer la rotation après un clic sur Jouer. Modifier son amplitude ou le mot de la fiche et refaire l’essai. Revenir au mouvement initial. Recharger pour restaurer les valeurs d’origine.
2. Voisin lexical, comparer « marées » et « la mer monte ». Reprendre cette dernière expression avec le voisin sémantique. Les classements portent uniquement sur les deux expressions des fiches de cette expérience. Les notes et le vers voisin sont exclus de la recherche.
3. Deux fiches fixes puis chaîne complète, essayer « la nuit tombe avant que la mer monte » et « la nuit tombe après que la mer monte ». Comparer aussi « la mer monte avant que la nuit tombe ». Relever l’ordre demandé, les scores, la réponse, les cibles et ce qui est perçu. Contrôler qu’aucun geste proposé ne part tout seul. Refaire le test sur le GPU du poste.
4. Essayer une valeur de rotation de 2. Le plan entier doit être refusé. Essayer ensuite un autre mot sans fiche. La scène doit continuer. En cas d’échec du modèle, revenir au dictionnaire seul. La lecture en cours ne se rejoue pas toute seule.

### Répartition des responsabilités

Le dictionnaire normalise espaces et casse pour la comparaison. Les fiches restent dans leur ordre d’auteur. Le témoin lexical compare les bigrammes par coefficient de Dice. Le témoin sémantique utilise le produit scalaire de vecteurs E5 normalisés avec préfixes query et passage. Un essai avec le tokenizer GGUF seul donnait le même identifiant inconnu 100 pour « nuit » et « marée ». Les embeddings étaient identiques. La version intégrée emploie les identifiants du tokenizer amont, 17 082 730 octets supplémentaires, lus localement par @huggingface/tokenizers. Le GGUF de recherche conserve ses métadonnées inutilisées. Aucun second générateur sélectionnable.

Les seuils exploratoires de voisinage sont 0,65 en lexical et 0,80 avec écart supérieur à 0,01 en sémantique. Le premier essai à 0,70 proposait « nuit » pour « le chat dort ». Ces réglages sur un petit échantillon ne constituent aucun seuil de recette. Afficher les échecs et les rangs, tester d’autres répertoires avant généralisation.

La chaîne segmente les propositions autour de quelques connecteurs pour chercher les fiches. Ce découpage ne classe pas leur chronologie. À fiches constantes, aucune recherche. Dans les deux cas, Qwen reçoit le passage entier et les deux noms. Le premier essai A/B de 01.5 a privilégié la première fiche deux fois. La version 01.6 demande une reformulation avec la première fiche comme sujet dans le test fixe, ou la première mention reconnue comme sujet dans la chaîne et contraint la sortie à un jeton « avant » ou « après ». L’adaptateur convertit cette relation en permutation, sans lire le connecteur du vers pour décider de l’ordre. Le banc cold reconstruit avec cette révision utilise lui aussi cette nouvelle formulation. Pour reproduire la décision A/B initiale, utiliser 1b45f1a.

Ce choix force une relation même si le vers est ambigu. Les valeurs et durées sont celles des fiches. Le moteur vérifie une liste fermée de signatures, refuse tout autre résultat puis contrôle à nouveau avant le départ unique. Aucun code produit par le modèle n’est évalué. Le geste anime les paramètres rotate et brightness de la chaîne osc et blend avec rétroaction. Ces limites de laboratoire ne restreignent pas le périmètre Hydra futur.

La dernière trace en mémoire expose le passage, les fiches, les scores, le prompt effectivement fourni, le jeton et le plan selon le chemin emprunté. Un changement invalide la proposition et sa trace. Le remplacement de la trace ne constitue pas un journal persistant. Les autorisations distinctes valent pour les prochains appels. Une requête déjà transmise ne peut pas être retirée rétroactivement. Aucun module externe, export public, environnement Libre ou index de Studio dans ce témoin. Reprendre D04 et D05 sur ces surfaces quand elles existent.

## Mesures du prototype intégré

Fichier unique de 847 236 135 octets, empreinte SHA-256 `b3c1f5c19368c097dadbb41643a8bdad1a7c466ed789fbd624c32b9b64c93a7a`. Une copie des poids Qwen, une des poids E5 et une du WASM. Deux instances de calcul spécialisées à la demande. Les 634 991 806 octets des quatre ressources binaires deviennent environ 846,66 Mo en base64. Les autres octets couvrent balisage, scripts, style et notices. Prévoir au moins la place du fichier et de sa copie isolée pour les tests. Les licences et l’espace de travail privé ne préjugent pas de la possibilité d’une distribution publique.

Même environnement que 01.4 avec rendu Hydra sur Chromium et SwiftShader demandé. Série froide trial, ouverture file jusqu’à la mesure navigateur 13,63 s. Premier appel E5 3,49 s pour les trois vecteurs, dont 1,72 s de chargement. Premier chargement Qwen 4,29 s dont 2,04 s de décodage. Le chargement de la page paie le coût des données intégrées même si aucun modèle ne tourne. Un essai ne mesure ni p95 ni confort sur poste.

| Entrée | Chemin | Observation |
|---|---|---|
| MARÉE avec blancs | Exact | Rotation 0,65 radian en 2 s, aucune initialisation de modèle |
| marées | Lexical | marée 0,889 |
| la mer monte | Lexical | Aucun candidat, deux scores nuls |
| la mer monte | Sémantique | marée 0,823 devant nuit 0,798 |
| le jour disparaît | Sémantique | nuit 0,837 devant marée 0,804 |
| le chat dort | Sémantique | Refus, premier score 0,788 |
| Rotation 2 | Contrôle moteur | Refus intégral |
| un autre ciel | Exact | Aucune correspondance |

Rejouer les tests additionnels par `node essais/lecture/test.js "$D/glurdy.html" inspect` pour vérifier la réattribution d’une expression et le retour au dictionnaire après panne, sans écrire de poids dans le dépôt. Les changements de pixels ne mesurent pas la perception de l’artiste.

### Incidents à conserver

Dans une première version, « la mer monte avant que la nuit tombe » faisait commencer la nuit. Reprendre toujours la première fiche comme sujet faisait perdre l’ordre de mention. Le chemin complet utilise désormais le premier fragment reconnu pour désigner le sujet de la reformulation, en gardant la présentation des fiches dans le même ordre. Le test fixe conserve le sujet A. Ce dispositif n’établit pas à lui seul une compréhension temporelle générale. Les paraphrases, négations, relations sans connecteur, cas de simultanéité et les répertoires plus vastes demandent d’autres essais.

Le profil cloud ne valide ni le double-clic physique ni le téléchargement sur le poste, le confort de jeu, la compatibilité des autres navigateurs ou les performances d’un set. Le navigateur doit lire tout le document puis décoder de gros blocs en mémoire. La CSP permet l’évaluation requise par les bibliothèques. Ouvrir seulement un fichier de confiance dont l’empreinte est vérifiée.

Pour mesurer la mémoire sous Linux, lancer en parallèle du seul essai, sans autre Chromium, `python3 essais/lecture/memory.py` et arrêter après fermeture. Colonnes en sortie, heure Unix, somme des PSS en Kio et maximum individuel en Kio. Les lectures de smaps_rollup sont espacées d’au moins 200 ms. Les pics entre échantillons, le cache du système et la mémoire physique d’un GPU dédié restent inconnus. La charge du cloud varie entre essais. Une reconstruction depuis une copie propre avec les deux verrous npm et les mêmes notices et ressources a donné les mêmes octets.

| Vers de R06 | Fiches fixes, temps du modèle | Chaîne complète, temps du modèle | Ordre sur les deux chemins |
|---|---:|---:|---|
| la nuit tombe avant que la mer monte | 11,30 s | 13,22 s | luminosité puis rotation |
| la nuit tombe après que la mer monte | 11,00 s | 10,52 s | rotation puis luminosité |

Les deux fiches ont été retrouvées dans le chemin complet, « nuit » par recouvrement lexical et « marée » par E5. Temps hors chargement et recherche. Le pilote a cliqué sur Jouer et comparé pour chaque cas le plan engagé avec la proposition, avec désactivation du bouton. Il ne mesure pas image par image le rendu de ces quatre transitions.

Après correction, la chaîne complète propose rotation puis luminosité pour « la mer monte avant que la nuit tombe » (12,13 s), et luminosité puis rotation avec « après » (10,89 s). Ces deux sondes supplémentaires portent sur la proposition, sans clic de jeu. Le maximum échantillonné sur la série trial atteint 2 971 324 Kio de PSS cumulée des processus Chromium, soit environ 2,83 Gio.
