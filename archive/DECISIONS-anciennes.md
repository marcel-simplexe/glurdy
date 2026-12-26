> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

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

## Registre des consultations

Appliquer [DIALOGUE.md](DIALOGUE.md) et le [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md), § 2. Avant attribution, consulter les entrées ouvertes, closes et provisoires. Incrémenter le plus grand numéro connu par catégorie ARB, QST, ALT, ALR ou VAL. Les exemples ne comptent pas. Conserver les lettres et les réserves. Relier toute nouvelle consultation qui change substantiellement les options.

À l’ouverture, noter identifiant, date, question, options, exigences, doctrine, statut, travail suspendu, travaux indépendants et lien vers la preuve. À la clôture, ajouter réponse exacte du créateur, justification exprimée, portée, durée, conséquences documentaires et techniques, preuve attendue et conditions de réexamen. Une recommandation ne vaut pas décision. Conserver l’historique.

### Consultations ouvertes

Aucun arbitrage ouvert.

Les questions techniques du début du journal restent à instruire. Leurs numéros de session renvoient au découpage initial.

### Décisions du 23 décembre 2026

Réponses explicites du créateur sans réserve ni justification supplémentaire communiquée. Les motifs de vigilance ci-dessous décrivent les enjeux techniques. Les choix ARB-001 à ARB-004 sont des règles générales jusqu’à décision explicite contraire. Tout écart, y compris une régression ou une restriction probable, rouvre la consultation. Les preuves produit restent à obtenir.

#### ARB-001 · Autorité documentaire

- Question · Quels éléments du cahier engagent le comportement ? § 2.1, DEP03, F08, P05, DOCT-01/06/09.
- A sépare garanties et moyens prescrits. B rend toute prescription reprise fonctionnellement normative.
- **ARB-001 : A** · Le cahier fonctionnel définit l’usage et la recette. Conserver les moyens prescrits dans la référence technique v1.8, sans abandon implicite. Vérifier le classement avec F08 (LaTeX et composition 10/12), P05 et DEP02, et réexaminer avant toute substitution.

#### ARB-002 · Compatibilité Hydra

- Question · Faut-il exclure les scripts qui dépendent du document hôte ? P01, I03–I04, D03, H03, DOCT-01/02/08.
- A conserve l’objectif intégral sous isolation. B exclut cette famille.
- **ARB-002 : A** · Maintenir P01 et l’isolation, sans accès privé implicite. Comparer à conditions égales fonction personnelle, shader et canevas externe, avec témoins de confidentialité. Soumettre toute incompatibilité résiduelle au créateur.

#### ARB-003 · Contexte d’un vers jamais soumis

- Question · Une autorisation distincte suffit-elle ? V05–V06, D02, D05, BIB06, DOCT-04/05/08.
- A autorise le contexte sur consentement spécifique. B exige aussi une soumission antérieure.
- **ARB-003 : A** · Distinguer contexte, interprétation et diffusion. Vérifier l’absence du témoin avant accord, sa présence autorisée puis son exclusion dès la demande suivant le retrait. Contrôler aussi les extraits réutilisés, le module et l’export.

#### ARB-004 · Projection du code

- Question · Le choix du mode complet suffit-il ? PJ01–PJ03, L01, I03, REC01/03, F03, DOCT-03/08/09.
- A conserve la projection immédiate du dernier succès. B ajoute une autorisation par fragment.
- **ARB-004 : A** · Conserver PJ03 et REC03 sans confirmation supplémentaire. Signaler le risque des commentaires et URL. Avec un témoin fictif, comparer le code exact, le passage sans code, le noir, les erreurs et la réapparition du dernier succès au retour en mode complet.

#### ARB-005 · Étude du moteur

- Question · Faut-il garder une cible unique ? P01, P05, J03, H01–H03, § 5.18, DOCT-01/02/09.
- A garde le moteur propre comme cible unique. B compare trois voies avant choix.
- **ARB-005 : B** · Mandat limité à une étude ultérieure. Comparer instrumentation de la référence, adaptation et moteur propre compatible. Sur un témoin intact, comparer temps, pixels, erreurs, ouverture, isolation, mémoire et trois restaurations. Examiner licences et maintenance. Revenir au créateur avec les résultats avant choix. Aucune architecture définitivement retenue.

#### VAL-001 · Passage à la phase B

Le créateur a répondu « Oui » à la validation de la phase A et à l’autorisation d’exécuter B selon le périmètre initial. Mandat ponctuel pour l’harmonisation, les contrôles et la demande de fusion documentaire (DEP03–04, DOCT-09). Vérifier la CI. Aucun mandat de fusion, de phase C, de développement fonctionnel ou de release.

#### VAL-002 · Passage à la phase C

Le 23 décembre 2026, réponse « oui » du créateur à la validation de B et à l’étude C avant adoption. La proposition de 57 sessions a été produite hors dépôt. Cette étape est close.

#### VAL-003 · Adoption avec ajustements

Le 23 décembre 2026, le créateur valide les sept passes, les 57 sessions comme cadre révisable et les cinq étapes de la matrice. Il autorise leur intégration documentaire sur branche dédiée et une demande de fusion. Vérifier [les fiches](docs/SESSIONS.md), [les engagements](docs/MATRICE.md) et [les correspondances historiques](docs/CORRESPONDANCE.md).

- P01/P05, DOCT-01/02 · 02.1 devient « Couvrir le langage Hydra ». Préserver les comportements existants sans extension graphique native en phase 1.
- G07, L07, PJ01–03, DOCT-03/04/06/08 · Approfondir l’ergonomie et la singularité visuelle dans chaque passe manipulable, sans ajouter de seuil ni de fonction.
- ARB-005, J03, H01–03, DOCT-01/02/03/08/09 · Après 01.3, présenter les trois voies et obtenir une décision explicite avant toute architecture graphique durable. La consultation sera ouverte avec les preuves disponibles. Les études indépendantes peuvent continuer dans leur périmètre autorisé.
- DEP03, DOCT-09 · Regroupements possibles dans le mandat explicite, en préservant identifiants, dépendances, résultats et preuves. Aucun démarrage automatique.

Les numéros du journal de 00 et des questions initiales restent ceux de l’ancien plan. Le présent cadre s’applique jusqu’à révision explicite. L’intégration n’autorise ni fusion, ni lancement de 01.1, ni release.

## VAL-004 · Organisation des mandats · 23 décembre 2026

Le créateur valide VAL-003 et institue AUT-1 à AUT-3. Les [14 regroupements](ROADMAP.md) couvrent une fois les 57 fiches. Vérifier la suite ordonnée des identifiants à chaque révision. Les règles de [décision](AGENTS-ancien.md) et de reprise restent indépendantes du nombre de conversations. Seul MAND-01 est confié en AUT-2, avec arrêt pour arbitrage après 01.3 et sans fusion fonctionnelle.

### ARB-006 · Moteur graphique · 23 décembre 2026 · clos

Quelle voie retenir après ARB-005 B ? A instrumenter Hydra, B adapter ses sources, C développer un moteur compatible, ou différer. P01/P05, I03/I04, S03, J03, H01–03, D03, DOCT-01/02/03/08/09. Voir [preuves, coûts et réserves](../essais/moteur/README.md). Conserver le témoin et contrôler scripts, refus et reprises sur un second profil après arbitrage.

**ARB-006 : A** · Le créateur retient l’instrumentation d’hydra-synth 1.4.0, sans réserve exprimée. Garder la référence intacte. Une adaptation des sources ou un moteur propre nécessiterait un nouvel arbitrage. La couverture Hydra, la fidélité des reprises et les conditions de licence restent à vérifier.

### MAND-02 · 23 décembre 2026 · portée

Le créateur valide MAND-01 dans ses limites expérimentales, confirme ARB-006 A et autorise la fusion de la nº 5, puis 01.4 à 01.6 en AUT-2. Qwen, E5, WASM et le conditionnement du [prototype](../essais/lecture/README.md) sont des choix d’essai réversibles. Aucune adoption durable de modèle, modification des exigences ou autorisation de diffusion. La validation ne couvre ni les essais personnels ni la fusion de MAND-02.
