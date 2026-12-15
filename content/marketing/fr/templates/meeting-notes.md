---
title: Modèle de compte rendu de réunion en Markdown
description: Modèle de compte rendu de réunion en Markdown, avec ordre du jour, décisions, actions et responsables, points en suspens. À rédiger à plusieurs, export PDF.
keywords:
  - modèle compte rendu de réunion
  - compte rendu de réunion markdown
  - modèle de notes de réunion
  - modèle relevé de décisions
  - markdown meeting notes template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de compte rendu de réunion"
updated: '2026-12-15'
reviewed: true
---

# Modèle de compte rendu de réunion en Markdown

Un bon compte rendu de réunion répond, une semaine plus tard, à trois questions : qu'a-t-on décidé, qui fait quoi et pour quand, et que reste-t-il en suspens ? Ce modèle prévoit une rubrique pour chacune, en plus de l'ordre du jour et d'une brève trace de la discussion.

Le voici rempli pour une réunion hebdomadaire fictive. Modifiez-le pour voir les pages changer.

::try-it{theme="modern" height="640"}
---
source: |
  # Point produit hebdomadaire

  **Date :** 04/11/2026\
  **Participants :** Priya, Jonas, Mei, Tomás\
  **Objet :** Décider si la fonction d'export sort ce mois-ci

  ## Ordre du jour

  - Fonction d'export : état d'avancement et décision (15 min)
  - Tickets de support de la semaine dernière (10 min)

  ## Discussion

  ### Fonction d'export

  L'export PDF passe tous les tests, sauf pour les longs tableaux, qui se coupent mal au format Letter. Jonas a un correctif en relecture. Mei a demandé s'il fallait une mention « bêta » ; personne ne l'a jugée nécessaire.

  ### Tickets de support

  31 tickets, contre 44 la semaine précédente. La plupart concernaient des e-mails de réinitialisation de mot de passe arrivés dans les indésirables.

  ## Décisions

  - La fonction d'export sort le 18 novembre, sans mention « bêta ».
  - Les e-mails de réinitialisation passent cette semaine sur le nouveau domaine d'envoi.

  ## Actions

  - [ ] Jonas : fusionner le correctif des longs tableaux (7 nov.)
  - [ ] Mei : rédiger la note de version (14 nov.)
  - [ ] Tomás : changer de domaine d'envoi (8 nov.)

  ## Points en suspens

  - Annonce-t-on l'export par e-mail, ou seulement dans le journal des modifications ? (Priya)
---
::

::cta{title="Lancez votre prochaine réunion avec ce modèle." label="Utiliser ce modèle" template="meeting-notes" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Notes de réunion sélectionné. Il démarre avec les mêmes titres et, dans chaque rubrique, une note qui indique ce qu'il faut y mettre.
::

## Ce qu'il contient

- **Date, participants et objet.** Trois lignes en tête. L'objet tient en une phrase, par exemple « Décider si X sort d'ici Y ».
- **Ordre du jour.** Les sujets dans l'ordre, avec une durée pour chacun si la réunion est serrée.
- **Discussion.** Un sous-titre par point de l'ordre du jour : ce qui a été soulevé et les réserves exprimées, pas une transcription.
- **Décisions.** Une puce par décision. Un sujet reporté est noté comme reporté.
- **Actions.** Une liste de tâches de la forme `- [ ] Responsable : action (échéance)`. Chaque action a un responsable.
- **Points en suspens.** Ce qui doit trouver une réponse avant la prochaine réunion, et qui s'en charge.

Le modèle lui-même est le plan vide. Les notes grises sous chaque titre indiquent ce qu'il faut y mettre et n'apparaissent jamais dans l'aperçu ni dans le PDF.

::flow-strip{id="start-from-a-template" frames="16" caption="Un nouveau document créé à partir du modèle : les titres sont en place, et les notes grises de l'éditeur indiquent quoi écrire dans chaque rubrique."}
::

## À qui il s'adresse

Aux équipes qui prennent leurs notes dans un document partagé pendant la réunion. Toutes les personnes qui ont le lien peuvent taper en même temps et voient les curseurs des autres. Ensuite, partagez le lien en lecture seule ou envoyez le PDF aux absents.

## Comment s'en servir

- **Écrire à plusieurs.** Ouvrez le document sur l'écran partagé et laissez chacun ajouter ses propres actions.
- **Cocher les tâches.** Remplacez `[ ]` par `[x]` quand une action est terminée ; l'aperçu l'affiche cochée.
- **Tenir une série.** Avec un compte, dupliquez le compte rendu de la semaine précédente (**Fichier › Dupliquer…**) pour conserver les participants et les points récurrents de l'ordre du jour.
- **Voir qui a modifié quoi.** Le journal d'activité liste chaque modification, et n'importe quel état antérieur peut être restauré. Avec le forfait gratuit de markoto.app, l'historique remonte jusqu'à 30 jours en arrière ; une instance auto-hébergée n'a pas de limite.
- **Demander un résumé à l'IA.** Avec un compte, l'assistant d'écriture peut transformer la discussion en un court résumé pour les absents.

## Questions

::faq{json-ld}
---
items:
  - q: Plusieurs personnes peuvent-elles rédiger le compte rendu en même temps ?
    a: Oui. Toutes les personnes qui ont le lien modifient le même document en direct, chacune avec son curseur. Avec un compte, vous pouvez aussi inviter des personnes dans un espace de travail.
  - q: Comment envoyer le compte rendu aux absents ?
    a: Partagez le lien en lecture seule, ou téléchargez le PDF avec Fichier › Exporter › PDF et envoyez-le.
  - q: Les actions se synchronisent-elles avec un outil de suivi des tâches ?
    a: Non. Il s'agit d'une liste de tâches Markdown à l'intérieur du document. Il n'y a pas d'intégration avec Jira, Asana ou des outils similaires.
  - q: Existe-t-il un modèle pour les réunions récurrentes ?
    a: Utilisez le même modèle à chaque fois ou, avec un compte, dupliquez le document de la réunion précédente pour reprendre les participants et les points récurrents de l'ordre du jour.
---
::

::cta{title="Un compte rendu que tout le monde écrit en même temps." label="Utiliser ce modèle" template="meeting-notes"}
Gratuit sur markoto.app, sans inscription.
::
