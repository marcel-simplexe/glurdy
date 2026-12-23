# MAND-02 · Laboratoire du passage au geste

## 01.4 · Transport

Sur Linux x86-64, Node 24.22.3, après DEP02, depuis la racine. Utiliser un dossier privé hors dépôt, plusieurs Gio libres. Les installations et la préparation initiale nécessitent le réseau. Les essais suivants ouvrent chacun une copie renommée dans un dossier vide sur un profil neuf hors ligne.

```sh
npm ci --prefix lecture --ignore-scripts --no-audit --no-fund
D="$PWD/private"
sh lecture/fetch.sh "$D" compare
python3 lecture/size.py "$D"/*.gguf
for n in Smol Qwen E5; do
  node lecture/build.js "$D" "$n"
  node lecture/test.js "$D/$n.html"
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
node lecture/build.js "$D" Qwen first
node lecture/test.js "$D/Qwen.html" cold
node lecture/test.js "$D/Qwen.html" outage
```

La commande cold affiche la réponse brute et le passage synthétique. Garder la sortie dans un dossier privé. La panne s’obtient en retirant les ressources du profil d’essai avant l’initialisation. Aucun modèle de secours. Le navigateur n’autorise aucune connexion HTTP. Pas de stockage du vers. Le prompt est reconstruit par demande avec deux autorisations indépendantes, sans réutiliser le cache de contexte. Fenêtre de 512 jetons, refus au-delà de 478 en entrée. La saturation reste à qualifier. Les tests de tests/lecture.test.js contrôlent exclusion, retrait, signature et refus global, sans faire d’inférence.

Le plan est limité à deux ordres possibles entre deux gestes dont les paramètres appartiennent à l’artiste. Le modèle indique le premier identifiant. Le moteur développe l’ordre et valide l’ensemble. Cette compression ne démontre ni interprétation générale ni capacité de proposer de nouvelles valeurs. Une tentative de réponse contrainte sur plusieurs jetons a produit une chaîne illisible et a été refusée. La syntaxe seule ne garantit jamais le sens.
