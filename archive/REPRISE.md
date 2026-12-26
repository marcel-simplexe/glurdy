> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Reprendre Glurdy

Depuis une nouvelle conversation, partir des fichiers et de l’état Git réel. Vérifier la révision, les branches, les demandes de fusion et les fichiers non suivis. Préserver les études locales. Continuer une correction sur sa branche dédiée. Pour une nouvelle intervention, créer une branche dédiée depuis la base vérifiée.

## Consigne à copier

> Lis [VISION.md](VISION-ancienne.md), [AGENTS.md](AGENTS-ancien.md) et applique [DIALOGUE.md](DIALOGUE.md) dès le premier échange. Consulte la [note de concept](docs/Glurdy-note-de-concept-v1.8.md), le [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md) et le [cahier de développement v1.8](docs/Glurdy-Cahier-developpement-v1.8.md). Le premier cahier fixe les comportements et la recette fonctionnelle. Le second conserve les moyens techniques obligatoires et les contrôles selon ARB-001.
>
> Relis [DECISIONS.md](DECISIONS-anciennes.md), [DEVELOPPEMENT.md](DEVELOPPEMENT.md), [EXIGENCES.md](EXIGENCES.md) et [ROADMAP.md](ROADMAP.md). Vérifie les versions, les liens, les neuf principes DOCT-01 à DOCT-09 du § 1, les décisions et les consultations en cours. Compare les preuves aux sources et aux tests. Signale les limites et la première preuve manquante.
>
> Respecte les quatre niveaux d’autonomie de AGENTS.md. Préserve les invariants et engagements. Conçois et implémente librement dans le cadre ouvert. Pour tout écart constaté, envisagé ou probable, consulte le créateur selon le § 2 avec références, options, conséquences, avis motivé, question directe et contrôle prévu. Suspends seulement le travail dépendant. Conserve dans DECISIONS.md les réponses explicites et leurs réserves. Le silence ne vaut pas accord.
>
> Exécute uniquement l’intervention explicitement demandée. Ne rejoue pas 00. Pour une session de développement autorisée, reconstruis, exécute DEP02, vérifie les régressions et actualise le suivi. Si le matériel manque, livre un protocole et poursuis les vérifications indépendantes. Rends compte en français et prépare la suite sans la lancer. Respecte les contrôles Git et les autorisations distinctes de publication et de fusion.

## Point de reprise après MAND-02

Lire les [fiches actives](docs/SESSIONS.md) et la [matrice prévisionnelle](docs/MATRICE.md). Résoudre les anciens numéros avec la [correspondance](docs/CORRESPONDANCE.md). La session 00 reste acquise. MAND-01 intégré sur main, ARB-006 A confirmé. MAND-02 AUT-2 depuis a3b2a29 sur dev/mand-02. Études 01.4 (0c09013), 01.5 (1b45f1a) et 01.6 livrées pour examen. Retrouver la révision sauvegardée avec git log -1 -- lecture et comparer à la tête de la demande. Consulter le [banc et ses incidents](../essais/lecture/README.md) et le [journal](DEVELOPPEMENT.md). Reproduire sur poste le classement et la chronologie, vérifier les limites et toute décision nouvelle avant correction. Aucun travail en cours. Attendre les instructions du créateur. Pas de fusion de MAND-02, de MAND-03 ou de diffusion autorisée.

## Avant de fusionner

Vérifier la différence de code et les contrôles de la demande de fusion. Quand un HTML est produit, télécharger l’artefact, l’extraire et ouvrir le fichier seul dans un dossier vide, réseau coupé. Noter la machine, le navigateur, les étapes et les écarts. Réserver les essais de son, de projection et de fluidité au matériel concerné dès que ces fonctions sont disponibles.

## Reprendre une session, un mandat ou une passe

> Retrouve dans le journal et Git le mandat, son niveau AUT, la base et la dernière révision sauvegardée. Compare-les aux décisions intervenues depuis et aux autorisations encore applicables. Liste sessions terminées et en cours, résultats, preuves, incidents, consultations ouvertes et limites. Vérifie les prérequis de la prochaine action précise. Reprends au premier travail restant autorisé, sans refaire les acquis vérifiés. À chaque arrêt, actualise ces éléments et donne la consigne de reprise. Hors mandat, attends une demande explicite.
