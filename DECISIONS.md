# Décisions et questions ouvertes

Les **choix** sont ceux du créateur du logiciel. Les colonnes **Raison** et **Ce qui ferait changer d’avis** ont été rédigées à partir du dossier, sans qu’il les ait dictées : elles restent à confirmer.

## Décisions du 26 décembre 2026

Elles priment sur tous les documents antérieurs.

| Choix | Raison | Ce qui ferait changer d’avis |
|---|---|---|
| Glurdy est hors Cadastre. | Non communiquée. | Une décision contraire du créateur du logiciel. |
| Trois HTML : Atelier prépare, Récital joue et projette, Écho relit et monte. Aucun passage de l’un à l’autre pendant un set. | Chaque fichier reste simple, et le set ne dépend que de Récital. | Un besoin de scène qui exige Atelier ou Écho en plein jeu. |
| Leurs noms à l’écran : glurdy/atelier, glurdy/récital et glurdy/écho, en petit en bas à droite et dans l’onglet, jamais dans la projection. En anglais : atelier, recital, echo. Les fichiers portent ces noms sans accent. Ils s’appelaient Studio, Live et Archives, noms qui restent dans [archive/](archive/README.md) et dans l’historique. | Des mots courants, liés à la musique et à la poésie, les mêmes dans les deux langues. | Un nom mal compris par les artistes. |
| Deux fichiers d’échange versionnés : instrument `.glurdy`, d’Atelier vers Récital ; session `.zip`, de Récital vers Écho, qui contient l’instrument de départ et de fin. Récital n’enregistre pas d’instrument à part. | Les trois HTML peuvent évoluer séparément. Un motif trouvé en jouant ne se perd pas, et l’instrument de départ reste intact. | Un échange nécessaire dans un autre sens. |
| Hydra et les bibliothèques sont dans les HTML, qui s’ouvrent hors ligne. | Pouvoir jouer sans réseau ni installation. | Un fichier trop lourd pour s’ouvrir confortablement. |
| Licence GNU AGPL, version 3 ou ultérieure. La variante a été choisie par délégation du créateur du logiciel. | Hydra, embarqué, est sous AGPL version 3. « Ou ultérieure » évite un blocage si une dépendance change de version. | Le remplacement d’Hydra, ou la volonté de figer les conditions actuelles. |
| Moteur d’interprétation au choix : navigateur, machine ou distant. On joue aussi sans modèle. | Les postes, les budgets et les exigences de confidentialité diffèrent. | Un moteur inutilisable sur scène, ou trop coûteux à maintenir. |
| Dans le navigateur, les poids viennent de Hugging Face puis restent en cache. | Garder des HTML légers. | Un cache peu fiable, ou un téléchargement impossible depuis un fichier local. |
| La clé API reste en mémoire, jamais dans un fichier. | Un instrument ou une session se transmet, une clé non. | Aucun cas identifié. |
| En distant, Glurdy annonce ce qui est envoyé et à qui. | Le poème et les notes sont privés. | Aucun cas identifié. |
| Le modèle n’écrit que des appels à une liste fermée : fonctions Hydra autorisées et motifs de l’artiste, avec nom, réglages bornés et description. Toute sortie est vérifiée avant exécution. | Une sortie de modèle n’est pas digne de confiance. | Une liste trop pauvre pour des motifs intéressants. On l’élargirait, sans lever la vérification. |
| Les fonctions visuelles d’Hydra sont autorisées au modèle, avec `out()` et dans des [bornes fixées](src/recital/bornes.js). `sum()` est écartée. `setFunction()`, `loadScript()`, la caméra et l’écran n’en font pas partie. | Ne pas appauvrir les motifs par avance. `sum()` ne fonctionne pas dans `hydra-synth` 1.4.0. Les autres exclusions évitent d’introduire du code, du réseau ou une capture. | Des images illisibles ou trop sages : on ajuste les bornes. |
| L’artiste peut faire entrer son vers dans l’image en le jouant. Tout texte montré a une durée par défaut, écrite dans le motif, qui suit la longueur du vers : le temps d’une lecture rapide. Le texte est pris dans l’image et transformé par le motif. | Le vers devient matière, et rien n’est montré au public sans être demandé. | Des vers trop peu lisibles en jeu. |
| Avec « code affiché », le public lit chaque motif joué face à son vers. Les deux se déforment avec l’image, paraissent puis s’effacent. Le code est plus effacé que le vers. Leur composition s’écrit avec Hydra, sans formulaire. Police : Share Tech Mono. | Montrer où est la main et où est la machine, dans l’esprit du livecoding : « show us your screen ». | Un vers qui perd son mystère, ou un code illisible en jeu. |
| Le langage et la grammaire de l’artiste se créent dans Atelier, jamais dans Récital. Pour enrichir un instrument à partir d’un set, l’artiste rejouera la trace dans Écho et y retrouvera ce qu’il veut ajouter. | Récital ne sert qu’à jouer. | Un besoin de scène qu’Atelier et Écho ne couvrent pas. |
| L’artiste choisit la source sous « son » : une entrée audio, ou le son d’un onglet ou de l’ordinateur si le navigateur le permet. | Un son pris directement est plus net qu’un micro dans la salle. | Un choix trop long en jeu. |
| À l’ouverture d’une source, un réglage sans code vaut pour toute la scène. Le lien entre le son et une image précise s’écrit toujours dans le motif. | La force du son dépend de la source, pas du poème. | Un réglage qui gêne le jeu. |
| Comme dans Hydra, tout changement de l’image passe par du code. Glurdy apporte un environnement pour exécuter ce code avec intelligence. | Ce qui est à l’écran se lit dans le code, se corrige avant de se jouer et reste dans la trace. | Aucun cas identifié. |
| Une image se choisit à la main, jamais par un vers ni par le souffleur. Un clic écrit son code, `s0.initImage("port")` puis sa sortie vers `o1`, sans le jouer. Ce code la fait onduler doucement, comme la scène de départ : une image arrive vivante, l’artiste peut l’arrêter. Comme la scène de départ, elle ondule davantage avec les graves (`a0`) dès qu’une source de son est ouverte : ce lien est écrit dans le code, le réglage de la source n’y touche pas. Une fois joué, elle prend la place de la scène, et le motif en cours continue de la transformer. Les images se déposent dans Atelier et s’enregistrent dans l’instrument. On peut aussi en ajouter en récital : elles vont dans la trace. | La main choisit l’image, les mots choisissent ce qui lui arrive. Une image est une matière, ni un langage ni une grammaire. | Un geste de trop en jeu. |
| Écho n’est pas développé pour l’instant. | Décision du créateur du logiciel. | Sa décision contraire. |
| Glurdy n’ajoute aucune fonction à Hydra. `vers()` et `son()`, d’abord ajoutées, sont retirées. L’artiste peut composer ses propres fonctions dans Atelier. Tout script Hydra fonctionne tel quel. | Un seul langage à connaître, et un code qui se partage avec Hydra. | Une décision contraire du créateur du logiciel. |
| Le modèle peut écrire un motif lié au son, sous la même vérification que les autres. | Le son traverse l’image. | Des motifs sonores incontrôlables en jeu. |
| L’artiste peut prendre à la main une valeur pilotée par le son, puis la lui rendre. **Essentiel**, selon le créateur du logiciel. | L’artiste reste l’interprète, y compris face à la musique. | Aucun cas identifié. |
| L’instrument standard contient une scène et huit motifs nommés : marée, nuit, brume, orage, braise, verre, souffle, mémoire ([code](src/recital/standard.js)). La scène vit dans `o1`, le motif la transforme vers `o0`. Un motif remplace le précédent. | Jouer dès l’ouverture. La scène continue sous le motif. | Un besoin fréquent de cumuler les motifs. |
| La simplicité et l’immédiateté sont un [principe d’interface](VISION.md#principes-stables), pour Récital comme pour Atelier. Récital a une interface à la Hydra : vers, motif, jouer. | L’écran est un lieu de jeu. | Aucun cas identifié. |
| Les règles de développement habituelles du créateur du logiciel pour ses outils HTML ne s’appliquent pas à Glurdy. | Glurdy répond à d’autres contraintes. | Une décision contraire du créateur du logiciel. |
| Dans Atelier, chaque artiste crée sa propre grammaire autour des fonctions d’Hydra. Le vocabulaire d’Hydra reste entier. Un [lexique de départ](src/recital/lexique.js) dit ce que chaque fonction évoque, et l’artiste le réécrit. | Le sens d’un motif appartient à qui le joue. | Aucun cas identifié. |
| Les mots de l’écran disent l’intention poétique. Un seul chemin et un seul mot pour ce qui se joue : le vers est traduit en motif, le motif joué va dans l’écran « motif ». Les mots : vers, motif, jouer, lexique, souffleur, trace. L’aide et le choix du souffleur disent qu’il s’agit d’un modèle de langage, et Récital annonce toujours ce qui part et à qui. | Prolonger le livecoding vers l’écriture générative, sans vocabulaire technique ni masquer l’IA. | Un mot mal compris par les artistes. |
| Un vers écrit en langage naturel est traduit en code par le souffleur, qui peut employer les motifs composés dans Atelier. L’artiste modifie le code avant de le jouer. Aucun mot ne déclenche un motif automatiquement : les correspondances entre mots et motifs sont retirées. | Le langage naturel n’a d’intérêt que pour ce que le modèle interprète. Une troisième écriture, ni vers ni code, compliquait l’instrument. | Un jeu sans modèle qui manquerait de propositions. |
| Les motifs et le lexique s’écrivent seulement dans Atelier. Récital s’en sert et les transporte sans les montrer. | Atelier prépare, Récital joue. | Un besoin de les retoucher en plein set. |
| Le code de l’artiste reste libre. Une proposition qu’il modifie devient son code et n’est plus limitée à la liste fermée. | Glurdy prolonge la pratique d’Hydra. | Aucun cas identifié. |
| Un vers propose, l’artiste choisit, corrige et joue. Rien ne part tout seul. | L’artiste reste l’interprète. | Aucun cas identifié. |

### Premier recital.html

Il contient : vers, propositions, Jouer, code direct, fenêtre de projection, réaction au son, prendre et rendre une valeur pilotée par le son, journal de session exportable. Rien d’autre n’est promis. Il s’ouvre sur un instrument standard intégré, jusqu’à l’ouverture d’un autre.

### Choix de construction, à juger en jouant

Pris pendant la construction, sans avis du créateur du logiciel. Ils se changent facilement.

| Sujet | Choix fait dans Récital 0.1.0 |
|---|---|
| Durée et son écrits par le modèle | `[a, b].fast(vitesse).smooth()` et `a0(force, départ)` à `a3`, écritures natives d’Hydra. Répond provisoirement à la question 4. |
| Prendre et rendre | Glisser sur la valeur affichée, ou les flèches du clavier. Retour au son en 1,5 seconde. Répond provisoirement à la question 5. |
| Réglage du son | Sensibilité, silence, douceur, sur les valeurs à glisser déjà connues, avec quatre barres pour `a0` à `a3`. Retenu par source tant que la page est ouverte, absent de l’instrument et de la trace. |
| Images | Vignettes en bas de l’écran, ou Alt + 1 à 9. Recadrées au centre, réduites à 1 920 points et réencodées en WebP, sans les informations cachées de la photo. 60 Mo au plus par instrument. Pas de vidéo. |
| Propositions | Jusqu’à quatre, affichées une par une. Sans souffleur, Récital propose d’en choisir un. |
| Envoi au modèle | Entrée soumet le vers. Partent : ce vers, le nom, la phrase et les réglages de tous les motifs, le lexique et la liste des fonctions. Ne partent pas : le code des motifs, le reste du poème. En distant, le destinataire reste affiché dans « souffleur ». |
| Atelier | Trois textes sur l’image : scène de départ, motifs, lexique. Chacun s’essaie avec Ctrl + Entrée. Sur une ligne du lexique, Atelier montre ce que fait la fonction. |
| Lexique | Récital emploie celui de l’instrument ouvert, ou celui de départ. Il oriente le modèle sans changer ce qui lui est permis. |
| Changer de moteur | Possible à tout moment. En cas de panne, le code et les motifs joués par leur nom continuent. |
| Modifier un motif | « modifier » ouvre la proposition dans l’écran « motif » sans la jouer. |
| Nommer un motif | Dans Atelier seulement. Récital n’a pas de bouton pour cela : chercher un nom interrompt le jeu, et la trace conserve les propositions et le code joué. |
| Motif joué | Il remplace le précédent dans le code, sous la ligne `// motif`. |
| Moteur du navigateur | Qwen2.5-Coder 1.5B par `@wllama/wllama` 4.1.0, sur la carte graphique si le navigateur le permet. |
| Exports | L’instrument et la session sont en clair. |
| Code affiché | Éteint à l’ouverture. Le code va dans `s2`, qui n’est alors plus libre pour une image, le vers dans `s3`. Comme le vers joué seul, il dure 1,5 seconde plus une seconde pour 15 signes du vers, 2,5 secondes au moins. Sans vers, la longueur du code compte, 10 secondes au plus. Glurdy écrit cette durée, pas le modèle. La proposition du souffleur et le code joué se lisent tous deux s’ils diffèrent. S’ils n’ont plus aucune fonction en commun, le code se lit seul. Ne se montrent jamais : les commentaires, les propositions écartées, le code qui ne va pas à l’écran. |

## Décisions antérieures conservées

Prises par le créateur du logiciel le 23 décembre 2026 et compatibles avec les précédentes. Leur instruction complète est dans les [anciennes décisions](archive/DECISIONS-anciennes.md).

| Choix | Raison | Ce qui ferait changer d’avis |
|---|---|---|
| Employer `hydra-synth` 1.4.0 instrumenté de l’extérieur, sans modifier ses sources (ARB-006). | Images identiques sur la scène d’essai, liberté de code préservée, retour facile. | Une fonction qui exige un état interne inaccessible. |
| Isoler les scripts de l’artiste sans en exclure une famille, et sans accès implicite aux données privées (ARB-002). | Liberté de code et vie privée à la fois. | Un script important impossible à isoler. |
| Un vers jamais soumis ne sert de contexte à une autre demande qu’avec une autorisation propre (ARB-003). | Écrire n’est pas consentir à l’usage du texte. | Aucun cas identifié. |
| Quand l’artiste projette le code, le dernier code joué s’affiche sans confirmation à chaque fois (ARB-004). | Ne pas interrompre le jeu. | Une fuite constatée de commentaire ou d’adresse privée. |

**Ne s’appliquent plus** : le fichier unique `glurdy.html`, ses trois espaces reliés en mémoire, le modèle local obligatoire embarqué dans le HTML, le module et la sélection échangés entre espaces, l’autorité des deux cahiers, les 57 sessions, les mandats et les niveaux d’autonomie.

## Contradictions relevées

### Entre les décisions elles-mêmes

1. **« Hors ligne » et moteur du navigateur.** Le HTML s’ouvre hors ligne, mais ce moteur demande un premier téléchargement, environ 1,1 Go pour Qwen2.5-Coder 1.5B. Hors ligne sans cache, on joue sans modèle.
2. **Compatibilité avec Hydra.** Glurdy joue les scripts Hydra. Un code écrit dans Glurdy marche dans Hydra seul, sauf dans deux cas. S’il appelle un motif de l’artiste, il faut y copier ce motif. S’il nomme une image de l’instrument, il faut remplacer ce nom par une adresse web : Hydra charge ses images depuis le web, Glurdy accepte aussi celles de l’artiste, qui restent sur son ordinateur. L’exception est assumée.
3. **Clé en mémoire et code libre.** Sans isolation, le code de l’artiste ou une bibliothèque chargée pourrait lire la clé. L’isolation devient nécessaire dès le moteur distant.

### Avec le code existant

4. La page témoin et sa politique de sécurité interdisent toute connexion, et la fabrication refuse toute adresse web dans les sources. C’est juste pour le témoin. Récital permet des connexions sécurisées, puisque l’artiste choisit son service et ses bibliothèques. Le contrôle des sources demeure, et `verify` compte les requêtes.
5. *Levée* : la fabrication embarque Hydra, les bibliothèques et leurs notices.
6. Le [banc de lecture](essais/lecture/README.md) met les poids dans un HTML de 847 Mo et ne laisse au modèle que l’ordre de deux gestes. Il ne préfigure ni le chargement ni la génération décidés.
7. Les gestes de ce banc durent dans le temps, et les anciens documents écrivaient `vj.to({ angle: 0.4 }, 8)`. La durée s’écrit maintenant avec Hydra seul.
8. Le meilleur essai de génération repose sur une grammaire GBNF. Ollama, LM Studio et les services distants n’offrent pas forcément cette contrainte. Son résultat ne vaut pas pour eux.

### Avec les licences

Lecture technique, pas un avis juridique.

9. **Hydra.** Le paquet déclare « AGPL » sans préciser la version, et joint le texte de la version 3. Il ne dit pas si une version ultérieure est permise. Par prudence, un HTML qui contient Hydra se distribue sous la version 3.
10. **Distribution.** Fournir un HTML qui contient Hydra oblige à donner accès au code source correspondant et aux notices. Récital les porte sous « aide », avec l’adresse du dépôt.
11. **Bibliothèques des bancs.** Three.js, wllama et les dépendances d’Hydra sont sous MIT ou ISC, le découpeur de texte de Hugging Face sous Apache 2.0. Aucune incompatibilité connue avec l’AGPL-3.0.
12. **Modèles.** Qwen2.5-Coder 0.5B et 1.5B sont sous Apache 2.0. **La version 3B est sous licence de recherche Qwen**, qui exclut l’usage commercial sans accord : avis, ne pas la proposer par défaut. Les poids restent sous leur propre licence, puisqu’ils ne sont pas dans les HTML.
13. **E5.** Le modèle d’origine est sous MIT, mais la conversion utilisée dans le banc ne déclare aucune licence.

## Questions ouvertes

Les numéros sont stables : une question tranchée disparaît sans décaler les autres. Les questions 4, 5, 9, 13, 14 et 15 ont une réponse provisoire dans Récital, à confirmer en jouant.

| N° | Question | Ce que l’on sait | Ce qui permettrait de trancher |
|---|---|---|---|
| 4 | Comment le modèle écrit-il une valeur liée au son ? | L’écriture d’Hydra, `() => a.fft[0]`, est une fonction JavaScript, hors de la liste fermée. Le raccourci d’Hydra `a0(force, départ)` est retenu. Il ne plafonne pas la valeur quand le son est très fort. | Une forme essayée avec du son, puis le choix du créateur du logiciel. |
| 5 | Comment prendre et rendre : quel geste, et quel retour vers le son, immédiat ou progressif ? | Une fonction JavaScript libre ne laisse pas toujours voir quelle valeur prendre. | Un essai avec du son, puis le choix du créateur du logiciel. |
| 7 | Quel est le meilleur modèle ? | Qwen2.5-Coder 1.5B est le meilleur des [réglages essayés](essais/RESULTATS.md). | Un essai commun à plusieurs modèles, jugé par le créateur du logiciel. |
| 8 | Le modèle peut-il répondre au sens du vers ? | Non démontré. | Une comparaison à l’aveugle entre propositions du bon vers et d’un autre. |
| 9 | Combien de propositions ? | Quatre dans l’essai. Leur durée s’additionne si elles sont produites à la suite. | L’attente acceptable en jeu, mesurée. |
| 10 | L’image reste-t-elle fluide pendant l’interprétation ? Quel seuil retenir ? | Aucune mesure sur un poste de scène. | Des mesures sur le poste de l’artiste, son et projection actifs. |
| 11 | Quelle vitesse dans le navigateur ? | Lente sur un processeur seul ([mesures](essais/RESULTATS.md#récital-010)). Un fichier local n’a pas accès au calcul sur plusieurs fils. | Une mesure avec une vraie carte graphique. |
| 12 | Faut-il présélectionner par le sens (E5) les motifs montrés au modèle ? | Tous partent à chaque vers, ce qui pèsera sur un grand répertoire. Un second modèle alourdit l’instrument. | Un répertoire réel devenu trop long pour le petit modèle. |
| 13 | Le moteur peut-il changer pendant un set ? Que faire s’il tombe en panne ? | L’ancien cadrage le verrouillait. Sans modèle, le jeu continue. | Le choix du créateur du logiciel. |
| 14 | En distant, faut-il un accord à chaque envoi, ou un accord par set ? Quels services ? | L’annonce est décidée, pas sa forme. | Un essai en situation, et la vérification que chaque service accepte un appel depuis un fichier local. |
| 15 | Quelle technique d’isolation et quelle fenêtre de projection ? | Un premier essai d’isolation est encourageant, incomplet. | Un prototype avec Three.js, micro et deux écrans. |
| 16 | Quels navigateurs prendre en charge ? | Seul Chromium 143 a été essayé, sans interface. | Des essais sur les postes visés. |
| 17 | Que doit produire Écho : poème, PDF, relecture autonome ? | L’ancien cadrage prévoyait les trois. Rien n’est repris d’office. | Le choix du créateur du logiciel, après le premier Récital. |
| 19 | Que doit garder la trace pour qu’Écho puisse rejouer un set ? | Trois paradoxes. **Le geste** : tout changement de l’image passe par du code, sauf le réglage du son et la valeur prise à la main, geste essentiel. La trace note qu’une valeur est prise, pas laquelle, et rien du réglage ni de la source. **Le son** : l’image suit la musique, mais la trace ne contient ni la musique, ni son volume. Noter `a0` à `a3` au fil du temps suffirait peut-être, sans enregistrer le son. **La fidélité** : la vision veut une trace honnête, or un set rejoué ne sera pas identique. Il faut le dire, ou en garder davantage. Les sets joués d’ici là resteront incomplets. | Le choix du créateur du logiciel sur ce que fait Écho (question 17). |
