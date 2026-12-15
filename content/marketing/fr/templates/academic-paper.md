---
title: Modèle d'article scientifique en Markdown
description: Un modèle d'article scientifique en Markdown, avec résumé, formules LaTeX, notes et citations depuis BibTeX ou Zotero, composé comme une prépublication arXiv.
keywords:
  - modèle article scientifique
  - article scientifique markdown
  - formules latex markdown
  - latex en ligne
  - markdown bibtex zotero
  - academic paper template markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle d'article scientifique"
updated: '2026-12-14'
reviewed: true
---

# Modèle d'article scientifique en Markdown

Ce modèle suit la structure habituelle d'un article de recherche : résumé, introduction, état de l'art, méthodes, résultats, discussion, conclusion et références. Vous écrivez du Markdown, avec des formules en syntaxe LaTeX et des notes de bas de page, et le thème **Prépublication arXiv** le compose comme une prépublication LaTeX : Times, texte justifié, sections numérotées, titre et résumé dans un bloc en haut de la page 1.

Voici un court article rédigé avec ce modèle. Sa première ligne, `# Vitesse de lecture sur papier et sur écran`, en est le titre : le thème le place dans le bloc de titre, entre deux filets.

::try-it{theme="arxiv" height="760"}
---
source: |
  # Vitesse de lecture sur papier et sur écran

  ## Résumé

  Nous avons comparé la vitesse de lecture et la mémorisation de 120 étudiants qui ont lu les mêmes textes sur papier et sur tablette. La vitesse de lecture ne différait pas, mais la mémorisation des détails était inférieure de 9 % sur écran. L'écart était le plus marqué pour les textes de plus de 2 000 mots.

  ## Introduction

  De nombreuses études rapportent que l'on comprend mieux un texte imprimé qu'un texte lu à l'écran.[^1] Plus rares sont celles qui distinguent la vitesse de la mémorisation. Dans cet article, nous mesurons les deux dans un même protocole.

  ## Méthodes

  Chaque participant a lu quatre textes, deux par support, dans un ordre aléatoire. La mémorisation est la part de réponses correctes, et nous exprimons la taille d'effet par

  $$
  d = \frac{\bar{x}_{\text{papier}} - \bar{x}_{\text{écran}}}{s_{\text{commun}}}
  $$

  où $s_{\text{commun}}$ est l'écart-type commun.

  ## Résultats

  | Mesure | Papier | Écran | $d$ |
  |---|--:|--:|--:|
  | Mots par minute | 238 | 241 | 0,03 |
  | Mémorisation (%) | 71 | 62 | 0,41 |

  ## Discussion

  Le support a modifié ce que les lecteurs retenaient, pas leur vitesse de lecture. Une limite de l'étude : tous les textes étaient explicatifs ; des textes narratifs pourraient donner d'autres résultats.[^2]

  ## Références {.unnumbered}

  1. Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, 42(2), 288–325.
  2. Delgado, P. et al. (2018). Don't throw away your printed books. *Educational Research Review*, 25, 23–38.

  [^1]: Voir les méta-analyses de Clinton (2019) et de Delgado et al. (2018).
  [^2]: Les textes narratifs ont été écartés pour que la lecture dure moins d'une heure.
---
::

::cta{title="Rédigez votre article à partir de ce modèle." label="Utiliser ce modèle" template="arxiv" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Prépublication arXiv sélectionné : le texte et le thème Prépublication arXiv, réunis. Il démarre avec les mêmes titres et une courte consigne dans chaque rubrique.
::

## Ce qu'il contient

- **Titre, auteurs et affiliations.** Le bloc de titre contient au départ des auteurs et des affiliations provisoires. Remplacez-les sous **Page de couverture**, dans le thème du document : ils sont composés côte à côte sous le titre.
- **Résumé.** Une consigne pour 150 à 250 mots : le contexte, la lacune à combler, ce que vous avez fait, ce que vous avez trouvé, pourquoi cela compte.
- **Introduction, état de l'art, méthodes, résultats, discussion, conclusion.** Chaque rubrique comporte une note sur ce qu'elle doit contenir, par exemple « rapportez ce que vous avez trouvé, pas ce que cela signifie » sous Résultats.
- **Un tableau, une équation et une note.** Un exemple de chacun, pour montrer la syntaxe : une ligne de légende `Table:`, une équation en bloc numérotée, une note de bas de page.
- **Références.** Générées à partir des sources que vous citez, dans le style que demande la revue.

Les notes sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Ce que Markdown vous apporte ici

- **Des formules.** `$...$` dans le fil du texte et `$$...$$` en bloc, en syntaxe LaTeX, affichées avec KaTeX dans l'aperçu et dans le PDF.
- **Des notes de bas de page.** `[^1]` dans le texte et la note plus bas ; elle s'imprime au bas de la page où elle est appelée.
- **Une table des matières.** `[[toc]]` liste les titres avec leurs numéros de page.
- **Des tableaux, des figures et des diagrammes.** Des tableaux Markdown, des images légendées (avec un compte) et des diagrammes Mermaid.
- **Une ou deux colonnes.** Le thème Prépublication arXiv compose sur une colonne ; le thème Article de conférence IEEE, sur deux. N'importe quel thème peut passer de l'une à l'autre.

## Ce qu'il ne fait pas

Les citations proviennent de la bibliographie du document : importez un fichier BibTeX ou CSL JSON (un export Zotero convient), ou ajoutez une référence par son DOI, puis citez-la sous la forme `[@key]`. markoto les met en forme dans **six styles intégrés** (APA, Chicago auteur-date, Harvard, IEEE, Vancouver, DIN 1505-2) ; les autres styles CSL et les styles de citation en note ne sont pas disponibles, et il n'y a pas de synchronisation en direct avec Zotero. Hormis les présentations prépublication arXiv et article de conférence IEEE, il n'y a pas de modèles de revues ou d'universités, ni de LaTeX au-delà des formules. Si vous cherchez un LaTeX en ligne pour ces besoins, [Overleaf](/fr/compare/overleaf) ou [Typst](/fr/compare/typst) sont de meilleurs outils.

## À qui il s'adresse

Aux étudiants qui rédigent un dossier ou un court mémoire, aux chercheurs qui préparent un document de travail ou un rapport avec des coauteurs, et à toute personne dont la revue accepte un PDF sans modèle imposé. Les coauteurs peuvent modifier le même document en même temps, laisser des commentaires et restaurer des versions antérieures.

Pour les mémoires, les essais et les notes de cours, et pour tout ce que markoto propose aux chercheurs, voir [la rédaction scientifique en Markdown](/fr/academic-writing).

## Questions

::faq{json-ld}
---
items:
  - q: Puis-je écrire des formules LaTeX en Markdown ?
    a: Oui. Une formule en ligne se place entre deux signes dollar, une formule en bloc entre doubles signes dollar, en syntaxe LaTeX. KaTeX les affiche dans l'aperçu et dans le PDF.
  - q: Le modèle prend-il en charge BibTeX ou Zotero ?
    a: Oui. Importez un fichier .bib ou CSL JSON dans le panneau Références (exportez-le depuis Zotero) ou ajoutez des références par DOI, citez-les sous la forme [@key], et la liste de références est générée dans le style que vous choisissez.
  - q: Puis-je composer l'article sur deux colonnes ?
    a: Oui. Choisissez le thème Article de conférence IEEE, ou réglez la mise en page sur deux colonnes dans le thème du document.
  - q: Puis-je soumettre le PDF à une revue ?
    a: Oui, si la revue accepte un PDF dans une mise en page libre. Si elle impose son propre modèle LaTeX ou Word, utilisez plutôt ce modèle.
---
::

::cta{title="Du Markdown en entrée, un article composé en sortie." label="Utiliser ce modèle" template="arxiv"}
Gratuit sur markoto.app, sans inscription.
::
