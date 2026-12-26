> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Journal de développement

**Point de départ · cadrage v1.8** — Avant la session 00. Le dépôt initial contient les textes et le suivi. Aucune construction de l’application ni aucun essai fonctionnel n’est revendiqué. La prochaine action est décrite dans [SESSION-00.md](SESSION-00.md).

## Format d’une entrée

Pour chaque session, ajouter la date, la branche ou la révision de départ, l’objectif, les identifiants concernés et les fichiers modifiés. Indiquer les versions des outils et le matériel. Relever les commandes réellement exécutées, les mesures et les preuves. Distinguer les contrôles cloud des essais sur le poste de scène. Terminer par les limites, la validation de l’artiste si elle est acquise et la prochaine tâche précise.

## Session 00

2026-12-21 · Socle de compilation de la session 00. Cloud Linux x86-64, Node 24.22.3, npm 11.19.1, playwright-core 1.58.2, @sparticuz/chromium 143.0.4.

- DEP01–02 · src/, scripts/, tests/, package.json, package-lock.json, .node-version et .gitignore. Exécution de ./scripts/prepare, ./scripts/build, ./scripts/test puis ./scripts/verify. Trois tests réussis, aucun ignoré. Concordance des 131 rubriques et huit scénarios avec EXIGENCES.md, dont C08.1 à C08.7. Absence de style.css diagnostiquée par prepare et build. HTML altéré et fichier supplémentaire refusés.
- Seule sortie dist/glurdy.html, 1 147 octets. Deux copies propres des mêmes sources préparées et compilées séparément, comparaison cmp identique. SHA-256 commun `8e6d28c642df74eddc381e837efccf694f9104ea5c41ccc193a678669aa85023`.
- Inspection statique des références et comparaison aux sources réussies. Chromium 143.0.7499.0 sans interface a ouvert le fichier isolé en profil neuf, contexte Playwright hors ligne, titre et changement d’état au clic vérifiés. Aucune autre requête observée. Le réseau de la machine restait disponible.
- DEP03–04 · AGENTS.md, README.md, ROADMAP.md, DECISIONS.md, EXIGENCES.md, ce journal et .github/workflows/check.yml. [Audit et risques](DECISIONS-anciennes.md). Aucun changement des références.
- Restent à prouver après ouverture de la demande de fusion : exécution GitHub et contrôle manuel de l’artefact selon le [README](README-ancien.md). Aucun essai de scène, validation artistique ou recette U01 complète. Après acceptation, 01.1 mesurera le démarrage hors ligne du premier HTML animé.

## Consolidation documentaire hors session de développement

2026-12-21 · Départ `1fbf232`, branche `docs/vision-et-consignes` · DEP03, avant la passe 1. Définition artistique ajoutée à `VISION.md`, consignes consolidées dans `AGENTS.md` et contrôle consigné ici. Le texte sur Hydra est conservé malgré la répétition de l’ouverture. Aucun changement de recette ou de numérotation.

Contrôle DEP02 du prototype dans le cloud Linux x86-64, Node 24.22.3, npm 11.19.1. `./scripts/prepare`, `./scripts/build`, `./scripts/test`, `./scripts/verify` réussis. Trois tests réussis, aucun ignoré. HTML de 1 147 octets, même SHA-256 qu’en session 00. Clic vérifié dans Chromium 143.0.7499.0 en contexte hors ligne. Aucun essai sur matériel de scène ni validation artistique. Vérifier la CI et l’artefact selon le README avant fusion. Attendre l’accord de l’auteur avant 01.1.

## Phase B · harmonisation documentaire hors session

23 décembre 2026 · Base 34f6c15 de la [demande nº 1](https://github.com/marcel-simplexe/glurdy/pull/1), branche docs/cadre-fonctionnel-v1.9. DEP02–04. Après VAL-001, intégration de [DIALOGUE.md](DIALOGUE.md) à l’identique et du [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md) précisé par ARB-001 à ARB-005. Mise à jour de AGENTS.md, README.md, REPRISE.md, DECISIONS.md, EXIGENCES.md, du présent journal et de tests/session.test.js. Le cahier technique v1.8 reste intact. Aucun choix de moteur, aucune modification du plan ou du produit.

Cloud Linux x86-64, Node 24.22.3, npm 11.19.1. Exécution de `./scripts/prepare`, `./scripts/build`, `./scripts/test`, `./scripts/verify`. Cinq tests réussis, aucun ignoré. Les contrôles portent sur 131 rubriques dont sept C08, huit scénarios G, neuf DOCT, cinq parcours, quatre DEP et les renvois aux cinq décisions. Les contrôles documentaires isolés acceptent le témoin et refusent cinq copies altérées (cahier absent, doublons DOCT ou C08, titre changé, renvoi ARB-004 retiré). Liens Markdown locaux vérifiés. Deux espaces de saut de ligne dans l’exemple de DIALOGUE.md conservés conformément à l’original.

HTML inchangé de 1 147 octets, SHA-256 `8e6d28c642df74eddc381e837efccf694f9104ea5c41ccc193a678669aa85023`. Clic réussi dans Chromium 143.0.7499.0 en contexte hors ligne. Aucune preuve de conformité fonctionnelle ou artistique déduite des titres. Vérifier la CI de la demande et le téléchargement manuel selon le README. Attendre la validation explicite avant la phase C. Ne pas lancer 01.1.

## VAL-003 · adoption documentaire hors session

23 décembre 2026 · Branche docs/roadmap-57 sur fd23c84, après VAL-002. DEP03, avant la passe 01. ROADMAP.md renvoie aux fiches, à la matrice et aux correspondances dans docs/. AGENTS.md, REPRISE.md, DECISIONS.md, EXIGENCES.md et README.md distinguent plan actif et acquis. Le titre de 02.1, la conception continue, l’arbitrage après 01.3 et les regroupements autorisés suivent les précisions de VAL-003.

Cloud Linux x86-64, Node 24.22.3, npm 11.19.1. Exécution de `./scripts/prepare`, `./scripts/build`, `./scripts/test`, `./scripts/verify`. Neuf tests réussis, aucun ignoré. tests/roadmap.test.js vérifie les sept passes, les 57 fiches, les correspondances des 21 et 54 sessions, les cinq étapes ordonnées pour 139 engagements et les liens locaux du suivi. HTML témoin de 1 147 octets, même empreinte qu’en 00. Chromium 143.0.7499.0, clic en contexte hors ligne. Aucune mesure de scène ni validation artistique.

Contrôler la CI et le fichier téléchargé selon le README avant fusion. Revoir les bases des demandes dépendantes après chaque fusion autorisée. Attendre une demande distincte pour 01.1. Les fiches décrivent des travaux futurs.

## VAL-004 et MAND-01 · AUT-2 · passe 1 · 23 décembre 2026

Fusions GitHub nº 1 à 4 par marcel-simplexe, commits préservés, validateur automatique GitHub. Les nº 2 et 3 reciblées sur main conservent les arbres testés par Actions sans nouvelle exécution. DEP02 local et HTML des quatre artefacts vérifiés hors ligne avec Chromium (connecteur GitHub, 1 147 octets, même empreinte que 00). Les actions checkout, setup-node et upload-artifact v4 déclarent Node 20. GitHub signale la bascule sur 24. Tester séparément leurs versions natives Node 24 et comparer l’artefact avant adoption. Aucun changement de workflow.

### 01.1 · Premier mouvement

Base 1f44964. DEP01–04, A01/A05/U01, REF02/04 partiels. Animation originale sans média tiers. Le clic modifie l’amplitude sans interrompre le temps. DEP02, dix tests dont source absente, altération et import CSS, aucune requête supplémentaire. Linux x86-64, limite 8 Gio, Node 24.22.3, Chromium 143.0.7499.0 automatisé, profils neufs hors ligne dans un processus partagé, fenêtre 1280 × 720, Canvas 2D 1120 × 580, accélération non établie.

Millisecondes depuis navigation file, puis latence depuis clic. Instrumentation de verify sur les trois premiers dessins, somme alpha différente et disparition de l’encre périphérique au clic. Lecture des pixels incluse.

| Profil | Gestionnaire prêt | Dessin initial | Mouvement | Troisième | Réponse |
|---|---:|---:|---:|---:|---:|
| 1 | 16,7 | 53,8 | 72,8 | 136,1 | 26 |
| 2 | 13,8 | 43,4 | 62,7 | 100 | 20,4 |
| 3 | 13,7 | 44,6 | 61,6 | 98 | 21,1 |

2 288 octets, SHA-256 926016bbb0132a668993f69df73d8019c581ff5dadb593bac74d2b0aa11dd645. Canal HTML joint et Actions à vérifier sur cette sortie. Le filtre lexical manque les URL construites et peut refuser des littéraux bénins. CSP restrictive avec code inline, aucune garantie contre un fichier modifié. Vérifier l’empreinte avant ouverture. Sur poste, suivre README par double-clic avec coupure physique, chronométrer depuis le geste d’ouverture, noter l’instant où l’artiste perçoit le contrôle. L’affichage écran, le démarrage du processus, les restrictions file du navigateur et U01 complet restent ouverts.

### 01.2 · Référence et témoins

Deux archives propres de bdad5bb, DEP02 et comparaison binaire réussis avec la même empreinte. Préparation indépendante du banc depuis la racine après DEP02, avec npm ci --prefix lab --ignore-scripts puis node lab/run.js. Les HTML de reports s’ouvrent seuls sans fragment pour jouer. Les sources de référence proviennent du paquet npm hydra-synth 1.4.0 verrouillé (AGPL v3), sans modification pour R et A. L’éditeur Hydra n’intervient pas. A observe l’heure et l’alternance des tampons par enveloppe de tick. Entrées dans lab/scene.js, aucun média privé, réseau coupé, son et capture désactivés.

P01 P05 REF01 H01 H02 en exploration. Chromium 143, SwiftShader demandé, WebGL highp, 64 × 36, graine JS 41, 30 bpm, pas de 1000/60 ms. Fonction de fréquence, synchro par tableau, phase omise, feedback 65 %. À 12, TypeError sur méthode absente puis oscillateur par défaut. Retour à 14, rampe de 20 à 40, saut à 90. Première tentative invalidée par une horloge libre avant le test. Horloge manuelle dès l’ouverture désormais. 600 appels observés sur A, temps final 10 s à l’arrondi près. Zéro pixel RGBA divergent aux images 1, 10, 12, 30, 60, 120 et 600. Empreintes 1, 60, 600 dans l’ordre.

    8af13f0bd4d82f021355d906e13cd665c5d25e6f44a518f280d53dabb698cbde
    0645f9f9587c8d17bae5aab0aebac73a0adb20f203e397e6377727748ec53276
    8cc6b1ea0c0454bd256e658e2bdac6d4b913d9ca73c5f84153b90e0f9d4b19ac

DEP02 réussi, application inchangée. Les lectures synchrones ralentissent le rendu. Comparaison limitée à une chaîne et une sortie. Corpus complet, modulation et routage restent ouverts.

### 01.3 · MAND-01 · arbitrage rendu

Après 588dc69, comparaison ARB-005 B effectuée. [Rapport, sources, contrôles et limites](../essais/moteur/README.md). Trois voies exécutées. Le refus de script diffère en C, le carnet fictif reste inaccessible et les repères sont reconstruits depuis zéro. Après examen de 0e28723, le créateur retient le 23 décembre 2026 la voie A, instrumentation d’Hydra ([ARB-006](DECISIONS-anciennes.md)). Aucun nouveau mandat engagé. Suivre [REPRISE.md](REPRISE.md). Les essais sur poste et l’examen des licences restent ouverts. Aucune qualification de scène.

## MAND-02 · AUT-2 · 23 décembre 2026

MAND-01 validé dans ses limites, ARB-006 A confirmé. Nº 5 fusionnée sur main en a3b2a29 avec ses quatre commits. Artefact de 36026b2 identique à 01.1 et vérifié hors ligne. DEP02 réussi avant et après. Restent les essais personnels, la couverture Hydra, la reprise générale et la revue des licences.

### 01.4 · Transport

Deux générateurs et un encodeur lus sur profils vierges. [Mesures, incidents et reproduction](../essais/lecture/README.md). Qwen retenu à titre expérimental pour 01.5. V08, REF03/04, DEP02/04 et F08 restent partiels.

### 01.5 · Première lecture

Après 0c09013, Qwen sur passage inédit, profil Chromium hors ligne, fichier isolé. Chargement 3,57 s dont décodage 0,70 s, inférence 30,36 s pour 64 jetons d’entrée et une décision binaire, sous charge concurrente. [Protocole](../essais/lecture/README.md). Plan valide mais chronologie erronée. Réponse et prompt conservés hors Git. Aucun témoin privé transmis. Panne par ressource retirée, refus sans réseau. Aucun profil A05 qualifié. Retester V05, V08/09, D02/03/05 en intégration et reprendre la formulation en 01.6.

### 01.6 · Deux correspondances et une relation

Depuis 1b45f1a, [prototype, commandes, essais, mesures et incidents](../essais/lecture/README.md). Branche dev/mand-02, sources de référence Hydra inchangées. Le choix des associations appartient à l’artiste. Le dictionnaire seul permet de jouer sans modèle. La recherche lexicale retrouve « marées » mais ne rapproche pas « la mer monte » de « marée ». Le tokenizer initial donnait deux vecteurs identiques. Après remplacement du tokenizer de recherche par celui d’origine, E5 place « marée » au premier rang pour cette expression.

BIB01, N03, R01, R03, R04, R06 et D04 explorés sur deux fiches, sans module ni archivage. Les essais ponctuels, la sortie à un jeton et le seuil ajusté sur ce corpus ne permettent aucune qualification globale. Le poids, le profil WebGL, le temps de première lecture et les ambiguïtés doivent être éprouvés sur poste. Aucune licence du projet décidée. Suite uniquement sur instruction du créateur.

Les vers R06 inversent les gestes à fiches constantes puis dans la chaîne complète. La première version échouait en inversant les propositions du vers. Après correction du sujet, les deux contre-épreuves donnent également l’ordre attendu sur ce corpus. DEP02 réussi, 14 tests. La CI reste indépendante du banc lourd. Deux constructions du prototype sont identiques, SHA-256 b3c1f5c19368c097dadbb41643a8bdad1a7c466ed789fbd624c32b9b64c93a7a.
