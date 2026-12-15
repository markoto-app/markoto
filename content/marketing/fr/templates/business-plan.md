---
title: Modèle de business plan en Markdown, export PDF
description: Modèle de business plan en Markdown avec synthèse, marché, modèle économique, feuille de route, prévisions financières et risques. À plusieurs, export PDF.
keywords:
  - modèle business plan
  - modèle de business plan gratuit
  - business plan markdown
  - modèle business plan pdf
  - exemple de business plan
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de business plan"
updated: '2026-12-14'
reviewed: true
---

# Modèle de business plan en Markdown

Un business plan est lu par des personnes qui décident de vous accorder ou non de l'argent, du temps ou un prêt. Elles y cherchent les mêmes choses, dans le même ordre : ce que vous vendez, à qui, pourquoi maintenant, comment vous gagnez de l'argent, et ce qui pourrait mal tourner. Ce modèle prévoit une rubrique pour chacun de ces points, avec une courte consigne sous chaque titre.

Voici le début du plan d'une entreprise fictive, dans le thème **Rapport d'entreprise**. La première page est la couverture ; faites défiler l'aperçu pour lire le texte.

::try-it{theme="business-report" height="760"}
---
source: |
  # Coopérative boulangère du Tilleul

  [[toc]]

  ## Synthèse

  Le Tilleul est une boulangerie coopérative pour les quatre villages des environs, qui ont perdu leur dernière boulangerie en 2025. Nous ferons du pain et des viennoiseries six jours sur sept et livrerons deux épiceries de village et 300 abonnés. Nous avons besoin de 180 000 EUR : 60 % provenant de 400 parts sociales, 40 % d'un prêt bancaire.

  ## Le problème

  La boulangerie la plus proche est à 14 km. Une enquête auprès de 520 foyers montre que 61 % d'entre eux achèteraient leur pain sur place au moins trois fois par semaine.

  ## Modèle économique

  | Source de revenus | Année 1 | Année 2 | Année 3 |
  |---|--:|--:|--:|
  | Abonnements pain | 96 000 | 118 000 | 131 000 |
  | Épiceries de village | 54 000 | 61 000 | 66 000 |
  | Café du samedi | 18 000 | 24 000 | 27 000 |
  | **Total (EUR)** | **168 000** | **203 000** | **224 000** |

  ## Risques et parades

  > [!WARNING]
  > L'énergie est le premier poste de coût après les salaires. Une hausse de 30 % du prix de l'énergie ferait passer la marge de l'année 2 de 6 % à 2 %.

  - **Trop peu d'abonnés.** Nous ne lançons la production qu'une fois 250 foyers inscrits.
  - **Dépendance à une personne clé.** Deux boulangers partagent chaque recette et chaque planning.
---
::

::cta{title="Rédigez votre plan à partir de ce modèle." label="Utiliser ce modèle" template="business-plan" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Business plan sélectionné. Il est livré avec le thème Rapport d'entreprise et démarre avec les mêmes titres, accompagnés d'une courte consigne dans chaque rubrique.
::

## Ce qu'il contient

- **Une table des matières** avec numéros de page, générée à partir des titres.
- **La synthèse.** Deux ou trois phrases : l'activité, à qui elle s'adresse, le problème qu'elle résout et sa valeur en une ligne.
- **Le problème et notre solution.** Le besoin, chiffré, et la manière dont vous y répondez.
- **Marché et concurrence.** La taille du marché si elle compte, et les trois principaux concurrents dans un tableau.
- **Modèle économique et mise sur le marché.** Les prix, les canaux, la rentabilité unitaire et les trois premiers moyens de trouver des clients.
- **Feuille de route, équipe, prévisions financières.** Les jalons à 6, 12 et 18 mois, une ligne par personne, une projection sur trois ans.
- **Risques et parades.** Les trois à cinq principaux risques, et ce que vous ferez face à chacun.

Les consignes sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## À qui il s'adresse

Aux fondateurs qui rédigent un plan pour une banque, un investisseur, une subvention ou une assemblée de coopérative, et aux équipes qui préparent un plan interne pour une nouvelle gamme de produits. Les cofondateurs peuvent travailler en même temps dans le même document, commenter les chiffres des uns et des autres, et restaurer une version antérieure quand un brouillon part dans la mauvaise direction.

## Pour qu'il se lise bien

- **La page de couverture.** Le thème Rapport d'entreprise commence par une couverture : titre, sous-titre, date et auteurs. Le modèle y place un sous-titre et un nom d'entreprise provisoires ; modifiez-les sous **Page de couverture**, dans le thème du document.
- **Des tableaux pour les chiffres.** Alignez les colonnes de chiffres à droite avec `--:` dans la deuxième ligne du tableau, comme dans l'exemple.
- **Des graphiques.** Un bloc Mermaid `xychart-beta` dessine un graphique en barres ou en courbes à partir des nombres que vous saisissez dans la source.
- **Un risque mis en avant.** Un encart (`> [!WARNING]`) ressort sur la page sans mise en forme supplémentaire.

markoto n'a pas de tableur : saisissez les prévisions financières sous forme de tableaux, ou importez un fichier Excel, qui est converti en tableaux Markdown.

## Questions

::faq{json-ld}
---
items:
  - q: Puis-je télécharger le business plan en PDF ?
    a: Oui. Fichier › Exporter › PDF vous donne les mêmes pages que l'aperçu, avec la couverture, la table des matières et les numéros de page.
  - q: Puis-je garder mon plan privé ?
    a: Oui, avec un compte gratuit. Les documents que vous créez en étant connecté vous appartiennent et ne s'ouvrent que pour les personnes avec qui vous les partagez. Sans compte, un document est anonyme, et toute personne disposant de son lien peut le modifier.
  - q: L'IA peut-elle m'aider à rédiger le plan ?
    a: Avec un compte, l'assistant d'écriture peut rédiger un premier jet d'une rubrique ou la resserrer. Il suit la consigne placée sous chaque titre.
  - q: markoto calcule-t-il les prévisions financières ?
    a: Non. Les tableaux contiennent des nombres, mais ne les calculent pas. Faites vos calculs dans un tableur, puis collez ou importez le résultat.
---
::

::cta{title="Votre plan, dans un document que l'on a envie de lire." label="Utiliser ce modèle" template="business-plan"}
Gratuit sur markoto.app, sans inscription.
::
