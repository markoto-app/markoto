---
title: Modèle de document de conception (RFC) Markdown
description: Un modèle de document de conception en Markdown. En-tête de statut, objectifs, proposition avec diagramme, alternatives, décisions, déploiement. Relecture, PDF.
keywords:
  - modèle document de conception
  - design doc template
  - modèle rfc markdown
  - document de conception technique
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de document de conception"
updated: '2026-12-15'
reviewed: true
---

# Modèle de document de conception et de RFC en Markdown

Un document de conception (design doc) propose un changement, et un seul, et permet aux relecteurs d'approuver ou de contester chaque section. Ce modèle contient les rubriques qui rendent cela possible : un en-tête de statut, la motivation, les objectifs et les non-objectifs, la proposition, les alternatives envisagées, les décisions que vous demandez, un plan de déploiement, les risques et les questions ouvertes.

Voici un court document de conception pour un changement fictif. Le diagramme est un bloc Mermaid saisi dans la source.

::try-it{theme="design-doc" height="760"}
---
source: |
  # Envoi des e-mails par file d'attente

  | | |
  |---|---|
  | **Statut** | En relecture |
  | **Auteurs** | Priya |
  | **Relecteurs** | Jonas (plateforme) |
  | **Date limite de décision** | 02/12/2026 |

  # Résumé

  L'envoi des e-mails pendant la requête ralentit le passage en caisse et fait perdre des e-mails quand le prestataire ne répond pas à temps. Nous proposons de placer les e-mails dans une file d'attente et de les envoyer depuis un worker.

  # Objectifs

  - Une latence du passage en caisse inférieure à 300 ms au 95e centile.
  - Aucun e-mail perdu lors d'une panne du prestataire d'une heure au plus.

  ## Non-objectifs

  - Changer de prestataire d'e-mail.

  # Proposition

  ```mermaid
  flowchart LR
    A["Passage en caisse"] --> B[("File d'attente")]
    B --> C["Worker e-mail"]
    C --> D["Prestataire"]
  ```

  # Alternatives envisagées

  | | A : envoi dans la requête | **B : file d'attente (proposée)** | C : ne rien faire |
  |---|---|---|---|
  | Effort | Aucun | 2 semaines | Aucun |
  | Risque | E-mails perdus | Faible | E-mails perdus |

  # Décisions

  **D1.** Utiliser la file de tâches existante, et non un nouveau service.

  # Questions ouvertes

  - [ ] Réessaie-t-on pendant 24 heures ou 72 ? (Responsable : Jonas)
---
::

::page-shots{caption="La première page du modèle de document de conception : bloc de titre et en-tête de statut."}
---
pages:
  - src: /template-thumbs/design-doc.webp
    alt: Première page du modèle de document de conception, avec un bloc de titre, un tableau de statut et la rubrique de résumé.
---
::

::cta{title="Commencez votre document de conception avec ce modèle." label="Utiliser ce modèle" template="design-doc" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Document de conception / RFC sélectionné : le texte et le thème Document de conception / RFC, réunis. Chaque rubrique commence par une courte consigne.
::

## Ce qu'il contient

- **En-tête de statut.** Un tableau avec le statut (Brouillon, En relecture, Accepté, Rejeté, Remplacé), les auteurs, les relecteurs, les dates, le ticket de suivi et la date limite de décision.
- **Résumé et motivation.** Un paragraphe pour qui ne lira rien d'autre, puis l'état actuel, les éléments factuels et les contraintes.
- **Objectifs et non-objectifs.** Des résultats vérifiables après le déploiement, et ce que vous laissez délibérément de côté.
- **Proposition.** Une vue d'ensemble avec un diagramme, puis une section par partie de la conception : modèle de données, API, migration, gestion des pannes.
- **Alternatives envisagées.** Un tableau comparatif avec l'option proposée en gras, y compris « ne rien faire ».
- **Décisions.** Les décisions que vous demandez aux relecteurs d'accepter, étiquetées D1, D2, pour que les commentaires puissent y renvoyer.
- **Déploiement, risques et questions ouvertes.** Des phases avec leurs critères de sortie, un tableau des risques et une liste de tâches réunissant les questions et leurs responsables.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Le relire là où il est écrit

- **Des commentaires sur un passage.** Les relecteurs sélectionnent une phrase et commentent ; vous répondez ou résolvez au même endroit. Les fils restent attachés au texte quand il change.
- **L'édition en direct.** Plusieurs auteurs écrivent en même temps et voient les curseurs des autres.
- **L'historique.** Le journal d'activité montre qui a modifié quoi et quand, et n'importe quel état antérieur peut être restauré. Avec le forfait gratuit de markoto.app, l'historique remonte jusqu'à 30 jours en arrière ; une instance auto-hébergée n'a pas de limite.
- **Du code et des diagrammes.** Des blocs de code avec coloration syntaxique, et Mermaid pour les diagrammes de flux, de séquence et d'autres encore, dessinés sur la page.
- **Un PDF.** Exportez un PDF mis en pages pour la réunion de relecture ou pour les archives.

## Questions

::faq{json-ld}
---
items:
  - q: Les relecteurs peuvent-ils commenter une phrase précise ?
    a: Oui. Toute personne autorisée à modifier peut sélectionner un passage et le commenter, répondre et résoudre les fils. Les commentaires restent attachés au texte quand le document change.
  - q: Puis-je dessiner des diagrammes ?
    a: Oui, avec Mermaid dans un bloc de code. Les diagrammes de flux, de séquence et d'états, les diagrammes de Gantt et d'autres encore sont dessinés sur la page, dans l'aperçu comme dans le PDF.
  - q: Y a-t-il une synchronisation avec Git ou GitHub ?
    a: Non. Le document vit dans markoto. Vous pouvez le télécharger en fichier Markdown et commiter ce fichier.
  - q: Puis-je garder une trace des décisions ?
    a: La rubrique des décisions et l'en-tête de statut font partie du document, et le journal d'activité enregistre chaque modification. Passez le statut à Accepté une fois la décision prise, et conservez le document comme trace.
---
::

::cta{title="Proposez le changement dans un document que l'on peut relire." label="Utiliser ce modèle" template="design-doc"}
Gratuit sur markoto.app, sans inscription.
::
