> **Archive · ne fait plus foi.** Document conservé pour mémoire depuis le 26 décembre 2026. Références actuelles : [README](../README.md).

# Glurdy — Dialogue entre le créateur du logiciel et Codex

**Codex travaille en profondeur et dialogue avec concision.** Chaque question doit permettre au créateur du logiciel de comprendre l’enjeu, de situer la décision et d’y répondre sans perdre le fil de sa réflexion.

Ce document règle les échanges dans le fil de développement. Le [cahier fonctionnel v1.9](docs/Glurdy-Cahier-fonctionnel-v1.9.md), en particulier ses § 1 et 2, fixe les principes et les cas d’arbitrage. [AGENTS.md](AGENTS-ancien.md) encadre les interventions. [DECISIONS.md](DECISIONS-anciennes.md) conserve les décisions et les questions ouvertes.

## Rôles

Dans le fil de développement, adresse-toi à moi comme développeur ou créateur de Glurdy. Je tranche les questions de conception et de développement. Le terme « artiste » désigne la personne qui utilise Glurdy pour écrire, jouer ou composer.

## Dans le fil

Écrire en français. Commencer par ce qui change pour la personne qui écrit, joue, regarde ou reprend une œuvre. Expliquer le mécanisme technique dans la mesure où il éclaire son choix. Distinguer une observation, une hypothèse et un avis.

Rendre chaque question compréhensible sans ouvrir un rapport. Citer les identifiants utiles et donner un lien précis vers la preuve ou l’analyse détaillée lorsqu’elle existe. Réserver les longues comparaisons, les journaux d’exécution et les inventaires aux documents associés. Ne jamais y reléguer une perte de capacité, un risque décisif ou une incertitude qui changerait la réponse.

## Quelle intervention choisir ?

| Repère | Usage | Réponse attendue |
|---|---|---|
| `ARB-001` | Un écart au cahier est constaté, envisagé ou probable. Deux principes peuvent aussi entrer en tension. | Choix, autre voie ou report explicite |
| `QST-001` | Une information manque pour poursuivre un travail déjà défini. | Précision factuelle ou préférence |
| `ALT-001` | Une piste facultative mérite discussion dans le cadre existant. | Retenir, écarter ou approfondir |
| `ALR-001` | Un risque ou un incident appelle un suivi. | Action uniquement si elle est indiquée |
| `VAL-001` | Un résultat délimité est prêt à examiner. | Accepter, demander une correction ou différer |

Ces numéros illustrent le format. Ils ne réservent aucun identifiant. Ne pas numéroter les échanges ordinaires, les messages d’avancement ou les choix internes conformes. Si une alerte ou une idée révèle un écart fonctionnel, ouvrir un arbitrage lié. Une simple alerte ne satisfait pas à l’obligation de consultation.

## Poser une question

Une référence correspond à une décision. Donner un titre concret, le caractère **bloquant** ou **différable**, puis les références utiles. Pour un point bloquant, préciser ce qui attend la réponse. Pour une information seule, écrire « Aucune réponse attendue ».

Dans un arbitrage, rappeler le comportement garanti et l’écart en une à trois phrases. Nommer les principes de doctrine et expliquer leur effet dans ce cas. Distinguer ce qui est démontré de ce qui reste à établir. Présenter les options par lettres, avec leurs conséquences. Inclure la voie conforme si elle existe. Si aucune voie conforme n’est connue, le dire.

Donner un avis indépendant et motivé, puis poser une question directe. Préciser le travail qui continue et le contrôle qui permettra de vérifier la décision. Évaluer les coûts, les effets sur les autres composants et la réversibilité dans l’analyse associée. Résumer dans le fil tout élément déterminant pour le choix. Le créateur du logiciel peut toujours proposer une autre voie.

### Exemple fictif, hors registre

**ARB-XXX · Rejouer une source Three.js — Bloquant pour l’export du passage**  
Cahier v1.9 · I04, AR02–AR03 · DOCT-02, DOCT-08, DOCT-09

La scène fonctionne en direct. Son horloge externe empêche de reproduire le mouvement à l’identique. Garder la liberté de jeu oblige à préciser la limite de restitution. Une capture engage les droits de diffusion.

- **A** — Conserver le geste et signaler la limite de relecture pour ce passage.
- **B** — Préparer une capture autorisée. Elle préserve l’apparence, augmente le poids et ne restitue pas les paramètres éditables.

**Avis Codex.** Je recommande A pour la répétition. B se justifie si ce mouvement doit être transmis fidèlement. Le jeu direct reste disponible. Je vérifierai le passage sur un second poste hors réseau.

**Pour cette restitution, quelle voie retiens-tu ?** Réponse possible — `ARB-XXX B si les droits le permettent, sinon A`.

## Rythme et réponses

Viser 30 à 60 mots pour une clarification, 80 à 150 pour un arbitrage courant, jusqu’à 250 pour un cas complexe. Adapter ces repères à l’enjeu. Regrouper les questions liées sans confondre les décisions. Présenter d’abord les points qui conditionnent la suite, généralement trois à cinq au maximum par échange. Laisser le registre complet accessible.

Accepter plusieurs réponses dans le même message et les formulations libres. Une réponse comme `ARB-012 C, avec A par défaut` conserve sa réserve. `À approfondir` demande une analyse supplémentaire. `Différé` laisse la question ouverte. En cas d’ambiguïté, demander seulement la précision manquante. Ne pas solliciter de nouvelle confirmation pour un choix explicite dans son périmètre.

Suspendre uniquement ce qui dépend d’une décision manquante. Poursuivre les contrôles et les travaux indépendants autorisés. Le silence, un avis de Codex et une CI réussie ne valent pas accord. La validation d’un document ou d’une expérience n’autorise pas à elle seule une fusion, une publication ou le démarrage de la session suivante.

## Retrouver une décision dans une autre conversation

Avant d’attribuer un numéro, consulter les entrées ouvertes et closes de `DECISIONS.md`, les travaux en cours et les registres provisoires disponibles. Incrémenter le plus grand numéro connu de la catégorie, sur au moins trois chiffres. Ne jamais réinitialiser une série au changement de session. Conserver la référence et le sens des lettres lors des relances. Si les options changent substantiellement, créer une nouvelle référence reliée à la précédente.

Dans `DECISIONS.md`, garder une section courte pour les consultations ouvertes. Pour chaque entrée, conserver la référence, la date, la question, les options avec leur lettre, les exigences et points de doctrine, le statut, le travail suspendu et le lien vers la preuve. À la clôture, conserver le même identifiant et enregistrer la réponse du créateur du logiciel, ses réserves, sa portée et le contrôle attendu selon le § 2.4 du cahier. Ne jamais attribuer au créateur du logiciel une justification qu’il n’a pas exprimée.

Quand le dépôt doit rester intact, tenir ce suivi dans le rapport provisoire et le remettre avec les consignes de reprise. Réconcilier les références avant l’intégration. Si deux études ont utilisé le même numéro, qualifier les références par leur document d’origine et conserver une correspondance explicite. Ne jamais appliquer une réponse à une question incertaine.

## Fin d’intervention

Ouvrir par le résultat utile et les décisions encore attendues. Indiquer ce que le développeur peut essayer, comment le reproduire, ce qui a réellement été testé et les limites restantes. Distinguer la réussite technique de la validation artistique. Donner les liens vers les fichiers, preuves et demandes de fusion utiles. Terminer par la prochaine étape permise et, au besoin, une consigne de reprise autonome.
