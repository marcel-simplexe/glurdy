# ARB-006 · Que peut-on rejouer sans perdre la liberté de programmer ?

> Banc daté du 23 décembre 2026, conservé avec ses mesures. Les décisions actuelles sont dans [DECISIONS.md](../../DECISIONS.md). « DEP02 » désigne les quatre commandes du [README](../../README.md#usage), les autres repères renvoient à l’[archive](../../archive/README.md).

À l’écran, les trois variantes montrent ici le même mouvement. Le bouton change la fréquence. Un script plus ample peut sortir immédiatement du sous-ensemble de C. Un appel de bibliothèque peut sembler réussi sous Hydra alors que son chargement a été refusé. Ce sont deux risques distincts pour le jeu.

## Refaire la comparaison

Sur la branche du mandat, Linux x86-64, Node 24.22.3, lancer depuis la racine les quatre commandes du [README](../../README.md), puis les commandes suivantes.

```sh
npm ci --prefix essais/moteur --ignore-scripts --no-audit --no-fund
node essais/moteur/run.js
sha256sum reports/*.rgba
```

Installation initiale avec accès au registre. Le laboratoire reste séparé de la fabrication de glurdy.html et de la CI. Ouvrir R.html, A.html, B.html et C.html de reports sans fragment, hors ligne, laisser passer la rampe et actionner le bouton. Pour le profil du poste, relancer avec NATIVE=/chemin/vers/chromium devant la commande node et relever le GPU réellement annoncé. Comparer les tableaux differences entre profils en conservant chaque dossier avant de relancer. Sur un autre navigateur, essayer manuellement les HTML. Ne charger aucun code non vérifié.

[Scène](scene.js) · [pilote et modification B](run.js) · [R et A](hydra.js) · [C](own.js) · [versions et intégrités npm](package-lock.json) · [protocole initial](../../archive/DEVELOPPEMENT.md)

Le test utilise exactement la même expression JavaScript dans les quatre cas. Le repère zéro est une page neuve, générateur et tampons réinitialisés. R utilise le paquet intact regroupé par esbuild 0.25.12. Fragment de test réservé au pilote pour supprimer l’horloge libre. Les JSON donnent les traces ordonnées, le nombre de pixels différents sur 2 304 et les mesures. Les fichiers rgba contiennent 64 × 36 pixels, quatre octets par pixel, origine basse. Les sources sont synthétiques. Aucun carnet réel.

## Mesures du 23 décembre 2026

Chromium 143.0.7499.0, ANGLE Vulkan SwiftShader logiciel confirmé, Linux x86-64, limite 8 Gio. Une série R puis A, B, C dans le même processus, 600 pas sans attente. HTML autonome de démonstration en octets, bibliothèque Three externe au décompte. Temps en ms de la boucle seule avec lectures synchrones, première lecture comprise. Débit calculé en pas par seconde. Tas JS utilisé en octets après boucle, avant Three, incluant le banc et ses copies.

| Voie | HTML | Premier pas | 600 pas | Débit | Tas JS |
|---|---:|---:|---:|---:|---:|
| R | 272123 | 143,2 | 373,9 | 1605 | 6805244 |
| A | 272223 | 78,5 | 261,4 | 2295 | 6841088 |
| B | 272215 | 54,0 | 327,8 | 1830 | 6866994 |
| C | 7205 | 32,7 | 132,3 | 4535 | 3092642 |

Les lectures de pixels provoquent des attentes GPU signalées par Chromium. Cache, ordre et compilation des shaders influencent ces délais. Ni fréquence de projection, ni mémoire vidéo ou pic résident, ni coût d’un moteur C complet ne se déduisent de ces mesures.

- Sur A, B et C, zéro pixel différent de R aux sept repères du journal 01.2, y compris pendant le feedback, et sur les deux témoins supplémentaires. Même TypeError à 12, récupération et retour de la chaîne. Horloge vérifiée aux 600 pas, alternance des deux tampons contrôlée pour A et B. Le bouton change la valeur lors de l’essai séparé en animation libre.
- Sur chaque voie, trois nouveaux contextes rejouent les entrées jusqu’à 10, 30 et 60. Zéro différence avec la première lecture de la voie. Depuis 30, poursuivre la transition jusqu’à 60 restitue aussi les pixels. Ce sont des repères partiels, reconstruction depuis zéro à coût croissant. Aucune capture générale de fermeture JavaScript, texture externe, horloge Three ou flux vivant. J03 reste ouvert.
- Fonction source personnelle diagonal installée par setFunction, shader GLSL en dégradé et canevas WebGL Three.js r180 avec plan décentré, effectivement rendus et lus. Appel loadScript sur URL data préparée par le pilote, sans réseau. Le refus HTTPS par CSP produit une violation attendue. R, A et B résolvent la promesse malgré l’échec, C la rejette. Préserver la sémantique Hydra et observer séparément le résultat réel avant toute admission. Bibliothèque distante autorisée sur réseau réel, perte de réseau, médias et interface de consentement restent à éprouver.
- Lecture de parent.carnet fictif refusée par SecurityError sur les quatre pages en iframe sandbox allow-scripts. Un script qui attend le document hôte ne dispose donc pas du carnet. Ce témoin limité ne qualifie ni l’isolation complète ni l’équivalence d’un document de travail substitué. CSP de laboratoire autorisant données, code inline et évaluation dynamique. Ne pas la reprendre comme politique produit.

## Choix et coûts prévisibles

**A · Instrumenter.** Conserver les scripts, les bibliothèques et le générateur Hydra. Une enveloppe de sortie suit le temps et le tampon actif. Le geste pilote la fermeture de cette scène. L’état interne de fonctions arbitraires reste opaque et le point d’observation dépend de la version. Faible modification initiale, retour à R immédiat. Vérifier les points d’accroche à chaque mise à jour.

**B · Adapter.** Ajouter une trace directement à la sortie avant dessin, avec la résolution. Le pilote vérifie le motif puis transforme uniquement la copie compilée. Même liberté JavaScript observée. Accès plus direct aux futures captures internes, sans gain démontré sur les reprises actuelles. Chaque changement amont impose de réexaminer le correctif. Retrait facile aujourd’hui, coûteux si le journal dépend ensuite des structures modifiées.

**C · Réimplémenter.** Le prototype WebGL expose temps, fréquence évaluée, vitesse et mélange. Une texture recopiée suffit au cas testé. Le jeu reste en JavaScript mais les signatures manquantes changeraient immédiatement ce que l’artiste peut jouer. Une seule sortie, phase omise, tableau simple, source GLSL sans entrée, aucun catalogue complet ni modulation générale. Le faible poids mesure ce périmètre réduit. Risque maximal de divergence, de double maintenance et de reprise des œuvres si les formats se figent.

A et B embarquent hydra-synth 1.4.0 sous GNU AGPL v3. Examiner obligations de fourniture du code correspondant, modifications et compatibilité avec la licence de Glurdy avant diffusion. C ne regroupe pas Hydra, sans conclusion juridique sur sa distribution. Three.js et esbuild sont sous MIT. Conserver les notices des dépendances et auditer les transitives avant toute publication. La licence de Glurdy reste à décider séparément.

Dans les trois cas, une bibliothèque préparée peut rester locale au prix de ses octets. L’accès réseau ne peut être présumé. L’exécution directe ne garantit ni observation complète, ni pilotage, ni admission dans Vibe. Conserver à terme le script original, ses droits, les actions observables et les limites de relecture. Ne donner à Vibe que des paramètres validés, sans interdire le reste du jeu.

**Avis.** Préférer A comme étape réversible pour DOCT-01/02/03. Reconsidérer B si une reprise exige un état inaccessible de l’extérieur. Garder C comme témoin tant que sa couverture reste étroite. Vérifier DOCT-08/09 avec scripts personnels autorisés, document isolé, refus, tampons, transition et bibliothèques sur deuxième pile.

**Décision ultérieure.** Le créateur a retenu A seule dans [ARB-006](../../DECISIONS.md).
