---
title: Modèle de mémoire et de thèse en Markdown (PDF)
description: 'Modèle de mémoire ou de thèse en Markdown : page de titre, résumé, table des matières, un chapitre par page, figures numérotées, notes, annexe. En PDF.'
keywords:
  - modèle de mémoire
  - modèle mémoire de master
  - modèle de thèse
  - rédiger un mémoire en markdown
  - thesis template markdown
  - latex en ligne
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de mémoire et de thèse"
updated: '2026-12-14'
reviewed: true
---

# Modèle de mémoire et de thèse en Markdown

Un mémoire ou une thèse est un document long, à la structure imposée, qui se lit sur papier ou en PDF. Ce modèle vous donne cette structure : page de titre, résumé, remerciements, table des matières, puis les chapitres, de l'introduction à la conclusion, une bibliographie et une annexe. Vous écrivez du Markdown ; le thème **Thèse** place chaque chapitre sur une nouvelle page, sous l'intitulé « Chapitre 1 », « Chapitre 2 », etc., et numérote les tableaux et les figures par chapitre.

Voici le début d'un court mémoire de master rédigé avec ce modèle. Modifiez-le et regardez les pages changer.

::try-it{theme="thesis" height="760"}
---
source: |
  # Vitesse de lecture sur papier et sur écran

  # Résumé

  Nous avons comparé la vitesse de lecture et la mémorisation de 120 étudiants qui ont lu les mêmes textes sur papier et sur tablette. La vitesse ne différait pas, mais la mémorisation des détails était inférieure de 9 % sur écran.

  <!-- pagebreak -->

  [[toc]]

  # Introduction

  ## Questions de recherche

  1. Le support modifie-t-il la vitesse de lecture ?
  2. Modifie-t-il ce que l'on retient ?

  # Méthode

  Chaque participant a lu quatre textes, deux par support. La mémorisation est la part de réponses correctes, et nous exprimons la taille d'effet par

  $$
  d = \frac{\bar{x}_{\text{papier}} - \bar{x}_{\text{écran}}}{s_{\text{commun}}} \tag{1}
  $$

  # Résultats

  Table: Vitesse de lecture et mémorisation selon le support.

  | Mesure | Papier | Écran |
  |---|--:|--:|
  | Mots par minute | 238 | 241 |
  | Mémorisation (%) | 71 | 62 |

  # Conclusion

  Le support a modifié ce que les lecteurs retenaient, pas leur vitesse de lecture.[^1]

  [^1]: Tous les textes étaient explicatifs ; des textes narratifs pourraient donner d'autres résultats.
---
::

::page-shots{caption="La première page du modèle : la page de titre, dont le sous-titre, l'auteur et l'établissement proviennent des champs de couverture."}
---
pages:
  - src: /template-thumbs/thesis.webp
    alt: Page de titre du modèle de thèse, avec le titre, la nature du travail, un nom d'auteur et un établissement.
---
::

::cta{title="Commencez votre mémoire avec ce modèle." label="Utiliser ce modèle" template="thesis" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Thèse / mémoire sélectionné : le texte et le thème Thèse, réunis. Chaque rubrique commence par une courte consigne sur ce qu'elle doit contenir.
::

## Ce qu'il contient

- **Page de titre.** Le titre, la nature du travail et le département en sous-titre, votre nom, votre établissement et la date. Vous les renseignez sous **Page de couverture**, dans le thème du document.
- **Résumé et remerciements.** La consigne du résumé demande une page au plus, à écrire en dernier. Les titres marqués `{.unnumbered}` restent en dehors de la numérotation des chapitres.
- **Table des matières.** `[[toc]]` liste les chapitres et les sections avec leurs numéros de page.
- **Chapitres.** Une introduction avec questions de recherche, contributions et plan ; contexte et état de l'art ; méthode ; résultats ; discussion et limites ; conclusion. Chaque titre de premier niveau est un chapitre et commence une nouvelle page.
- **Bibliographie et annexe.** `[[bibliography]]` liste les sources que vous citez, dans le style que vous choisissez ; les documents complémentaires viennent ensuite.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Ce que Markdown vous apporte ici

- **Des tableaux et des figures numérotés.** Une ligne `Table:` au-dessus d'un tableau en est la légende ; une image seule dans son paragraphe reçoit son texte alternatif comme légende. La numérotation se fait par chapitre.
- **Des équations numérotées.** Des formules en bloc, en syntaxe LaTeX, avec `\tag{1}` pour un numéro auquel vous pouvez renvoyer.
- **Des notes de bas de page**, imprimées au bas de la page à laquelle elles se rapportent.
- **Des définitions et des abréviations.** Une liste de définitions pour les termes, et une ligne comme `*[ABC]: Nom complet` pour expliquer une abréviation au survol.
- **Des diagrammes.** Des diagrammes Mermaid pour les diagrammes de flux et les frises chronologiques.
- **Un historique des versions.** Chaque modification est enregistrée. Vous pouvez voir ce qui a changé et restaurer un état antérieur ; avec le forfait gratuit de markoto.app, l'historique remonte à 30 jours, et il est illimité sur une instance auto-hébergée.

## Ce qu'il ne fait pas

Les citations existent dans six styles intégrés (APA, Chicago auteur-date, Harvard, IEEE, Vancouver, DIN 1505-2). Les autres styles CSL ne sont pas disponibles, et il n'y a pas de synchronisation en direct avec un gestionnaire de références : vous importez un export BibTeX ou CSL JSON. Il n'y a pas non plus de modèle propre à une université, seulement cette mise en page générale de thèse, que vous pouvez ajuster dans le thème (polices, marges, en-tête, pied de page, couverture). Si votre université impose sa propre classe LaTeX ou son propre modèle Word, utilisez-les. Et si c'est un LaTeX en ligne que vous cherchez, voir [markoto face à Overleaf](/fr/compare/overleaf).

## À qui il s'adresse

Aux étudiants qui rédigent un mémoire de licence ou de master, ou une thèse de doctorat dans une université qui accepte un PDF à la mise en page libre. Votre directeur de mémoire peut ouvrir le même document et commenter un passage, et vous pouvez envoyer le PDF au jury.

## Questions

::faq{json-ld}
---
items:
  - q: Chaque chapitre commence-t-il sur une nouvelle page ?
    a: Oui. Le thème Thèse fait commencer chaque titre de premier niveau sur une nouvelle page et l'intitule « Chapitre 1 », « Chapitre 2 », etc. Les titres marqués {.unnumbered}, comme le résumé et la bibliographie, ne sont pas numérotés.
  - q: Puis-je rédiger la bibliographie avec BibTeX ?
    a: Oui. Ajoutez vos sources dans le panneau Références par DOI, en collant du BibTeX ou en important un export .bib ou CSL JSON de Zotero, puis citez-les sous la forme [@key]. La bibliographie est générée dans le style que vous choisissez.
  - q: Mon directeur de mémoire peut-il commenter le brouillon ?
    a: Oui. Toute personne autorisée à modifier le document peut commenter un passage, répondre et résoudre les fils. Partagez le lien avec droit de modification, ou invitez-la dans un espace de travail.
  - q: Puis-je adapter la mise en page aux règles de mon département ?
    a: Dans une large mesure. Les polices, les marges, l'en-tête, le pied de page et la page de titre se règlent dans le thème du document, et le CSS personnalisé est disponible si votre forfait le prévoit. La classe LaTeX propre à une université ne peut pas être reproduite.
---
::

::cta{title="Un mémoire avec de vraies pages, écrit en Markdown." label="Utiliser ce modèle" template="thesis"}
Gratuit sur markoto.app, sans inscription.
::
