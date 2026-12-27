# Résultats d’essais

Une mesure vaut pour ses conditions. Aucune de celles-ci ne vient d’un concert ni d’un poste de scène.

## Interpréter un vers par du code Hydra

Résultats communiqués par le créateur du logiciel et consignés le 26 décembre 2026. Le banc, les six vers et les sorties brutes ne sont pas dans le dépôt : cet essai n’est pas rejouable d’ici.

**Conditions.** Calcul sur processeur, sortie contrainte par une grammaire GBNF. Modèle de processeur, moteur d’exécution, compression des poids et autres réglages comparés : non précisés.

**Meilleur réglage.** Qwen2.5-Coder 1.5B, sans exemples dans la demande, température 0,9, quatre propositions par vers.

| Mesure | Résultat |
|---|---|
| Sorties exécutables, non noires et non copiées | 19 sur 24 |
| Vers ayant au moins une sortie de ce type | 6 sur 6 |
| Durée par proposition | 6,6 s |

**Ce que cela ne montre pas**

- La capacité à répondre au **sens** du vers n’est pas démontrée. Les critères ci-dessus portent sur le code et l’image, pas sur leur rapport au texte.
- La vitesse dans le navigateur n’est pas mesurée.
- Six vers forment un très petit échantillon.
- Le résultat dépend de la grammaire. Il ne se transpose pas à un moteur qui ne l’accepte pas.

À 6,6 s l’une, quatre propositions produites à la suite demanderaient environ 26 s. C’est un calcul, pas une mesure.

## Stockage et calcul depuis un fichier local

26 décembre 2026, Chromium 143.0.7499.0 sans interface, Linux x86-64, profil conservé entre deux lancements. Une page ouverte par `file://` écrit un petit contenu, puis une autre page d’un autre dossier le relit.

| Capacité | Constat |
|---|---|
| Cache du navigateur et IndexedDB | écriture acceptée, contenu retrouvé après relance |
| Partage entre fichiers locaux | contenu lisible par l’autre page |
| Système de fichiers privé (OPFS) | refusé |
| `SharedArrayBuffer`, nécessaire au calcul sur plusieurs fils | absent |
| Origine annoncée aux serveurs | `null` |

Un fichier de plus d’un gigaoctet [y tient aussi](#récital-010). Restent à vérifier : l’éviction du cache, Firefox et Safari.

**Services testés ou lus avec cette origine `null`.** Hugging Face l’accepte à la première réponse pour le fichier Qwen2.5-Coder 1.5B Q4_K_M, qui pèse 1 117 320 768 octets. La suite du téléchargement depuis le navigateur n’a pas été essayée. Le code source d’Ollama lu ce jour ne la mentionne pas dans ses origines autorisées par défaut : un réglage `OLLAMA_ORIGINS` sera sans doute nécessaire. LM Studio et les services distants n’ont pas été examinés.

## Récital 0.1.0

Les essais antérieurs au retrait des [correspondances](../DECISIONS.md) parlent de « fiches » et de « fonctions » : elles sont devenues des gestes, puis des motifs.

26 décembre 2026, Chromium 143.0.7499.0 sans interface, Linux x86-64, quatre cœurs, **sans carte graphique** : l’image est dessinée par le processeur, qui fait aussi tourner le modèle. Ces vitesses ne disent rien d’un poste de scène.

**Contrôle automatique** (`scripts/verify`), fichier ouvert par `file://` : vers et propositions, correction, code libre, erreurs, isolation, prise et retour d’une valeur sonore, projection, service distant, exports, réouverture, panne. Le micro est le son de test de Chromium. Le modèle et son service sont simulés par un serveur local.

**Vrai modèle dans le navigateur**, Qwen2.5-Coder 1.5B Q4_K_M, un seul fil, poids placés dans le cache par le banc :

| Étape | Durée observée |
|---|---|
| Relire les poids en cache et charger le modèle | 4 à 7 s |
| Mise en route (lecture de la consigne) | 32 à 55 s |
| Un geste, scène active | environ 16 s, jusqu’à plus de 40 s |

- Un fichier local sait donc garder 1,1 Go et faire tourner le modèle sans serveur.
- **Le sens reste faible.** Pour « la nuit ralentit », sept essais ont donné trois gestes différents. Deux recopient la fiche « nuit » en y ajoutant un effet, un reprend un exemple de la consigne. Aucun ne parle de lenteur.
- La consigne complète demandait 74 s de lecture. Elle est réduite pour ce moteur, dont la grammaire impose déjà les réglages.

### Ce que Récital garde d’Hydra

Mêmes scripts joués dans `hydra-synth` 1.4.0 seul, puis dans Récital. Chromium 143, rendu logiciel, caméra, écran, micro et réseau simulés. L’essai porte sur la réponse de chaque possibilité, pas sur la vitesse ni sur l’égalité des images.

| Possibilité | Hydra seul | Récital |
|---|---|---|
| 52 fonctions visuelles | 51, `sum` échoue | 51, `sum` échoue |
| 4 sorties, `render`, retour d’image, tableaux et leurs rythmes, `speed`, `bpm`, `fps`, `time`, `update`, `afterUpdate`, `hush`, `setResolution` | oui | oui |
| `setFunction`, `loadScript`, modules, `fetch`, `WebSocket`, `Worker`, éléments de page | oui | oui |
| `initImage`, `initVideo`, `initCanvas`, `init`, `mouse` | oui | oui |
| `a.fft` et réglages, `a.onBeat`, `a.show` | oui | oui |
| `initCam`, `initScreen`, `screencap`, `vidRecorder`, clavier | oui | **non au premier essai**, oui après correction |
| `localStorage` | oui | non, le cadre isolé l’interdit |
| MIDI | non conclu, accès refusé par le navigateur d’essai | non conclu |

Non repris de l’éditeur en ligne d’Hydra, qui les ajoute à `hydra-synth` : l’enveloppe `P5` et l’échange d’images entre navigateurs, `pb` et `initStream`. Les extensions réelles de la communauté n’ont pas été essayées.

### Une scène Three.js comme fonction de l’artiste

Fonction `cube(vitesse 0..3, eclats 0..0.6)`, décrite « Un cube en trois dimensions tourne et se brise en éclats », avec Three.js 0.170.0. Rendu logiciel. Le vrai fichier de Three.js est servi localement à la place de `unpkg.com`.

- Écrite et jouée dans Atelier, enregistrée, puis jouée dans Récital depuis une correspondance. La scène 3D est conservée d’un geste à l’autre.
- Souffleur simulé : la déclaration part, le code de la fonction ne part pas, une valeur hors limites est refusée.
- Sans réseau, le chargement échoue avec un message.
- Le code placé dans `update` continue de tourner après un autre geste, jusqu’à `hush()` ou un nouvel `update`.

Avec le vrai modèle du navigateur, Qwen2.5-Coder 1.5B, un seul essai par vers :

| Vers | Gestes proposés avec `cube` |
|---|---|
| Une boîte tourne et vole en éclats | 2 sur 4 |
| Le volume se brise lentement | 1 sur 4 |
| La pluie tombe sur la mer | 0 sur 4 |

Le mot « cube » n’est dans aucun vers. Trois vers ne suffisent pas à conclure. Mise en route : 165 s, puis 28 à 42 s par vers, sur processeur.

### Les gestes de l’artiste repris par le petit modèle

Même poste, même modèle, dans Récital, avec les huit gestes de départ et le lexique. Cinq vers inventés, un seul essai chacun. Mise en route : 153 s, puis 41 à 66 s par vers, sur processeur.

| Vers | Geste attendu | Geste repris |
|---|---|---|
| La mer se penche vers le large | `marée()` | 1 proposition sur 4 |
| Le feu couve sous la cendre | `braise()` | 0 sur 4 |
| Je me souviens de tout | `mémoire()` | 0 sur 4 |
| Tout se brise dans mes mains | `verre()` | 0 sur 2 |
| Un oiseau traverse le jour | aucun | 0 sur 4 |

**Le petit modèle reprend rarement les gestes de l’artiste.** Il recopie surtout l’exemple de la consigne, `kaleid(7).modulate(voronoi(8), 0.1)`, présent pour chacun des cinq vers. Trop peu d’essais pour chiffrer davantage. Aucun modèle plus grand n’a été essayé.

### Le petit modèle avec le seul vocabulaire d’Hydra

Même poste, même modèle, après le retrait de `vers()` et `son()`. Trois vers inventés, un essai chacun. Mise en route : 154 s, puis 40 à 50 s par vers, sur processeur.

| Vers | Propositions | Avec un tableau `[a, b].fast(…).smooth()` | Avec le son, `a0` à `a3` |
|---|---|---|---|
| La mer respire lentement | 3 | 3 | 0 |
| La foule crie avec les tambours | 4 | 0 | 0 |
| Tout se brise dans mes mains | 3 | 2 | 0 |

Le modèle sait employer cette écriture. Le premier et le dernier vers ressemblent aux exemples de la consigne, que plusieurs propositions recopient. Il n’a pas lié l’image au son de lui-même. Trop peu d’essais pour conclure.

### Le lexique avec le petit modèle

Même poste, même modèle, cinq vers inventés, deux gestes par vers, sans puis avec le [lexique de départ](../src/recital/lexique.js), sans fiches. Hors de Récital, avec sa consigne et sa grammaire. **Dix gestes par cas : trop peu pour conclure.**

| | Sans lexique | Avec lexique |
|---|---|---|
| Consigne | 276 jetons, 52 s | 899 jetons, 149 s |
| Gestes qui reprennent `kaleid` et `voronoi`, l’exemple de la consigne | 6 sur 10 | 3 sur 10 |
| Fonctions employées dans la chaîne | 4 | 5 |
| Gestes refusés par la vérification | 1 | 1 |

Le petit modèle copie un peu moins, mais suit rarement le lexique. « Un cœur bat sous la neige » n’a pas donné `modulateScale : respirer, cœur`, ni « la foule crie d’un coup » `repeat : foule`. La mise en route est trois fois plus longue sur processeur. Aucun modèle plus grand n’a été essayé.

**Atelier**, même poste, micro non essayé dans Atelier : les trois textes s’essaient, chaque ligne du lexique de départ se joue sans erreur, et un instrument enregistré dans Atelier s’ouvre et se joue dans Récital, puis se rouvre dans Atelier. Que chaque démonstration fasse bien voir la fonction reste à juger à l’œil.

**Images**, même poste, images de synthèse : déposées dans Atelier, enregistrées, rouvertes dans Récital et jouées par leur code, elles passent sous le motif en cours sans l’arrêter. Une image ajoutée en récital, puis cliquée, ne change rien à l’écran tant que son code n’est pas joué, et se retrouve dans la trace. Une image en hauteur est recadrée sans déformation. La scène de départ et l’image ondulent davantage avec des graves **simulés**, sans découvrir les bords de l’image ; aucune vraie musique n’a été essayée. Non essayés : de vraies photos lourdes, le format HEIC des téléphones, l’effet du changement d’image sur la fluidité.

**Code affiché**, même poste, propositions **simulées** : le vers et le code paraissent, se déforment avec l’image et s’effacent à la fin de leur durée ; éteindre le mode les retire aussitôt. Une proposition corrigée à la main dans « motif » s’affiche face à l’originale, sans les commentaires. Le code reste dans l’écran avec `scale(1.2)`, mais un agrandissement plus fort l’en fait sortir. Lisibilité sur un vrai écran de scène non essayée.

Non essayés : le téléchargement complet par Récital, la carte graphique, Ollama, LM Studio et un service distant réels, Firefox, Edge et Safari, un vrai micro, une carte son, le partage réel du son d’un onglet ou de l’ordinateur, deux écrans, la fluidité.

## Bancs conservés

Leurs notices contiennent le protocole, les mesures et les incidents. Elles emploient des repères de l’ancien cadrage (01.x, DEP, ARB), définis dans [archive/](../archive/README.md).

- [moteur/](moteur/README.md) · Hydra intact, Hydra instrumenté, Hydra modifié et moteur propre donnent les mêmes images sur une scène simple. Base du choix du moteur graphique.
- [lecture/](lecture/README.md) · Deux fiches, une recherche par proximité (E5) et Qwen2.5 0.5B dans un HTML hors ligne. Le modèle y choisit seulement l’ordre de deux gestes. Ce banc met les poids dans le HTML, ce que Glurdy ne fera pas.
- [instrument/](instrument/README.md) · Propositions validées pour le premier Récital : scène, fiches, bornes des fonctions Hydra et durée, avec une page d’essai.
