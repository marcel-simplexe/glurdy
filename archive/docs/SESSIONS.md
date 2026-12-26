> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../../README.md).

# Glurdy · Feuille de route réconciliée

[Feuille de route active](../ROADMAP.md) · [VAL-003](../DECISIONS-anciennes.md) · [Contrat fonctionnel v1.9](Glurdy-Cahier-fonctionnel-v1.9.md) · [Référence technique v1.8](Glurdy-Cahier-developpement-v1.8.md)

> Glurdy est un instrument de création poétique et audiovisuelle en temps réel. Il permet d’écrire, d’interpréter et de jouer l’image depuis le langage, de construire ses propres correspondances sensibles et de faire émerger, au cours d’une même performance, une œuvre visuelle et une œuvre littéraire.

## Diagnostic et choix de progression

La [vision](../VISION-ancienne.md) donne deux œuvres à considérer dès le premier essai. La [note de concept](Glurdy-note-de-concept-v1.8.md) propose un moyen de les examiner ensemble. La feuille initiale nomme bien les objets à construire, mais suppose souvent qu’on peut en une session fabriquer un outil, apprendre à le pratiquer et décider comment le corriger. Une réponse rapide peut interrompre un vers. Une bonne relecture vidéo peut laisser un texte inutilisable. Il faut pouvoir constater ces écarts avant de figer les gestes, les formats et les coûts.

**Point de départ.** La session 00 reste acquise. Le dépôt assemble trois sources en ordre fixe, vérifie les octets et un clic Chromium hors ligne. Les tests contrôlent aussi les 139 entrées et les échecs de fabrication. Le prototype de 1 147 octets ne rend aucune scène. Sa politique de sécurité et le filtre textuel de compilation devront être éprouvés avec les ressources intégrées, les travailleurs et le moteur d’inférence. La CI des deux demandes documentaires a réussi. Le contrôle manuel du HTML téléchargé reste à documenter selon le [README](../README-ancien.md), sans refaire 00. Les preuves sur poste vierge, le modèle, Hydra et la scène restent ouvertes.

Les [correspondances historiques](CORRESPONDANCE.md) expliquent les changements de numéros. La [matrice de couverture](MATRICE.md) complète les fiches par les cinq étapes de vérification de chaque engagement.

## Conception visuelle et ergonomique continue

À chaque interaction manipulable, examiner la composition de l’espace, la hiérarchie visuelle, la typographie, la lisibilité et la densité d’information. Observer les gestes nécessaires, le moment où chaque élément apparaît et s’efface et les ruptures d’attention. Comparer les repères dans Live, Studio et Archives à mesure de leur disponibilité. Distinguer ce que voit l’artiste de ce que reçoit le public. Essayer sur une version manipulable, recueillir une observation, ajuster puis rejouer. Préserver la singularité visuelle de Glurdy jusque dans les outils de préparation et d’édition. Ces pistes approfondissent la conception sans ajouter de fonctionnalité ni de seuil de recette.

## Comment conduire une session

- **Exigence existante.** Les codes renvoient au cahier avec ses critères complets. Le § 2 du cahier technique fixe les sorties de passe. Le § 2 du contrat fonctionnel et [DIALOGUE.md](../DIALOGUE.md) régissent les consultations. Le [suivi des exigences](../EXIGENCES.md) conserve les états réels. Un rattachement ci-dessous n’est jamais une preuve de conformité.
- **Conception.** L’ordre, les versions intermédiaires et les sous-étapes proposées organisent le travail. Chaque fiche donne le besoin, le résultat à manipuler puis l’épreuve qui conditionne la suite. Les prérequis sont les résultats cités et le socle de la passe. Les travaux indépendants peuvent avancer sur demande.
- **Expérience.** Les séances de pratique sont des rendez-vous dans ces sessions, hors décompte. Leurs hypothèses peuvent échouer. Toute fonctionnalité nouvelle reste soumise à arbitrage.
- **Sortie commune.** Codex reproduit les écarts, corrige, teste les régressions et migrations, exécute DEP02, documente versions, mesures, preuves manquantes et consigne de reprise selon [AGENTS.md](../AGENTS-ancien.md). Une preuve absente reste ouverte. Si elle conditionne une suite, suspendre cette dépendance, fournir le protocole et proposer des options. L’artiste juge les œuvres et autorise ses matériaux. Le créateur arbitre les évolutions, les écarts et le passage à la suite. Tout écart constaté, envisagé ou probable exige consultation dès sa découverte. Suspendre seulement la partie dépendante. Aucun enchaînement automatique.
- **Fin de passe.** Remettre le HTML d’essai et ses limites, observer un parcours réel, recueillir le récit de l’artiste puis corriger et rejouer le même parcours avant décision. Séparer bilan technique, interaction, pratique et révision. Une absence de retour ne vaut pas approbation. Ne pas publier de version sans autorisation.

## 01 · Faisabilité et première expérience artistique

**Entrée** — socle 00 et accord explicite. Peut-on jouer avant le modèle, puis garder la main quand il travaille ? Limiter l’essai à une scène, quelques fiches manuelles et trois vues minimales. Éprouver dès ici identifiants, schémas et ressources, sans construire Studio et Archives en entier.

**Essai de conception.** Observer le premier geste sur l’image mobile et l’arrivée de la proposition sous le vers. Vérifier ce qui attire le regard avant et après le clic.

### 01.1 · Premier mouvement hors ligne

**Cadre** — DEP01 DEP02 DEP03 DEP04 A01 A05 U01 REF02 REF04. Proposer un HTML minimal animé depuis les sources, avec un geste local visible. Le but est d’isoler le coût de l’ouverture. Aucun modèle, éditeur définitif ou verdict de compatibilité Hydra.

1. Après validation, partir de la révision adoptée sur branche dédiée. Lire les références et le journal, relever Node, navigateur, système, mémoire, GPU, résolution et état réseau. Conserver comme témoin les mesures de 00.
2. Préparer une animation déterminable à plusieurs instants et un geste qui en change visiblement un paramètre. Définir les repères temporels avant mesure. Distinguer ouverture du fichier, première image effectivement observée, mouvement et première réponse au geste. Signaler les horodatages seulement approximatifs.
3. Construire depuis deux copies propres du même commit avec Node fixé. Comparer octets et SHA-256, tester source absente, sortie altérée et ressource externe. Examiner les limites du filtre actuel sans supprimer les protections. Relever taille du fichier et capacité réelle du canal de distribution envisagé.
4. Déplacer et renommer le HTML seul. Couper le réseau avant ouverture sur profil neuf sans cache, lancer par double-clic, constater le mouvement à plusieurs instants puis agir. Répéter à froid, noter chaque durée et les erreurs. Distinguer navigateur automatisé hors ligne et coupure réelle du poste. Vérifier qu’aucune requête externe n’est nécessaire.
5. Remettre HTML, empreinte, relevés, procédure et anomalies. L’artiste essaie le premier geste et décrit quand il perçoit une prise sur l’image. Si une dépendance voisine, un cache ou une erreur empêche l’usage, isoler la cause et refaire l’essai. Un profil non testé reste ouvert. Aucun seuil de confort inventé, aucune qualification U01 globale.

### 01.2 · Une chaîne de référence et ses témoins

Après 01.1, figer hydra-synth 1.4.0, entrées, horloge, graines et pile graphique. Jouer une chaîne animée avec feedback et variation directe sur la référence intacte, puis dans un premier banc instrumenté. Ajouter des témoins pour fonction dynamique, tableau, valeur omise, erreur et reprise. Archiver les entrées et permissions afin de reproduire les comparaisons. Comparer images 1, 60 et 600, ordre et erreurs. Localiser toute dérive avant de généraliser le moteur. P01 P05 REF01 H01 H02.

### 01.3 · Comparer trois voies pour le moteur

**ARB-002 et ARB-005 · P01 P05 I03 I04 S03 J03 H01 H02 H03 D03.** Garder le témoin intact de 01.2. Comparer à périmètre réduit l’instrumentation d’hydra-synth 1.4.0, une adaptation de sa source et un moteur propre compatible. Sur les trois voies, jouer le même script intact puis une fonction personnelle setFunction(), un shader GLSL, un appel loadScript(url) autorisé et un canevas Three.js. Essayer aussi le refus de permission et un accès interdit au carnet avec des données fictives.

Pour chaque voie, livrer une scène manipulable ou un échec reproductible. Mesurer pixels, cadence, délais, mémoire et erreurs. Restaurer trois repères dont une transition sur un témoin minimal, identifier les textures et horloges inaccessibles. Comparer licences et effort de maintenance. Distinguer exécution, observation, pilotage, admission dans Vibe, journal et fidélité de reprise. Aucun privilège implicite ni interdiction pour la seule raison qu’une relecture échoue.

**Arbitrage obligatoire à la sortie de 01.3.** ARB-005 autorise la comparaison seule. Ouvrir une nouvelle consultation selon [DIALOGUE.md](../DIALOGUE.md) et le § 2 du cahier fonctionnel. Pour chacune des trois voies, présenter le prototype ou l’échec reproductible, les performances, les limites de compatibilité, les effets sur JavaScript et les bibliothèques externes, les capacités d’instrumentation et de relecture, les licences et les coûts de maintenance. Distinguer mesures et inconnues. Relier la continuité Hydra (DOCT-01), l’ouverture (DOCT-02), le jeu (DOCT-03), la confidentialité (DOCT-08) et la fidélité des traces (DOCT-09) aux compromis observés. Expliquer les options, leur réversibilité et la recommandation. Demander au créateur de choisir et consigner sa réponse dans [DECISIONS.md](../DECISIONS-anciennes.md).

Aucune architecture graphique durable ne peut être engagée sans son positionnement explicite. Une démonstration partielle ne qualifie pas la voie. En attendant, conserver le banc comme témoin provisoire et poursuivre, sur demande, les études indépendantes du modèle et du fichier unique.

### 01.4 · Un modèle transportable

Sur le fichier de 01.1, chiffrer séparément les poids, le tokenizer, les moteurs, le lecteur, DM Mono, LaTeX et le surcoût d’encodage. Distinguer mesures et estimations, comparer au canal retenu et réactualiser avec le vrai PDF en 06.5. F08. Puis comparer les candidats par licence, poids, tokenizer, moteur et besoins WebGPU. Examiner WebLLM parmi les options. Tester la lecture intégrée sans cache, y compris les ressources de calcul, et mesurer mémoire de décodage et taille réelle face au canal. Écarter les paquets non redistribuables ou tributaires du réseau, arbitrer si aucun ne passe. REF03 REF04 V08 DEP02 DEP04.

### 01.5 · Première lecture réelle

Dès la première requête, exclure tout vers voisin sans accord contextuel distinct et tracer les données réellement transmises. D05 V05. Avec le paquet admissible de 01.4, demander sur profil neuf un plan pour un vers inédit. Conserver en privé la réponse réelle, vérifier signatures et bornes, tester indisponibilité et absence de bascule distante. Mesurer chargement et inférence séparément. Revoir le candidat si le cache ou une réponse préparée est indispensable. A05 V08 V09 D02 D03.

### 01.6 · Trois chemins vers un geste

Associer sur la scène 01.2 deux expressions autorisées à deux gestes distincts. Avec 01.5, comparer fiche exacte, voisin lexical puis sémantique et relations avant/après à fiches constantes. Montrer les provenances et les échecs. Sans recherche sémantique réelle, laisser C et la chaîne D complète ouvertes. Repérer l’étape à reprendre. BIB01 N03 R01 R03 R04 R06 D04.

### 01.7 · Écrire sans déclencher

Relier 01.6 à un vers éditable et au code direct. Corriger une durée, attendre au-delà de la durée initiale, écarter ou jouer une fois. Continuer un second vers pendant la réponse. Vérifier focus, texte intact et scène inchangée avant décision. P04 G01 G03 G04 G05 V01 V03.

### 01.8 · Partager les ressources

Réunir 01.2 et 01.7 avec une entrée audio autorisée et changements de vue. Comparer rendu seul, avec son puis avec inférence. Mesurer délais, mémoire, ruptures et doubles initialisations. Jouer avant chargement et pendant panne. Si la scène décroche, isoler le coût et réessayer avant choix de pile. P02 A04 A08 S01 V07 V08 H04.

### 01.9 · Retrouver la décision

À partir de 01.7–01.8, versionner le premier schéma de passage, révision, horloge et geste. Relire une correction jouée et une mesure sans modèle. Comparer l’ordre, la valeur et l’absence du refus dans les exécutions. Réviser le schéma tant que la décision ne peut être reconstruite. P03 J01 J02 V04 AR01 AR02.

### 01.10 · Première improvisation

Reprendre le banc de 01.3 et démontrer aussi un set Code seul sans Studio, Vibe, fiche ni modèle chargé. Comparer une exécution avant chargement et sous panne. L01 V09. Essayer également le passage par Archives sans inférence puis la lecture d’un vers dans les deux vues minimales Studio et Live avec le même modèle. A05. En projection minimale, garder le code privé hors mode complet. Assembler 01.6–01.9 et une projection minimale contrôlée. Exécuter le protocole réduit ci-dessous, lire le texte seul le lendemain. Rejouer après correction de la gêne principale. P01 P02 P03 P04 P05 PJ01 R06 U01.

**Sortie** — fichier isolé à froid, ligne jouée avant modèle, vers inédit interprété, code lu puis joué, trois vues continues et relecture sans inférence. Comparer poids, délais, mémoire et écarts. Garder les hypothèses étayées, revoir la pile si elle bloque, demander arbitrage avant tout compromis sur autonomie, confidentialité ou geste.

## 02 · Moteur, jeu direct, interface et projection

**Entrée** — choix du créateur après 01.3, chaîne de 01.2, mesures de 01.8 et arbitrage de 01.10. Comment retrouver la rapidité d’Hydra sans perdre l’attention portée à l’image ?

**Essai de conception.** En complément de 02.4, comparer la présence des commandes pendant la correction, l’import et le passage au noir. Faire décrire le même instant depuis les deux écrans.

### 02.1 · Couvrir le langage Hydra

Couvrir le vocabulaire et les comportements existants d’hydra-synth 1.4.0, sans extension graphique native en phase 1. Construire un corpus autorisé par signature. Exécuter arguments omis, fonctions, tableaux, modulations et erreurs sur la pile témoin. Ouvrir une anomalie pour chaque écart et exclure les extensions différées. P01 P05 H01 REF01.

### 02.2 · Tenir le temps de l’image

Sur 02.1, rendre plusieurs sorties, alpha, canevas et feedback. Comparer les pixels aux trois repères après remise à zéro et variation de cadence. Expliquer les écarts avant d’utiliser ces états comme référence. H02 J03 P01.

### 02.3 · Corriger en jouant

Brancher 02.1–02.2 à Code. Coller, jouer ligne, bloc et document, provoquer une erreur puis reprendre. Vérifier la dernière chaîne valide, les commentaires et le nombre de gestes face à Hydra. L01 L02 L03 H05.

### 02.4 · Lire sur une image mouvante

Sur 02.3, essayer deux compositions avec DM Mono, tailles relatives, fond réglable, crochets et commandes masquables. Observer frappe sur images claires et sombres, focus, cibles tactiles et conflits clavier. Retenir avec l’artiste la variante la moins intrusive et rejouer. G07 L07 L03 H05.

### 02.5 · Accueillir une matière imprévue

Avec 02.2–02.3, préparer un lot partiel sur la scène en cours. Tester caméra, écran, fichier et source distante, refus, doublons, réaffectation, insertion et analyse sans diffusion. Vérifier la dernière chaîne en cas de perte et l’absence de lancement à la préparation. I01 I02 I05 H03 REF02.

### 02.6 · Programmer avec des dépendances isolées

Reprendre 01.3 sur le moteur de 02.2 et les entrées de 02.5. Déclarer un opérateur personnel avec setFunction(), modifier le shader, jouer une bibliothèque via loadScript(url) avec et sans copie locale puis alimenter une source depuis Three.js. Vérifier les versions, l’annonce réseau, les permissions et la conservation du script intact. Contrôler que le mode Libre ne donne aucun droit à Vibe Libre. Aucune entrée automatique dans le catalogue.

Essayer un script qui attend le document hôte. Si l’isolation empêche l’usage, garder la scène, fournir un cas minimal, séparer permission absente et divergence à conditions égales, puis consulter le créateur. Ne pas réduire le corpus. Conserver un jeu de régression pour 03.2, 04.5, 05.6, 06.6 et 07.2. P01 P05 I03 I04 D01 D03 D05 H03.

### 02.7 · Traverser les espaces

Réunir 01.9 et 02.3–02.6. Passer de répétition à A1/L1, naviguer, rappeler une réserve, préserver brouillons et aperçu isolé, clore et retrouver le set. Tester verrou, sauvegarde annulée, perte de vue et historique. Refuser toute mutation implicite. A01 A02 A03 A04 A06 A07 A08 A09 A10 L06 J01 J02 U04 U05.

### 02.8 · Choisir ce que voit le public

Avec 02.7 et les passages 01.7, ouvrir au noir puis parcourir les trois modes dans les deux sens. Essayer fermeture, miroir, réouverture et code refusé. Comparer texte courant et dernier succès au journal. ARB-004 · En mode complet, comparer immédiatement le dernier succès exact, commentaire fictif inclus, sans geste de validation ajouté. Jouer ensuite sans code visible, puis revenir au mode complet et vérifier la réapparition de ce dernier succès. Toute fuite hors des couches autorisées ou commande visible bloque la projection. L04 L05 PJ01 PJ02 PJ03 REC01.

### 02.9 · Répétition à deux regards

Sur 02.4–02.8, prolonger un jeu direct avec faute, import, perte de source et changement de vue. Recueillir séparément le récit du spectateur et les ruptures de concentration de l’artiste. Corriger puis refaire le parcours chronométré. H03 H04 H05 REC01 U04.

**Sortie** — Live manipulable sur deux écrans. Livrer comparaison au corpus, erreurs récupérées, noir et navigation privée sous rendu. L’artiste choisit l’équilibre entre présence du texte et visibilité de l’image. Réexaminer tout raccourci qui provoque un geste involontaire.

## 03 · Son, temporalité et mémoire de l’image

**Entrée** — entrées de 02.5, état de 02.7 et rendu de 02.2. Comment jouer avec le mouvement musical ou lui résister sans rupture ?

**Essai de conception.** Rendre perceptible le passage entre contribution sonore et commande manuelle. Observer si la lecture de la frise détourne du mouvement musical.

### 03.1 · Entendre la source

Qualifier micro et fichier autorisé sur silence, pulsation puis matière continue. Séparer décodage, analyse et diffusion. Distinguer refus, zéro et perte réelle sur un relevé synchronisé avant tout pilotage. I05 S01 S07.

### 03.2 · Lire la contribution

Avec 03.1, rendre inspectables base, contribution, somme bornée et priorité manuelle sur plusieurs contrôles. Tester les quatre commandes, saturation, refus global et expression opaque intacte. Rejouer aussi la fonction opaque de 02.6 sans imposer vj, sans inférer une liaison et sans modifier le script. Retrouver 0,25 rad sur le cas témoin. P02 S01 S02 S03 S04.

### 03.3 · Saisir et rendre

Sur 03.2, prendre à la valeur jouée, déplacer, rendre sous graves variables puis reprendre en cours de retour. Vérifier 0,52 puis 0,41 à mi-course du témoin, coupure et retour sans saut. Faire varier la durée avec l’artiste et rejouer le passage. S05 S06 S07 S08.

### 03.4 · Frise et horloges

Étendre 01.9 avec les mesures de 03.3. Aligner temps monotone et civil, interventions simultanées, transitions et futur inconnu du micro. Vérifier ordre stable, franchissement d’heure et masquage sans effet sur la liaison. J01 J02 J04 F05.

### 03.5 · Restaurer la mémoire visuelle

Avec 03.4 et 02.2, capturer tampons, horloges, positions et graines. Restaurer trois repères dont une transition. Supprimer un repère de test, repartir du précédent et comparer valeurs, pixels et coût mémoire. Signaler les sources incontrôlées. J03 J05 S08 H02 AR05 T04.

### 03.6 · Improviser contre le son

Sur 03.3–03.5, opposer nappe et pulsation brisée, introduire silence imprévu et perte de signal. Comparer courbes et sensation de reprise, corriger la liaison ou sa présentation puis refaire les trois repères. S07 S08 J03 J04 P02 P03.

**Sortie** — set manipulable avec frise. Fournir S08, reprise après perte, transition et feedback aux trois repères. La tolérance de calcul ne tranche pas la sensation de contrôle. L’artiste indique les passages à reprendre avant réemploi dans Vibe.

## 04 · Écriture, interprétation et jeu poétique

**Entrée** — geste 01.7, éditeur et projection 02, contrôles et mémoire 03. Peut-on chercher un mot pour le poème tout en gardant la possibilité de jouer au bon instant ?

**Essai de conception.** Comparer les rythmes de frappe, d’apparition du code et de retour au vers. Examiner les blancs, la sélection et la lecture publique sur une image contrastée.

### 04.1 · Garder un lieu d’écriture

Inscrire sous le passage une proposition distincte du texte. Essayer vers, sélection, strophe, poème et bascule Code. Comparer texte brut, blancs, sélection et accès clavier après retour. Garder les vers sans geste. G01 G02 G07 L02 L03 V01 V04.

### 04.2 · Continuer pendant l’attente

Sur 04.1, associer chaque réponse à sa révision. Provoquer réponses inversées, touche tenue et navigation pendant la frappe. Vérifier curseur, défilement, unicité et absence de départ différé, puis répéter avec inférence réelle. G03 REC02 U03 A08.

### 04.3 · Décider du moment

Avec 04.2, modifier 8 en 12, attendre, jouer, refuser, rappeler et revenir au code. Tester bouton et clavier ciblé, cible modifiée et échec. Contrôler départ unique, retour de sélection, projection et journal. G02 G04 G05 G06 G08 V03 X04 L06 REC03.

### 04.4 · Éprouver la mémoire choisie

ARB-003 · Avec un vers témoin jamais soumis, inspecter la requête avant accord explicite, après accord puis après retrait, y compris les extraits réutilisés. Ni projection ni sauvegarde ne valent accord. Refaire le contrôle sur index réel en 05.3. D05 BIB06. Sur 01.5 et 04.2, comparer mémoire coupée, fenêtre récente et motif autorisé vingt vers plus tôt. Retirer le consentement, dépasser le budget et provoquer une panne. Examiner contexte effectif, pic mémoire, médiane et p95 sur un set. V05 V06 V07 V08 V09 D02.

### 04.5 · Composer à fiches constantes

Avec 04.3–04.4 et le répertoire 01.6, opposer littéral et métaphore, avant et après. Comparer Fidèle, Interprétatif et Libre. Vérifier avec le script de 02.6 que le langage autorisé dans Vibe reste inchangé. I04. Tester plan hors bornes, relation impossible et vers inconnu. Attribuer chaque erreur à la bonne étape sans départ partiel. V02 R03 R04 R06 D03 D04.

### 04.6 · Écrire sans plaire à la machine

Sur 04.5, improviser une injonction puis une rumination avec fragments, silences, hésitations, reprises, répétitions, ambiguïtés, contradictions et ruptures de registre. Relire le lendemain sans code. Identifier les concessions de langue et corriger l’interaction qui les induit. P04 V01 V04 AR08.

### 04.7 · Laisser l’image répondre

Avec 02.8 et 04.6, alterner image seule et poème visible. Décrire le vers venu après un mouvement inattendu, puis essayer un retour immédiat au code. Confronter les récits du public et de l’artiste, contrôler la confidentialité et réessayer après correction. PJ01 PJ02 PJ03 REC01 REC02 REC03.

### 04.8 · Tenir un set à deux écritures

Réunir 04.1–04.7 avec le modèle réel. Reprendre A–D, tester correction, réponse tardive, rejet et réserve, corriger les régressions puis rejouer les huit scénarios et les deux recettes Vibe. G01 G02 G03 G04 G05 G06 G07 G08 REC02 REC03 R06 U03.

**Sortie** — Code et Vibe jouables avec le petit répertoire. Remettre chronologie des décisions, résultats à fiches constantes, texte autonome et récit des interruptions. Décider avec l’artiste si l’attente ou les corrections déforment le rythme avant d’élargir le répertoire.

## 05 · Studio, bibliothèques et grammaire personnelle

**Entrée** — cas vécus de 04.8, versions et verrou de 02.7. Une bibliothèque plus précise aide-t-elle le petit modèle à préserver la singularité de l’écriture ? Isoler le temps de préparation du bénéfice en jeu.

**Essai de conception.** Mettre en regard la fiche, son origine et l’aperçu. Vérifier que la densité des réglages ne masque ni les mots de l’artiste ni la distinction entre essai privé et scène active.

### 05.1 · Préparer en privé

Assembler scène, scripts intacts, médias, réglages, liaisons et réserves avec aperçu indépendant. Appliquer en mémoire et retrouver les mêmes identifiants en Live. Vérifier qu’une variation ne consomme pas le hasard de la scène. A02 A04 A07 ST01 ST03.

### 05.2 · Écrire ses fiches

Sur 05.1, associer expressions, exemples libres, gestes, fonctions et paramètres. Éditer deux lectures contradictoires, dériver sa version et retrouver l’origine. Distinguer note, contrainte, usage ponctuel et règle durable. Tester le retrait sans écraser les variantes. BIB01 R01 R05 V02.

### 05.3 · Contrôler ce qui circule

Avec 05.2, séparer conservation, indexation et diffusion. Insérer des témoins fictifs privés, autoriser puis retirer une note et répéter le cas du vers jamais soumis de 04.4. V05 V06. Examiner requête, index, adaptateur et export. Toute persistance indue bloque le partage. N03 BIB04 BIB06 D01 D02 D05 F03.

### 05.4 · Retrouver sans imposer

Indexer les fiches admises de 05.3. Comparer recherche lexicale et sémantique hors ligne sur paraphrases inédites. Montrer extraits, rangs et absences, mesurer poids, mémoire, délai et reconstruction. Vérifier que le voisin ne modifie jamais la règle. N03 BIB04 R01 R03 R04 R06.

### 05.5 · Accueillir un module

Avec 05.3–05.4, inspecter manifeste, droits et signatures sur copie. Importer deux fiches, n’en activer qu’une et comparer deux jeux de données en mémoire, personnel et tiers. Ce contrôle partiel doit être repris après export en 05.7. Vérifier empreinte, consentement et exclusion de la seconde fiche. C08.1 C08.2 C08.3 C08.4 C08.5 C08.6 C08.7 D01 D05.

### 05.6 · Traverser les conflits

Rejouer la dépendance de 02.6 avant et après qualification du module. Tester le refus de retrait sous verrou, même au noir. I04 A09. Sur 05.5, confronter deux modules et une règle d’auteur. Modifier une cible, retirer une dépendance hors verrou et rappeler la réserve. Vérifier arbitrage explicite, refus intégral, identité des versions archivées et cloisonnement. R02 R05 D02 D03 D04 D05 X01 X02 X03 X04 X05.

### 05.7 · Emporter la préparation

Reprendre C08.7 après export réel avec vague active et brume inactive, examiner le contexte et le journal après réouverture personnelle puis import tiers. Avec 05.1–05.6, inventorier droits et absences, exporter un instrument natif unique puis rouvrir sur profil vierge. Comparer A1, index, gestes et autorisations. Bloquer les dépendances irrésolues et vérifier le verrou pendant L1. ST01 ST02 ST03 A09 A10 M03 C08.6.

### 05.8 · Remplacer hors set

À partir de 05.7, inspecter un paquet local, prévenir des écarts et essayer annulation, altération puis remplacement autorisé. Rouvrir sans réseau avec ce seul remplaçant, refuser la bascule en jeu et vérifier l’absence de substitution sur panne. M01 M02 M03 M04 V09 ST02 REF03.

### 05.9 · Faire évoluer sa grammaire

Comparer deux états autorisés de 05.7 à modèle fixe selon l’expérience ci-dessous. Sur un témoin de 03.4, essayer la dérivation d’une préparation distincte. Réserver la preuve sur archive complète à 06.8. Corriger l’organisation puis réessayer sur des formulations réservées. Séparer coût d’entretien et bénéfice observé. ST04 R01 R02 R03 R04 R05 R06 BIB04 BIB06 D04.

**Sortie** — préparer A1 et le jouer sans export, vérifier R06 isolé et complet, verrou et deux réouvertures à froid. Examiner avec l’artiste les associations préservées, les surprises et les lectures uniformisées. Une bibliothèque plus riche peut aussi nuire.

## 06 · Archives, relecture et composition littéraire

**Entrée** — traces de 03, révisions de 04 et ressources de 05. Peut-on produire un poème qui se lise seul et une restitution dont les lacunes soient intelligibles ?

**Essai de conception.** Comparer la lecture du poème seul et celle des traces sur la frise. Observer si la typographie et les changements de vue permettent de reprendre le fil du texte après une sélection.

### 06.1 · Sceller sans perdre

Constituer le set témoin avec passage d’heure, refus, geste direct et feedback. Clore, annuler l’export puis retrouver L1 immédiatement. Comparer texte écrit autorisé, soumis, sortie brute, correction et jeu. Vérifier les risques de perte avant rechargement. A03 A06 A10 J02 J05 T01 U05.

### 06.2 · Retrouver un instant

Avec 06.1, naviguer par vers, liaison, geste ou repère. Comparer frise et journal, retrouver un code direct et une absence de source. Tester lecture privée sans inférence et projection au noir hors set. AR01 AR06 J04 A03 D04.

### 06.3 · Monter le lendemain

Depuis 06.2, lire d’abord le texte seul. Ordonner, répéter, retirer, garder un vers isolé puis rapprocher du code joué. Essayer une réécriture sur copie externe. Comparer les empreintes des originaux et décrire ce que le montage transforme. AR07 AR08 AR09 V04 P04 T05.

### 06.4 · Constituer le dossier privé

Avec 06.1–06.3, inventorier ressources, versions, segments et coûts du ZIP. Inspecter une copie altérée sans exécution puis créer une diffusion filtrée. Vérifier intégrité, absences nommées et exclusion des notes et accès privés. F01 F02 F03 F04 BIB06 AR04.

### 06.5 · Lire la chronologie imprimée

Mesurer le coût réel de LaTeX intégré face à 01.4, vérifier licence et impact sur le fichier natif. Sur le dossier 06.4, composer localement le PDF LaTeX avec bibliothèque et renvois horaires. Vérifier hors ligne heures vides, accents, caractères réservés, longues lignes, refus et gestes directs. Mesurer corps 10 points et interligne 12 dans chaque type de contenu. F05 F06 F07 F08 T02.

### 06.6 · Qualifier chaque segment

Sur le canevas Three.js de 02.6, perdre une horloge externe. Vérifier le jeu autorisé, la limite annoncée et la distinction entre capture et paramètres rejouables. I04 H03. Depuis 03.5 et 06.4, comparer trace, rendu silencieux, son autorisé et captation. Perdre caméra, adaptateur et repère, proposer une piste homonyme. Vérifier décalage, mesures conservées et dégradation annoncée avant export. AR01 AR02 AR03 AR04 AR05 X05 T04.

### 06.7 · Déplacer le lecteur

Avec 06.6, ouvrir le seul HTML de relecture sur un second poste vierge déconnecté. Contrôler trois repères, transitions, images et valeurs, sans poids ni module à installer. Mesurer mémoire de construction et de lecture et signaler les segments incomplets. F04 AR02 AR05 T03 S08 U06.

### 06.8 · Repartir du poème

Réunir 06.3–06.7. Refaire l’inventaire du ZIP cette fois avec PDF et lecteur définitifs. Reprendre le test ST04 de 05.9 sur la vraie L1. F01 F02 F04 F08. Produire texte, édition HTML ou PDF et sélection vers Studio. Créer A2, préparer le set suivant et rouvrir A1/L1. Refaire le montage après retour de l’artiste et comparer les empreintes. AR07 AR08 AR09 ST04 A07 T01 T02 T03 T04 T05 U05.

**Sortie** — passage direct du set clos à l’édition, dossier privé complet, lecteur séparé et préparation dérivée. Soumettre séparément le poème à lire et la restitution à regarder. L’artiste choisit les fragments et les usages publics. Une perte de source ne doit pas rendre les écrits inaccessibles.

## 07 · Qualification, pratique et distribution

**Entrée** — instrument intégré, préparations et dossiers de référence de 06.8. Sur quels profils et pour quelles pratiques peut-on annoncer un résultat reproductible ?

**Essai de conception.** Reprendre le même parcours sur différents écrans, au clavier et au tactile. Faire distinguer les couches publiques et les repères privés pendant un incident, puis vérifier les corrections en répétition.

### 07.1 · Refaire et inspecter

Reconstruire deux copies propres et contrôler les ressources altérées, les licences, la confidentialité et la taille distribuable. Ouvrir à froid sur les profils retenus et vérifier premier rendu, visite sans poids puis véritable inférence. Exclure les profils défaillants des annonces. DEP01 DEP02 DEP03 DEP04 REF02 REF03 REF04 U01 U06 A05.

### 07.2 · Comparer à Hydra

Sur la candidate 07.1, reprendre les témoins 01.3 et 02.6 ainsi que les cas de perte et de refus de 06.6. Isoler les verdicts de compatibilité et de restitution. I03 I04 S03 X05. Puis rejouer tout le corpus sur pile figée, avec et sans dépendances, puis comparer les parcours habitués/débutants. Publier dans le rapport les différences de pixels, erreurs et délais par profil. Ne revendiquer que les cas expliqués. P01 P05 H01 H02 H03 H05 REF01.

### 07.3 · Endurer et récupérer

Avec 07.1, comparer vingt minutes avec au moins vingt cycles entre espaces et le témoin sans navigation. Inclure son, projection, import, feedback, inférence, perte de source et réponses tardives. Relever p95, pires ralentissements, mémoire et ruptures face aux cibles H04. H04 U02 U03 U04 U05 J05 V08.

### 07.4 · Répéter en conditions scéniques

Après 07.2–07.3, rejouer A–D, si possible avec d’autres praticiens consentants. Tester clavier, tactile, lisibilité, noir et incidents devant spectateurs. Relire le lendemain. Hiérarchiser les obstacles de scène séparément des préférences artistiques. G07 G08 L07 H05 REC01 REC02 REC03 R06.

### 07.5 · Corriger les incidents de répétition

Reproduire chaque défaut signalé en 07.4, distinguer incident mesuré, préférence et écart fonctionnel. Pour chaque écart, consulter le créateur avant résolution. Préparer un test de régression, corriger dans le périmètre validé et rejouer le passage initial. Vérifier l’accessibilité et le manuel avec un nouvel utilisateur. Remettre une candidate identifiée et la liste des points ouverts. H05 G07 L07 D05.

### 07.6 · Qualifier la candidate figée

Après 07.5, figer révision, empreinte et profils. Pour chaque ligne de la matrice, rattacher la preuve à cette version. Rejouer les tests affectés et les cinq parcours du § 6.2. Comparer les résultats avant et après correction. Réouvrir une ancienne session, confronter dossier, PDF et lecteur sur un second poste. Refaire le contrôle de confidentialité des contextes, modules, projections et exports. Rendre un verdict par profil, avec impossibilités documentées. Si une correction change le binaire, reprendre les contrôles affectés avant diffusion. H01 H02 H03 H04 H05 U01 U02 U03 U04 U05 U06 T01 T02 T03 T04 T05 D05 REC01 REC02 REC03 G08 R06.

### 07.7 · Préparer une diffusion vérifiable

Avec 07.6, réunir sources, schémas, notices, licences, manuel, exemples autorisés, rapport et unique HTML testé. Vérifier fabrication, empreinte et CI sur la révision retenue. Préparer les notes et attendre l’accord explicite avant étiquette et release. Après publication autorisée seulement, retélécharger, comparer et répéter U01. DEP01 DEP02 DEP03 DEP04 U01 U06.

**Sortie** — distinguer candidat reproductible, profils aptes à la scène, appréciation de l’artiste et décision de diffuser. Conserver H01–H05 et U01–U06 par profil, les échecs et les limites de réouverture. Si diffusion différée, le contrôle du téléchargement public reste ouvert.

## Dossier de preuve de la passe 07

La matrice répartit les vérifications pour éviter de reporter toute la recette à une seule séance. Conserver pour chaque essai la révision, le profil matériel et logiciel, les entrées autorisées, les étapes, l’attendu, la mesure, les limites et le lien vers les preuves. Une absence de données ou de matériel laisse le point ouvert. Les résultats des séances artistiques restent distincts des vérifications techniques.

| Étape | Régressions à joindre au parcours |
|---|---|
| 07.1 | Démarrage à froid, fabrication et vérification des dépendances natives. Rejouer A05 dans Studio et Live avec une même instance, hors cache. |
| 07.2 | Corpus, clavier, erreurs et navigation. Refaire la chaîne complète avec imports, trois modes de projection et code personnel. |
| 07.3 | Mesures du son, prise, restitution, repères, frise et perte de signal sous charge. Comparer les temps d’image à la répétition témoin. |
| 07.4 | Rythme du vers, délais d’inférence, contexte et corrections face au public. Conserver l’essai séparé du modèle à fiches constantes. |
| 07.5 | En plus des corrections, refaire les scénarios modules, consentement, modèle de remplacement, dossiers, PDF, édition et A2. Tout changement rouvre les contrôles concernés. |
| 07.6 | Réconcilier les preuves sur la candidate figée. Refaire tout essai dont la transférabilité n’est pas démontrée. Verdict complet ou limites explicites par profil. |
| 07.7 | Vérifier que le fichier destiné au public est strictement celui qualifié. Ne conclure la preuve de téléchargement qu’après diffusion autorisée. |

**Cinq parcours de réception du § 6.2.** Sur la candidate de 07.6, reprendre successivement le set en Code seul de 01.10 et 02.9, le passage entre les deux écritures de 04.8, la bibliothèque personnelle avec révocation de 05.9, la perte de source et l’aperçu privé de 03.6 et 07.3, puis les deux devenirs du set de 06.8. Vérifier séparément le geste de scène, la trace et les deux œuvres possibles. Ne jamais confondre réouverture et reproduction fidèle.

## Expériences transversales

### Quatre improvisations et une lecture

Reprendre la [note de concept](Glurdy-note-de-concept-v1.8.md) en 01.10 sur un motif court, en 04.8 avec le véritable éditeur, en 05.9 avec la bibliothèque et en 07.4 en répétition. En 06.3 et 06.8, retrouver les traces autorisées de ces essais. L’artiste choisit les matériaux et peut retirer son accord. Garder les récits et textes privés par défaut. Ne versionner que des témoins autorisés.

1. Figer scène, contrôles, niveau sonore, extrait autorisé, durée, poste et versions. Restaurer l’état initial entre essais. Préparer un imprévu musical comparable et des formulations inédites de difficulté voisine, dont une image absente du dictionnaire. Alterner l’ordre entre répétitions pour limiter l’apprentissage. Réserver les mêmes vers fixes aux comparaisons contrôlées R06.
2. **A** · jouer en Code direct. **B** · utiliser le dictionnaire seul. **C** · ajouter la recherche sémantique locale. **D** · ajouter le micro-LLM réel. Conserver les mêmes fiches actives de B à D. Ne pas imposer un vers dans A. Comparer les retours au code dans B–D. Une condition indisponible est marquée non essayée. Une recherche lexicale seule est un témoin séparé.
3. Refaire une paire de passages en alternant image seule et poème visible, à dispositif constant. Demander au public quand il a perçu le lien entre vers et geste. Demander à l’artiste ce qu’il a retenu, évité ou reformulé en se sachant lu. Distinguer l’effet de la projection de celui du modèle.
4. **Mesures** — préparation et entretien, poids, mémoire, délais, irrégularités du rendu, corrections et abandons. **Observation** — situer un départ manqué, une attente choisie, un retour au code, une rupture ou une relance de l’écriture par l’image. **Récit** — recueillir les mots de l’artiste sur la pertinence, la diversité, la surprise, la fidélité et les concessions faites à la machine. Aucune note esthétique automatique.
5. Le lendemain, donner d’abord le texte seul, sans son, image ni code. Laisser choisir ce qui tient seul, ce qui doit bouger et ce qui peut disparaître. Lire ensuite avec les traces. Consigner ce que leur retour change. Distinguer le vers déjà formé sur scène de l’œuvre remontée. Refaire un passage après une correction ciblée.

### Hypothèse particulière au Studio

En 05.9, comparer une bibliothèque minimale et sa version enrichie par l’artiste, même modèle, mêmes réglages et même budget de contexte. Réserver des formulations jamais utilisées pour rédiger les fiches. Alterner les versions et observer C puis D pour chacune. À fiches identiques, inverser la relation temporelle du vers témoin pour distinguer composition et simple récupération. Examiner aussi une association volontairement paradoxale.

Si C s’améliore sans gain de D, vérifier si la recherche explique le bénéfice et réexaminer la composition. Si D suit mieux les fiches mais réduit la diversité, montrer les contre-exemples et réviser la sélection du contexte. Si le coût d’entretien ou l’autocensure augmente, revoir la préparation avec l’artiste. Une observation isolée ne tranche pas le choix du modèle. Toute modification d’ambition reste à arbitrer.

## Questions réservées au créateur et à la pratique

**Existant.** Le dictionnaire restitue les choix de l’artiste. La recherche retrouve les voisins. Le micro-LLM compose les relations. Le moteur valide puis exécute. L’artiste décide de jouer. R01 ne normalise que la recherche. AR08 accepte un vers seul. Le montage ultérieur reste compatible avec une œuvre née en scène.


**Hypothèses ouvertes.** Le cahier ne définit pas de bonne surprise, de quantité souhaitable de corrections ou de critère universel d’autonomie littéraire. L’artiste pourra désigner des cas significatifs en 04.6, 05.9 et 06.3. Les profils, modèle, taille viable, fréquence des repères et tolérances restent soumis aux mesures REF04. Décider de la licence du projet avant diffusion. Ne pas confondre cette décision avec les licences des ressources à examiner dès 01.4.

**Éventuelle fonction nouvelle, exclue du plan.** AR07–AR09 décrivent la sélection, le montage et les exports. Une réécriture libre intégrée avec conservation de variantes littéraires demanderait de préciser son lien au vers source et au code joué. L’éprouver d’abord hors application sur une copie. Décider ensuite si le montage prévu suffit. Aucune contradiction imposant de changer les sept passes n’a été relevée.


## Décisions et conditions de reprise

**Décisions acquises.** ARB-001 A sépare autorité fonctionnelle et prescription technique sans lever de contrainte. ARB-002 A maintient la cible Hydra intégrale sous isolation. ARB-003 A distingue contexte et soumission. ARB-004 A maintient la projection exacte et immédiate. ARB-005 B demande la comparaison avant le choix. VAL-001 et VAL-002 ont permis les études précédentes et la présente restitution. Aucun de ces accords ne lance le développement.

**Moments de décision.** Avant le premier essai, réunir poste et matériaux autorisés. Après 01.3, le créateur examine les preuves avant de retenir un moteur. Après 01.4–01.8, réexaminer la faisabilité du modèle et du fichier complet. À chaque fin de passe, distinguer les défauts à corriger, les questions d’usage à rejouer et les décisions de périmètre à présenter. La licence du projet reste à décider avant diffusion. Aucune option nouvelle n’est requise pour relire cette proposition.

Pour reprendre, suivre [REPRISE.md](../REPRISE.md) et le périmètre explicitement confié.
