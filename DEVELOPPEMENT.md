# Journal de développement

**Point de départ · cadrage v1.8** — Avant la session 00. Le dépôt initial contient les textes et le suivi. Aucune construction de l’application ni aucun essai fonctionnel n’est revendiqué. La prochaine action est décrite dans [SESSION-00.md](SESSION-00.md).

## Format d’une entrée

Pour chaque session, ajouter la date, la branche ou la révision de départ, l’objectif, les identifiants concernés et les fichiers modifiés. Indiquer les versions des outils et le matériel. Relever les commandes réellement exécutées, les mesures et les preuves. Distinguer les contrôles cloud des essais sur le poste de scène. Terminer par les limites, la validation de l’artiste si elle est acquise et la prochaine tâche précise.

## Session 00

2026-12-21 · Socle de compilation de la session 00. Cloud Linux x86-64, Node 24.22.3, npm 11.19.1, playwright-core 1.58.2, @sparticuz/chromium 143.0.4.

- DEP01–02 · src/, scripts/, tests/, package.json, package-lock.json, .node-version et .gitignore. Exécution de ./scripts/prepare, ./scripts/build, ./scripts/test puis ./scripts/verify. Trois tests réussis, aucun ignoré. Concordance des 131 rubriques et huit scénarios avec EXIGENCES.md, dont C08.1 à C08.7. Absence de style.css diagnostiquée par prepare et build. HTML altéré et fichier supplémentaire refusés.
- Seule sortie dist/glurdy.html, 1 147 octets. Deux copies propres des mêmes sources préparées et compilées séparément, comparaison cmp identique. SHA-256 commun `8e6d28c642df74eddc381e837efccf694f9104ea5c41ccc193a678669aa85023`.
- Inspection statique des références et comparaison aux sources réussies. Chromium 143.0.7499.0 sans interface a ouvert le fichier isolé en profil neuf, contexte Playwright hors ligne, titre et changement d’état au clic vérifiés. Aucune autre requête observée. Le réseau de la machine restait disponible.
- DEP03–04 · AGENTS.md, README.md, ROADMAP.md, DECISIONS.md, EXIGENCES.md, ce journal et .github/workflows/check.yml. [Audit et risques](DECISIONS.md). Aucun changement des références.
- Restent à prouver après ouverture de la demande de fusion : exécution GitHub et contrôle manuel de l’artefact selon le [README](README.md). Aucun essai de scène, validation artistique ou recette U01 complète. Après acceptation, 01.1 mesurera le démarrage hors ligne du premier HTML animé.

## Consolidation documentaire hors session de développement

2026-12-21 · Départ `1fbf232`, branche `docs/vision-et-consignes` · DEP03, avant la passe 1. Définition artistique ajoutée à `VISION.md`, consignes consolidées dans `AGENTS.md` et contrôle consigné ici. Le texte sur Hydra est conservé malgré la répétition de l’ouverture. Aucun changement de recette ou de numérotation.

Contrôle DEP02 du prototype dans le cloud Linux x86-64, Node 24.22.3, npm 11.19.1. `./scripts/prepare`, `./scripts/build`, `./scripts/test`, `./scripts/verify` réussis. Trois tests réussis, aucun ignoré. HTML de 1 147 octets, même SHA-256 qu’en session 00. Clic vérifié dans Chromium 143.0.7499.0 en contexte hors ligne. Aucun essai sur matériel de scène ni validation artistique. Vérifier la CI et l’artefact selon le README avant fusion. Attendre l’accord de l’auteur avant 01.1.
