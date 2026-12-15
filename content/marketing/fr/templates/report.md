---
title: Modèle de rapport en Markdown, avec export PDF
description: 'Modèle de rapport en Markdown : rapport trimestriel, annuel ou de projet. Couverture, table des matières, chiffres clés, graphiques, notes, PDF en pages.'
keywords:
  - modèle de rapport
  - modèle de rapport pdf
  - modèle rapport d'activité
  - rapport markdown
  - markdown report template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de rapport"
updated: '2026-12-14'
reviewed: true
---

# Modèle de rapport en Markdown, imprimé en pages

Un rapport se lit sur papier ou en PDF : la mise en page compte donc autant que le texte. Il lui faut une couverture, une table des matières avec numéros de page, des tableaux bien alignés, des graphiques et des notes en bas de page. Dans markoto, vous écrivez tout cela en Markdown, et l'aperçu affiche les pages au fur et à mesure.

Ces pages proviennent d'un rapport trimestriel de 12 pages, rédigé dans markoto pour un éditeur de logiciels fictif. Le texte est du Markdown ; le graphique est un diagramme Mermaid saisi dans la source ; le thème ajoute le titre courant et les numéros de page.

::page-shots{caption="Trois pages du rapport trimestriel d'exemple : la synthèse avec ses notes de bas de page, les tableaux de chiffres clés et de chiffre d'affaires, et un graphique en barres dessiné à partir de nombres saisis dans la source."}
---
pages:
  - src: /tour/light/share/sharePdf-0-720.webp
    small: /tour/light/share/sharePdf-0-400.webp
    alt: Page de rapport avec la synthèse, une liste de faits marquants et deux notes en bas de page.
  - src: /tour/light/share/sharePdf-1-720.webp
    small: /tour/light/share/sharePdf-1-400.webp
    alt: Page de rapport avec un tableau de chiffres clés, un encart et un tableau du chiffre d'affaires par segment.
  - src: /tour/light/share/sharePdf-2-720.webp
    small: /tour/light/share/sharePdf-2-400.webp
    alt: Page de rapport avec un graphique en barres et en courbes du chiffre d'affaires trimestriel et un tableau du chiffre d'affaires par région.
---
::

::cta{title="Commencez votre rapport avec ce modèle." label="Utiliser ce modèle" template="report" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Rapport sélectionné. Il est livré avec le thème Rapport d'entreprise, qui comporte une page de couverture. Le modèle reprend le plan du rapport ci-dessus, avec une courte consigne dans chaque rubrique.
::

## Ce qu'il contient

- **Page de couverture et table des matières.** Le thème compose la couverture à partir du titre du document, d'un sous-titre, de la date et des auteurs. `[[toc]]` liste les rubriques avec leurs numéros de page.
- **Synthèse.** Une demi-page pour les lecteurs qui s'arrêtent là : ce qui s'est passé, les trois chiffres qui comptent, la décision que vous attendez d'eux.
- **Faits marquants.** Quatre à six puces, chacune formée d'une affirmation en gras et du chiffre qui l'appuie.
- **Chiffres clés.** Un tableau avec la période en cours, la période précédente, la même période un an plus tôt et l'évolution.
- **Résultats.** Une sous-rubrique par domaine, chacune ouverte par son chiffre.
- **Risques et perspectives**, puis une **annexe** pour les définitions et les tableaux complets, après un saut de page.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Ce qu'utilise le rapport ci-dessus

- **Des tableaux aux chiffres alignés à droite**, dont un tableau large composé en plus petit.
- **Des graphiques** : Mermaid `xychart-beta` pour les barres et les courbes, ainsi que `pie` et `flowchart`, dessinés aux couleurs du thème.
- **Des notes de bas de page**, imprimées au bas de leur page.
- **Des encarts** (`> [!NOTE]`, `> [!WARNING]`) pour les remarques qui doivent ressortir.
- **Un thème personnalisé** : IBM Plex Sans pour le texte, Source Serif 4 pour les titres, un titre courant, « page / pages » en pied de page et quelques lignes de CSS personnalisé pour les figures.

Le modèle, lui, s'ouvre avec le thème intégré **Rapport d'entreprise**. Modifiez les polices, les couleurs, l'en-tête et le pied de page dans le thème du document, puis enregistrez le résultat comme votre propre préréglage pour le réutiliser dans le prochain rapport.

## À qui il s'adresse

Aux équipes finance et opérations qui rédigent des rapports trimestriels ou des rapports au conseil d'administration, aux chefs de projet qui rédigent des rapports d'avancement, aux consultants et aux analystes qui livrent un rapport en PDF. Plusieurs personnes peuvent écrire des rubriques différentes en même temps, commenter des chiffres et restaurer une version antérieure.

## Questions

::faq{json-ld}
---
items:
  - q: Le PDF est-il identique à l'aperçu ?
    a: Oui. L'aperçu et le PDF utilisent la même mise en page et le même thème. Les pages se coupent donc aux mêmes endroits, couverture et table des matières comprises.
  - q: Puis-je ajouter des graphiques ?
    a: Oui. Saisissez un diagramme Mermaid dans la source, par exemple un bloc xychart-beta avec vos nombres, et il est dessiné sur la page aux couleurs du thème.
  - q: Puis-je placer notre logo sur la couverture et dans l'en-tête ?
    a: Oui, avec un compte, car un logo est un fichier téléversé. Le thème prévoit un logo pour la couverture et un emplacement d'image dans l'en-tête et le pied de page.
  - q: Puis-je réutiliser la mise en page chaque trimestre ?
    a: Oui. Enregistrez le thème comme votre propre préréglage, ou dupliquez le rapport du trimestre précédent et mettez les chiffres à jour. Les deux nécessitent un compte.
---
::

::cta{title="Écrivez le rapport une fois, imprimez-le chaque trimestre." label="Utiliser ce modèle" template="report"}
Gratuit sur markoto.app, sans inscription.
::
