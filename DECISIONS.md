# Décisions et questions ouvertes

Le cahier v1.8 et la vision constituent le cadre initial. Consigner ici les arbitrages ultérieurs en conservant la date, le motif, les solutions examinées, les conséquences, les preuves et les exigences touchées.

## Questions à instruire

| Question | Première preuve attendue |
|---|---|
| Quelle taille permet encore une ouverture et une distribution simples ? | 01.1 et 01.3, mesurer le HTML nu puis avec les poids natifs. |
| Quels écarts avec Hydra subsistent ? | 01.2, mêmes entrées et dépendances, comparaison documentée. |
| Quel modèle et quel moteur d’inférence retenir ? | 01.3 et 01.4, licence, inférence réelle hors ligne et mesures sous rendu. |
| Quelle valeur ajoute la composition par le modèle ? | 01.6 puis passe 4, essai R06 à fiches constantes. |
| Jusqu’où peut-on rejouer un set ? | 01.5 puis passe 6, comparer les segments avec et sans sources enregistrées. |
| Quelle licence pour Glurdy ? | Décision de l’auteur, distincte de l’inventaire des licences tierces. |

## 2026-12-21 · Session 00

Pour DEP01 à DEP04, Node 24.22.3 suffit à assembler trois sources en ordre fixe sans regroupeur ni dépendance applicative. Le verrou npm fixe les outils du test navigateur. Chromium système bloque les URL locales dans le cloud et le CDN Playwright a refusé Firefox (403). Le binaire Chromium de test issu du registre npm permet une vérification Linux reproductible. Voir [les mesures](DEVELOPPEMENT.md#session-00). Réexaminer ce choix lors de l’intégration des ressources natives.

### Audit du cadrage

Le § 2 inclut le socle DEP en passe 1, SESSION-00 en avance la préparation. Les quatre commandes existent dès maintenant. Les critères sur le modèle, le PDF et les versions qualifiées restent ouverts. Aucun conflit bloquant relevé avec la vision. Le fichier LICENSE figurant dans l’arborescence cible attend la décision de l’auteur.

| Risque prioritaire | Mesure et décision |
|---|---|
| Restrictions locales et limites de distribution (U01, REF02, DEP04) | En 01.1 relever taille, délai d’ouverture et erreurs par navigateur hors réseau. En 01.3 comparer le fichier avec poids aux limites du canal avant choix du modèle. |
| Écarts visuels (P01, REF01) | En 01.2 comparer les images à entrées et horloges égales, consigner les écarts avant extension du corpus. |
| Blocage du rendu et droits des poids (REF03–04) | En 01.3 vérifier redistribution et première réponse sans cache. En 01.4 comparer mémoire, délais et images perdues avec et sans inférence avant de fixer les profils. |
| Relecture incomplète et vie privée (D01, J01) | En 01.5 comparer événements et sorties avec et sans médias. Identifier les segments non reproductibles. En passe 5 vérifier les refus d’accès avant export. |
| Perte de maîtrise du geste (G01–08, R06) | En 01.6 observer curseur, délai et déclenchement explicite, puis comparer à fiches constantes en passe 4 avec l’artiste. |
