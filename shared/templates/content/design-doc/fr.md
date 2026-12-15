<!-- Un document de conception ou une RFC : une seule proposition de changement, rédigée pour que les relecteurs puissent approuver ou contester section par section. Le bloc de titre affiche le titre, l'équipe et le type de document (sous-titre) ainsi que la date. Le tableau ci-dessous est l'en-tête du document : gardez le statut sur la première ligne (Brouillon, En relecture, Accepté, Rejeté, Remplacé) et mettez-le à jour au fil de la décision. -->

| | |
|---|---|
| **Statut** | Brouillon |
| **Auteurs** | Nom |
| **Relecteurs** | Nom (équipe) |
| **Créé le** | JJ/MM/AAAA |
| **Dernière mise à jour** | JJ/MM/AAAA |
| **Ticket de suivi** | - |
| **Date limite de décision** | JJ/MM/AAAA |

# Résumé

<!-- Un paragraphe pour qui ne lira rien d'autre : le problème en une phrase, ce que vous proposez et ce que cela coûte. {{description}} -->

# Motivation

<!-- La situation actuelle et pourquoi elle ne suffit pas : ce qui casse, à quelle fréquence, pour qui, preuves à l'appui (un incident, une mesure, une charge de support). Nommez les contraintes que toute solution doit respecter. Un H2 peut raconter l'incident ou l'exemple qui a rendu le sujet urgent. Une note de bas de page ([^1]) sort une source ou une remarque annexe de l'argumentation. -->

# Objectifs

<!-- Trois à cinq résultats, chacun vérifiable après le déploiement (un chiffre, un délai, une propriété). Évitez les objectifs qui sont en réalité des solutions. -->

- Premier objectif, avec une cible mesurable.
- Deuxième objectif.

## Hors périmètre

<!-- Ce que cette proposition ne fait délibérément pas, pour que les relecteurs n'en débattent pas. Indiquez où cela pourrait être traité plus tard. -->

- Premier point hors périmètre.

# Proposition

## Vue d'ensemble

<!-- La conception en deux ou trois paragraphes et, si cela aide, un petit schéma des composants et de la circulation des données ou des requêtes entre eux. Remplacez le schéma d'exemple ou supprimez-le. -->

```mermaid
flowchart LR
  A[Client] --> B[Service]
  B --> C[(Store)]
```

## Conception détaillée

<!-- Un H2 par partie de la conception (modèle de données, API, migration, gestion des pannes). Montrez les interfaces, les schémas ou les requêtes dans des blocs de code. Dites ce qui se passe quand chaque partie tombe en panne. -->

# Alternatives envisagées

<!-- Toutes les options sérieuses, y compris celle de ne rien faire, comparées selon les critères qui départagent. Laissez vide la cellule en haut à gauche pour que la première colonne se lise comme des intitulés de ligne ; mettez en gras l'option proposée dans sa cellule d'en-tête. Puis un court paragraphe par option écartée pour dire pourquoi. -->

| | A : option | **B : option (proposée)** | C : ne rien faire |
|---|---|---|---|
| Effort | | | |
| Risque | | | |
| Coût | | | |

# Décisions

<!-- Les décisions que ce document demande aux relecteurs d'accepter, un paragraphe chacune, introduit par un repère en gras (D1., D2. …) pour que les commentaires puissent y renvoyer. -->

**D1.** Première décision.

**D2.** Deuxième décision.

# Plan de déploiement

<!-- Les phases dans l'ordre, chacune avec son périmètre et le critère à remplir avant de lancer la suivante. Dites comment chaque phase peut être annulée. -->

| Phase | Périmètre | Critère de sortie |
|---|---|---|
| 1 | | |
| 2 | | |

# Risques

<!-- Ce qui pourrait mal tourner une fois le changement en production, avec quelle probabilité et quelle gravité, et ce qui réduit le risque. -->

| Risque | Probabilité | Impact | Mesure d'atténuation |
|---|---|---|---|
| | Faible | Élevé | |

# Questions ouvertes

<!-- Les questions auxquelles il faut répondre avant la décision, chacune avec un responsable. Cochez-les et écrivez la réponse sur la ligne une fois la question tranchée. -->

- [ ] Première question ? (Responsable : Nom)
- [ ] Deuxième question ? (Responsable : Nom)
