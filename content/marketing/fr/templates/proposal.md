---
title: Modèle de proposition commerciale en Markdown
description: Un modèle de proposition commerciale en Markdown, avec couverture, synthèse, démarche par phases, calendrier, tableau de prix, conditions et signature. En PDF.
keywords:
  - modèle proposition commerciale
  - modèle de proposition commerciale pdf
  - proposition commerciale consultant
  - modèle d'offre commerciale
  - modèle de devis pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de proposition commerciale"
updated: '2026-12-14'
reviewed: true
---

# Modèle de proposition commerciale en Markdown

Une proposition commerciale doit répondre aux questions d'un service achats dans un ordre établi : à qui s'adresse-t-elle, quel est le problème, qu'allez-vous faire, quand, pour quel montant et à quelles conditions ? Ce modèle prévoit une rubrique pour chacune, une page de couverture, un tableau de prix présenté comme une facture et un bloc de signature à imprimer ou à signer.

Voici le début d'une proposition pour un client fictif, dans le thème **Proposition commerciale**.

::try-it{theme="proposal" height="760"}
---
source: |
  # Refonte du site web de Harbourline

  | | |
  |---|---|
  | **Destinataire** | Harbourline AG, Mara Keller |
  | **Émetteur** | Northlight Studio, Sam Weber |
  | **Date** | 19/11/2026 |
  | **Valable jusqu'au** | 31/12/2026 |

  # Synthèse

  Le site de Harbourline perd des visiteurs sur mobile, et sa mise à jour prend une semaine. Nous proposons de le reconstruire en **10 semaines** pour **38 400 CHF**, afin que votre équipe puisse publier ses modifications le jour même.

  # Notre démarche

  ## Phase 1 : contenus et structure (semaines 1 à 3)

  - Inventaire de toutes les pages et de leur trafic.
  - Nouvelle arborescence, validée avec vous.

  ## Phase 2 : réalisation (semaines 4 à 10)

  - Gabarits, migration et mise en ligne.

  # Budget

  | Poste | Jours | Tarif | Montant |
  |---|---:|---:|---:|
  | Contenus et structure | 12 | 1 200 | 14 400 |
  | Réalisation | 20 | 1 200 | 24 000 |
  | **Total (CHF)** | | | **38 400** |

  # Acceptation

  Par leur signature, les deux parties acceptent la présente proposition et ses conditions.

  | Harbourline AG | Northlight Studio |
  |---|---|
  | | |
  | Lieu, date | Lieu, date |
---
::

::page-shots{caption="La première page du modèle de proposition : la couverture, avec le titre, le client et votre entreprise."}
---
pages:
  - src: /template-thumbs/proposal.webp
    alt: Page de couverture du modèle de proposition commerciale, avec un titre, le nom du client et l'entreprise de l'auteur.
---
::

::cta{title="Commencez votre proposition avec ce modèle." label="Utiliser ce modèle" template="proposal" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Proposition commerciale sélectionné : le texte et le thème Proposition commerciale, réunis. Chaque rubrique commence par une courte consigne.
::

## Ce qu'il contient

- **Page de couverture et informations clés.** Le titre, la mention « Préparé pour ... » et votre entreprise sur la couverture, puis un tableau avec le client, l'auteur, la référence, la date et la durée de validité.
- **Synthèse.** Une demi-page pour le décideur : le problème, votre proposition, la durée et le prix.
- **Votre situation et vos objectifs.** Les difficultés du client, dans ses propres mots, puis trois à cinq résultats vérifiables à la fin de la mission.
- **Démarche, calendrier et budget.** Une rubrique par phase avec ses livrables, un tableau de dates et un tableau de prix avec des montants alignés à droite, un sous-total et un total souligné d'un filet. Les options ont leur propre tableau, pour que le prix principal reste comparable.
- **Conditions et acceptation.** Des clauses numérotées, et un bloc de signature avec une ligne pour chaque partie.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Du modèle à la proposition type de l'équipe

Écrivez une proposition une fois, puis réutilisez-la. Avec un compte, vous pouvez dupliquer une proposition aboutie pour commencer la suivante. Pour une équipe dont toutes les propositions doivent avoir la même allure, un espace de travail peut conserver une proposition comme modèle que ses membres copient, et verrouiller le design de l'espace de travail ; voir [propositions commerciales pour consultants et agences](/fr/proposal-software-for-consultants).

## Ce qu'il ne fait pas

markoto ne propose ni signature électronique ni paiement : le bloc de signature est prévu pour une signature sur le document imprimé ou sur une copie. Les prix se saisissent dans un tableau, qui ne calcule pas les totaux. Vérifiez les montants avant l'envoi.

## Questions

::faq{json-ld}
---
items:
  - q: Le tableau de prix calcule-t-il le total ?
    a: Non. Les tableaux sont du Markdown brut. Vous saisissez donc vous-même les montants et le total. Le thème les met en forme comme une facture, avec un total souligné d'un filet.
  - q: Le client peut-il signer dans markoto ?
    a: Non. markoto n'a pas de signature électronique. Exportez le PDF, puis signez-le sur papier ou avec l'outil de signature que vous utilisez déjà.
  - q: Puis-je ajouter mon logo ?
    a: Oui, avec un compte, car un logo est un fichier téléversé. La couverture et l'en-tête lui réservent un emplacement.
  - q: Puis-je envoyer au client un lien plutôt qu'un PDF ?
    a: Oui. Partagez le document en lecture seule, ou publiez-le comme page web. Un lien peut aussi être protégé par un mot de passe et, si votre forfait comprend les réglages du lien, recevoir une date d'expiration.
---
::

::cta{title="Une proposition à l'image de votre entreprise." label="Utiliser ce modèle" template="proposal"}
Gratuit sur markoto.app, sans inscription.
::
