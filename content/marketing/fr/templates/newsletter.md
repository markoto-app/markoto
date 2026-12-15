---
title: Modèle de lettre d'information en Markdown (PDF)
description: Modèle de lettre d'information à imprimer, en Markdown. Bandeau de titre, deux colonnes, article principal, exergue, agenda et brèves. PDF pour associations.
keywords:
  - modèle lettre d'information
  - modèle newsletter pdf
  - modèle journal d'association
  - modèle bulletin d'information
  - newsletter markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de lettre d'information"
updated: '2026-12-14'
reviewed: true
---

# Modèle de lettre d'information en Markdown

La lettre d'information d'une association, d'une école ou d'un quartier est souvent imprimée ou envoyée en PDF. Ce modèle compose un numéro comme un petit journal : un bandeau de titre portant le nom de la publication, une ligne de numéro, un article principal avec un exergue, un tableau de dates et une liste de brèves, sur deux colonnes.

Voici un numéro rédigé avec le thème **Newsletter**. Modifiez le texte, et les colonnes se recomposent.

::try-it{theme="newsletter" height="760"}
---
source: |
  # La Gazette du Tilleul

  **Numéro 4 · Novembre 2026 · Publiée par l'Association du village du Tilleul**

  ---

  # La boulangerie ouvre en mars

  Après deux ans sans boulanger, le Tilleul aura de nouveau du pain. La coopérative a atteint la semaine dernière son objectif de 400 parts sociales, et le bail de l'ancienne laiterie a été signé lundi.

  > « Nous ferons du pain six jours sur sept. »

  Il est encore possible d'adhérer jusqu'à la fin de l'année. Une part coûte 450 francs.

  # À vos agendas

  | Date | Heure | Événement | Lieu |
  |---|---|---|---|
  | Sam. 14 nov. | 10 h 00 | Pressage des pommes | Place du village |
  | Mer. 18 nov. | 19 h 30 | Réunion de l'association | Salle communale |

  > [!NOTE]
  > La salle communale est fermée pour travaux jusqu'au 16 novembre ; la réunion se tiendra à l'école.

  # En bref

  - **Déchets :** la collecte passe au mardi à partir de décembre.
  - **Chorale :** les nouveaux membres sont les bienvenus le jeudi soir.

  ---

  *La Gazette du Tilleul paraît quatre fois par an. Contributions à gazette@example.org.*
---
::

::page-shots{caption="La première page du modèle de lettre d'information : bandeau de titre, ligne de numéro et article principal sur deux colonnes."}
---
pages:
  - src: /template-thumbs/newsletter.webp
    alt: Première page du modèle de lettre d'information, avec un bandeau de titre, une ligne de numéro et un article principal composé sur deux colonnes.
---
::

::cta{title="Préparez votre prochain numéro avec ce modèle." label="Utiliser ce modèle" template="newsletter" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Lettre d'information sélectionné : le texte et le thème Newsletter, réunis.
::

## Ce qu'il contient

- **Bandeau de titre et ligne de numéro.** Le titre du document devient le nom de la publication ; la ligne en gras placée dessous porte le numéro, le mois et l'éditeur, et le filet qui la suit ferme le bandeau.
- **Article principal.** 250 à 400 mots, avec un exergue qui reprend en grands caractères une courte phrase de l'article.
- **Deuxième article.** Un texte plus court, qui se termine en indiquant aux lecteurs comment participer.
- **À vos agendas.** Un tableau des événements par ordre de date, et un encart pour une information pratique.
- **En bref.** De courtes nouvelles qui commencent par un intitulé en gras.
- **Mentions de fin.** Qui rédige la lettre, à quelle fréquence elle paraît et où envoyer les contributions.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur, jamais dans le PDF.

## Ce que Markdown vous apporte ici

- **Des photos.** Placez une image juste sous un titre avec `![Légende.](image){width=100%}`. Le téléversement d'images nécessite un compte.
- **Deux colonnes**, réglées par le thème, le titre de chaque article s'étendant sur les deux.
- **Une rédaction à plusieurs.** Le trésorier ajoute les dates, la rédactrice l'article principal, le tout dans le même document et en même temps.

## L'envoyer

Téléchargez le PDF, puis imprimez-le ou envoyez-le par e-mail. Ou publiez le numéro comme page web : un instantané à sa propre adresse, que chacun peut lire dans un navigateur, y compris sur un téléphone. markoto n'envoie pas d'e-mails ; il produit le numéro, et c'est vous qui le diffusez.

## Questions

::faq{json-ld}
---
items:
  - q: markoto envoie-t-il la lettre d'information par e-mail ?
    a: Non. markoto produit le numéro sous forme de PDF ou de page web. Vous envoyez vous-même le PDF ou l'adresse de la page.
  - q: Peut-on rédiger un numéro à plusieurs ?
    a: Oui. Toutes les personnes qui ont le lien modifient le même document en direct et voient les curseurs des autres. Les commentaires et l'historique des modifications sont inclus.
  - q: Puis-je ajouter des photos ?
    a: Oui, avec un compte. Faites glisser une image dans le document, ou utilisez la syntaxe d'image Markdown avec une largeur. Sans compte, vous ne pouvez pas téléverser d'images.
  - q: Puis-je reprendre la même mise en page pour le numéro suivant ?
    a: Oui. Avec un compte, dupliquez le dernier numéro et remplacez le texte, ou conservez la mise en page du modèle comme thème enregistré.
---
::

::cta{title="Une lettre d'association qui s'imprime comme un journal." label="Utiliser ce modèle" template="newsletter"}
Gratuit sur markoto.app, sans inscription.
::
