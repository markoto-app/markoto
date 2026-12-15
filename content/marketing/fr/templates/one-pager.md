---
title: Modèle de one-pager en Markdown, export PDF
description: Un one-pager (fiche synthétique) en Markdown pour un produit ou un projet. Argumentaire, problème, solution, chiffres clés et prochaines étapes sur une page.
keywords:
  - modèle one pager
  - one pager template
  - fiche synthétique modèle
  - one pager produit
  - one pager projet pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de one-pager"
updated: '2026-12-14'
reviewed: true
---

# Modèle de one-pager en Markdown

Un one-pager, ou fiche synthétique, est lu en deux minutes par quelqu'un qui ne vous connaît pas : un investisseur, un partenaire, un responsable qui le fait suivre. Il doit tenir sur une page. Ce modèle réunit les cinq parties qui font un bon one-pager, assez brèves pour que vous coupiez du texte au lieu de réduire le corps des caractères.

Voici un one-pager pour un produit fictif. L'aperçu montre l'unique page sur laquelle il s'imprime.

::try-it{theme="one-pager" height="760"}
---
source: |
  # Tidal

  **Tidal signale aux petits ports qu'une place se libère : les bateaux de passage cessent de tourner en rond, et les capitaineries de répondre au téléphone.**

  ## Le problème

  En été, les maîtres de port du littoral reçoivent 40 à 60 appels par jour pour savoir si une place est libre. Les plaisanciers vont de port en port pour le découvrir.

  ## La solution

  - Une carte des places en temps réel, que chaque port met à jour d'un geste.
  - Les plaisanciers voient les places libres sur leur téléphone, sans compte.

  ## Comment ça marche

  1. Le maître de port indique qu'une place est libre ou occupée.
  2. La carte se met à jour pour tous les plaisanciers à proximité.
  3. Le plaisancier réserve pour la nuit, ou arrive tout simplement.

  ## Chiffres clés

  | Indicateur | Avant | Après |
  |---|---:|---:|
  | Appels par jour | 52 | 11 |
  | Places vides à 18 h | 9 | 3 |

  > [!IMPORTANT]
  > Le pilote a été mené dans trois ports pendant un été et n'a rien coûté aux ports.

  ## Prochaines étapes

  1. Rejoignez le pilote de l'été 2027.
  2. Présentez-nous à votre association de ports.

  **Tarif :** gratuit pour les ports. **Équipe :** trois personnes. **Contact :** hello@example.org
---
::

::page-shots{caption="Le modèle de one-pager : l'argumentaire, le problème, la solution, les chiffres clés et les prochaines étapes sur une seule page."}
---
pages:
  - src: /template-thumbs/one-pager.webp
    alt: Une synthèse d'une page avec un bloc de titre, une phrase d'accroche en gras et de courtes rubriques sur le problème, la solution, les chiffres clés et les prochaines étapes.
---
::

::cta{title="Commencez votre one-pager avec ce modèle." label="Utiliser ce modèle" template="one-pager" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle One-pager sélectionné : le texte et le thème Fiche synthétique, réunis.
::

## Ce qu'il contient

- **Bloc de titre et accroche.** Le titre et un sous-titre dans le bloc du haut, puis une phrase en gras : ce que c'est, pour qui, et ce que cela change pour eux.
- **Le problème.** Deux ou trois phrases sur la difficulté que votre lecteur connaît, avec un chiffre si vous en avez un dont la source est citée.
- **La solution.** Ce qu'elle apporte au lecteur, et jusqu'à trois puces sur les caractéristiques qui comptent le plus.
- **Comment ça marche.** Trois étapes numérotées, vues par l'utilisateur.
- **Chiffres clés.** Un petit tableau avec les trois ou quatre chiffres qui prouvent que cela fonctionne, et un encart pour le point que le lecteur ne doit pas manquer.
- **Prochaines étapes.** Ce que vous demandez au lecteur de faire, puis le prix, l'équipe et le contact sur une ligne.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Tenir sur une page

L'aperçu affiche le saut de page pendant que vous tapez : vous voyez tout de suite quand une ligne déborde sur une deuxième page. Coupez une phrase plutôt que de réduire la police. Le nombre de pages figure dans la barre d'état de l'éditeur.

## L'envoyer

Téléchargez le PDF pour le joindre à un e-mail, ou partagez le document par un lien en lecture seule. La page web publiée est une autre possibilité : elle s'ouvre dans n'importe quel navigateur, à sa propre adresse, et fonctionne sur un téléphone. Chaque lecteur voit la page telle qu'elle était au moment de sa publication.

## Questions

::faq{json-ld}
---
items:
  - q: Comment le faire tenir sur une page ?
    a: L'aperçu montre où la page se termine pendant que vous écrivez, et la barre d'état de l'éditeur indique le nombre de pages. Si une ligne déborde, coupez du texte plutôt que de réduire le corps des caractères.
  - q: Puis-je ajouter un logo ?
    a: Oui, avec un compte, car un logo est un fichier téléversé. Le thème prévoit un emplacement pour un logo dans le bloc de titre et dans l'en-tête.
  - q: Puis-je faire une version par public ?
    a: Oui. Avec un compte, dupliquez le document, puis modifiez l'accroche et les chiffres clés. Chaque copie est un document distinct, avec son propre lien.
  - q: Peut-on commenter un brouillon ?
    a: Oui. Toute personne autorisée à modifier peut commenter un passage, et vous résolvez les fils au fur et à mesure.
---
::

::cta{title="Tout ce qu'il faut savoir, sur une seule page." label="Utiliser ce modèle" template="one-pager"}
Gratuit sur markoto.app, sans inscription.
::
