# Architecture

Ce document décrit la cible. Rien de ce qui suit n’est encore construit, sauf la chaîne de fabrication. Les choix viennent de [DECISIONS.md](DECISIONS.md). Ce qui est marqué *(proposé)* est une piste de rédaction, à confirmer en construisant.

## Trois fichiers

| Fichier | Rôle | Reçoit | Produit |
|---|---|---|---|
| `studio.html` | Préparer : fiches, fonctions déclarées, scripts, matières | un instrument `.glurdy` | un instrument `.glurdy` |
| `live.html` | Jouer et projeter | un instrument `.glurdy` | une session `.zip`, et un instrument `.glurdy` si l’artiste enregistre ses changements |
| `archives.html` | Relire et monter le poème | une session `.zip` | |

```text
studio.html ◀──instrument.glurdy──▶ live.html ──session.zip──▶ archives.html
```

Chaque HTML est autonome : Hydra et les bibliothèques de Glurdy sont dedans, et il s’ouvre par double-clic, hors ligne. Les trois ne communiquent que par les fichiers d’échange. Pendant un set, seul `live.html` sert.

Les poids des modèles ne sont pas dans les HTML. Une dépendance que l’artiste charge lui-même, par exemple avec `loadScript(url)`, n’est disponible hors ligne que s’il l’a préparée.

La fabrication assemble chaque dossier de `src/` en un HTML du même nom dans `dist/`. Seul `src/temoin/` existe.

## Dans live.html

```text
            fiches ─────────┐
                            ▼
vers ──▶ demande ──▶ moteur d’interprétation ──▶ vérification ──▶ propositions
                                                                       │
                                              l’artiste choisit, corrige, joue
                                                                       ▼
code direct ─────────────────────────────────────────────────▶ scène Hydra ──▶ projection
son ─────────────────────────────────────────────────────────▶      │
                                                                    ▼
                                                                 journal
```

Sans fichier `.glurdy`, Live s’ouvre sur un instrument standard intégré.

La scène ne dépend jamais du moteur d’interprétation. Elle démarre, réagit au son et accepte le code direct sans lui. Une interprétation lente ou en échec laisse l’image, le curseur et la saisie intacts.

La fenêtre de projection ne reçoit que l’image et les textes que l’artiste a choisi de montrer. Propositions en attente, fiches, brouillons et réglages restent sur l’écran privé.

## Les moteurs d’interprétation

L’artiste en choisit un, ou aucun.

| Moteur | Où tourne le modèle | Réseau | Ce qui sort du poste |
|---|---|---|---|
| Aucun | | aucun | rien |
| Navigateur | dans `live.html` | premier téléchargement depuis Hugging Face, puis cache | la requête de téléchargement, aucun texte |
| Machine | Ollama ou LM Studio | local | rien, si le service est bien sur la même machine |
| Distant | service du fournisseur | à chaque demande | le contenu de la demande |

Tous remplissent le même contrat *(proposé)* : recevoir une demande, rendre zéro, une ou plusieurs propositions en texte, pouvoir être interrompus. Le reste de Glurdy ignore quel moteur a répondu, sauf le journal, qui le note.

**Clé API.** Elle reste en mémoire et disparaît à la fermeture. Elle n’entre ni dans l’instrument, ni dans la session, ni dans le journal, ni dans le stockage du navigateur. Le code de l’artiste ne doit pas pouvoir la lire : voir [l’isolation](#le-code-de-lartiste).

**Moteur distant.** Glurdy annonce le destinataire et le contenu exact de l’envoi. Un vers ou une note qui n’est pas l’objet de la demande n’y figure que si l’artiste l’a autorisé comme contexte.

**Cache.** Un essai avec Chromium 143 ouvrant des fichiers locaux donne trois contraintes ([détail](essais/RESULTATS.md#stockage-et-calcul-depuis-un-fichier-local)) :

- le cache survit à la fermeture et reste lisible par tous les HTML ouverts depuis le disque. Il convient à des poids publics, à rien de privé ;
- le calcul sur plusieurs fils n’est pas disponible depuis un fichier local, ce qui ralentit une exécution sur processeur ;
- le premier téléchargement doit avoir lieu avant le concert. Live doit dire clairement si les poids sont présents.

## Du vers à la proposition

**La fiche** est une association écrite par l’artiste entre une expression et un geste. Elle peut porter une note. Une note n’est transmise au modèle que si l’artiste l’a autorisée.

**La fonction déclarée** donne au modèle un accès borné à du code de l’artiste, par exemple une scène Three.js. Le corps de la fonction reste chez l’artiste. Le modèle n’en connaît que la déclaration :

```json
{
  "nom": "houle",
  "description": "Soulève la surface de l’eau",
  "parametres": [
    { "nom": "hauteur", "min": 0, "max": 2 }
  ]
}
```

L’écriture exacte est *(proposée)*. Le nom, les paramètres bornés et la description sont décidés.

**La demande** réunit le vers, les fiches utiles, les contextes autorisés et la liste fermée : fonctions visuelles d’Hydra, fonction de durée et fonctions déclarées.

**La proposition** est un texte fait uniquement d’appels à cette liste, par exemple :

```js
osc(12, 0.1).rotate(0.4).out(o0)
```

Elle s’affiche près du vers et garde son lien avec lui. Quand l’artiste modifie le vers, la proposition reste rattachée au texte d’origine *(proposé)*.

**La durée** s’appuie sur un mécanisme d’Hydra : une fonction peut remplacer un nombre. Par exemple, `rotate(vers(0, 0.4, 8))` va de 0 à 0,4 en 8 secondes. Les sources d’Hydra ne changent pas.

**Le son** peut piloter une valeur, dans le code de l’artiste comme dans une proposition. L’artiste peut prendre cette valeur à la main, puis la rendre au son. Glurdy doit donc savoir quelles valeurs le son pilote. Le journal note chaque prise et chaque retour.

**La correction** se fait dans le texte de la proposition. Dès que l’artiste le modifie, c’est son code : la liste fermée ne s’y applique plus. **Jouer** envoie ce texte à la scène.

## La vérification du code généré

Une grammaire peut guider le modèle pendant qu’il écrit. Elle ne suffit pas : tous les moteurs ne l’acceptent pas sous la même forme, et une sortie bien formée peut rester hors limites. **La vérification après coup est donc la seule garantie, la même pour tous les moteurs.**

Elle s’applique avant toute exécution, sur le texte, sans l’évaluer *(étapes proposées)* :

1. analyser la syntaxe et n’accepter que des appels enchaînés et leurs arguments ;
2. refuser tout nom absent de la liste fermée ;
3. contrôler le nombre, le type et les bornes des arguments ;
4. refuser la proposition entière au premier écart, sans réparation silencieuse ;
5. n’appeler la scène qu’après l’action Jouer.

Une proposition refusée n’est pas présentée comme jouable. Si l’exécution échoue malgré tout, la dernière image valide reste en place.

Cette vérification garantit que le code est permis. Elle ne garantit ni que l’image soit visible, ni qu’elle réponde au vers.

## Le code de l’artiste

Il reste libre : JavaScript, `setFunction()`, shaders, bibliothèques. Il ne passe pas par la liste fermée.

Cette liberté impose une séparation. Du code ouvert dans la même page que l’interface pourrait lire la clé API, les notes privées et le journal. La scène doit donc s’exécuter dans un contexte isolé, sans accès implicite aux données privées. Un essai avec une `iframe` en bac à sable a bien bloqué une lecture directe, sans qualifier l’isolation complète ([détail](essais/moteur/README.md)). Le mécanisme final n’est pas choisi.

## Les formats

Les deux fichiers portent un nom de format et un numéro de version entier, lus avant tout le reste :

```json
{ "format": "glurdy-instrument", "version": 1 }
```

```json
{ "format": "glurdy-session", "version": 1 }
```

Les noms de champs sont *(proposés)*. La version 1 sera fixée avec le premier `live.html`. Règles communes *(proposées)* : une version plus récente que le lecteur est refusée avec un message clair ; une version antérieure est convertie en mémoire, sans modifier le fichier ; l’ouverture d’un fichier n’exécute rien.

| | Instrument `.glurdy` | Session `.zip` |
|---|---|---|
| Contenu *(proposé)* | fiches, fonctions déclarées et leur code, scripts, matières, moteur souhaité | instrument de départ, journal, poème |
| Jamais dedans | clé API, poids de modèle | clé API, poids de modèle |
| Nature | transmissible | privé par défaut, contient tous les textes |

**Le journal** est une suite ordonnée d’événements horodatés : vers, demande, moteur et modèle utilisés, proposition brute, résultat de la vérification, correction, code joué, erreur, modification d’une fiche. Il distingue toujours ce que le modèle a proposé de ce que l’artiste a joué. Archives relit ces décisions sans interroger de modèle.

## La dépendance à Hydra

Glurdy embarque `hydra-synth` 1.4.0, sans modifier ses sources. Une enveloppe autour de ses sorties observe le temps et les tampons. C’est la voie retenue après comparaison de [trois moteurs](essais/moteur/README.md).

- **Ce que Glurdy y gagne** : le langage, les scripts et les habitudes des artistes d’Hydra.
- **Ce que cela impose** : la licence [AGPL](LICENSE), et une vérification des points d’accroche à chaque changement de version.
- **Ce qui n’est pas établi** : la couverture complète du langage, la reprise exacte d’une scène avec rétroaction, le comportement sur d’autres navigateurs.

Hydra échoue parfois en silence, et Glurdy doit le détecter lui-même :

- `loadScript()` ne signale pas l’échec d’un chargement ;
- un geste qui ne compile pas laisse l’ancienne image en place, avec un simple message dans la console. Sans contrôle, Live annoncerait et consignerait comme joué un geste qui ne l’a pas été.
