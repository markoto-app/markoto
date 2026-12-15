---
title: 'markoto vs Overleaf : Markdown au lieu de LaTeX'
description: 'Une alternative à Overleaf en Markdown ? markoto et Overleaf comparés : collaborateurs, suivi des modifications, citations, historique, PDF, hébergement.'
keywords:
  - alternative overleaf markdown
  - markoto vs overleaf
  - alternative à overleaf
  - alternative overleaf sans latex
  - overleaf markdown
# The French hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Overleaf
navOrder: 30
updated: '2026-12-15'
reviewed: true
---

# markoto vs Overleaf

Overleaf et markoto permettent tous deux à plusieurs personnes d'écrire un même document dans le navigateur et d'en tirer un PDF. La différence tient au langage dans lequel vous écrivez.

**Overleaf** est un éditeur LaTeX. Il est très utilisé pour les articles scientifiques, les thèses et les soumissions aux revues : LaTeX donne une maîtrise précise de la composition, des modèles de revues et des bibliographies BibTeX. Vous pouvez écrire du Markdown dans un document LaTeX à l'aide d'un paquet, mais le document reste du LaTeX.

**markoto** est un éditeur Markdown. Vous écrivez du Markdown tout simple, l'aperçu l'affiche en pages imprimées, et un thème d'impression fixe les polices, les marges, les colonnes, les en-têtes et les pieds de page. Il convient aux rapports, aux supports de cours, aux propositions, aux thèses et aux articles qui n'ont pas besoin du modèle LaTeX d'une revue ; les citations et la bibliographie fonctionnent avec BibTeX ou un export Zotero.

## Comparatif des fonctionnalités

::compare-facts{competitor="overleaf"}
::

## Là où Overleaf fait mieux

- **LaTeX lui-même.** Une maîtrise complète de la composition, n'importe quel paquet LaTeX, et les modèles des revues et des universités. markoto a des thèmes d'impression et du CSS personnalisé, mais pas de LaTeX.
- **Citations.** Overleaf fonctionne avec BibTeX, natbib et biblatex, avec tous les styles que fournit un paquet LaTeX, et se connecte en direct à Zotero, Mendeley et ReadCube dans les forfaits payants. markoto lit BibTeX et CSL JSON, retrouve une référence par son DOI et met en forme six styles intégrés (APA, Chicago auteur-date, Harvard, IEEE, Vancouver, DIN 1505-2), mais n'a pas d'autres styles ni de synchronisation en direct avec un gestionnaire de références : vous importez un fichier d'export.
- **Git et GitHub.** Les forfaits payants d'Overleaf synchronisent les projets avec Git et GitHub. markoto n'a pas d'intégration Git.
- **Édition open source.** Overleaf Community Edition est open source sous AGPL-3.0. markoto est source-available (FSL-1.1, Apache-2.0 deux ans après chaque version), et non open source au sens de l'OSI.
- **Bien implanté dans le monde universitaire.** De nombreuses universités proposent Overleaf à leurs membres : les coauteurs ont donc souvent déjà un compte.

## Là où markoto fait mieux

- **Pas de LaTeX à apprendre.** Titres, listes, tableaux, notes de bas de page, formules en syntaxe LaTeX (rendues avec KaTeX) et diagrammes Mermaid, le tout en Markdown.
- **Des collaborateurs dans le forfait gratuit.** Un nombre illimité de personnes peuvent modifier un document markoto par son lien de modification, sans compte, et un espace de travail gratuit sur markoto.app accueille jusqu'à 3 personnes. Le forfait gratuit d'Overleaf autorise 1 collaborateur par projet.
- **Les suggestions dans le forfait gratuit.** Les collaborateurs peuvent proposer des modifications que d'autres acceptent ou rejettent, comme avec un suivi des modifications. Overleaf réserve le suivi des modifications à ses forfaits payants.
- **Un historique modification par modification.** markoto enregistre chaque modification et restaure n'importe quel état antérieur : jusqu'à 30 jours en arrière avec le forfait gratuit de markoto.app, sans limite en auto-hébergement. Le forfait gratuit d'Overleaf n'affiche que les 24 dernières heures.
- **Aperçu paginé en direct.** Les pages se mettent à jour pendant que vous tapez ; il n'y a pas d'étape de compilation.
- **Hébergement dans l'UE.** markoto.app stocke les documents chez OVHcloud en France. Overleaf indique que ses hébergeurs (AWS, Google Cloud, Heroku, MongoDB Atlas) sont situés aux États-Unis.
- **Assistant d'écriture IA.** Intégré, avec votre propre fournisseur d'IA ou un petit quota mensuel gratuit sur markoto.app.
- **Import.** markoto convertit les fichiers DOCX, PDF, PPTX, XLSX, HTML et EPUB en Markdown.

## Lequel choisir

Choisissez **Overleaf** si vous soumettez à des revues ou à des conférences avec un modèle LaTeX, s'il vous faut un style de citation que markoto n'a pas, ou si vous écrivez déjà en LaTeX.

Choisissez **markoto** si vous préférez écrire en Markdown, si vos coauteurs ne connaissent pas LaTeX, s'il vous faut plus d'un collaborateur sans payer, ou si vos données doivent rester dans l'UE ou sur votre propre serveur.

## Passer de l'un à l'autre

Les projets Overleaf sont en LaTeX : il n'y a donc pas d'import direct dans markoto. Overleaf peut compiler votre projet en PDF, et markoto peut importer un PDF, mais le résultat est un point de départ à nettoyer, pas une copie fidèle. Dans l'autre sens, un document markoto se télécharge en Markdown, que vous pouvez inclure dans un projet LaTeX avec le paquet `markdown`.

## Questions

::faq{json-ld}
---
items:
  - q: markoto peut-il remplacer Overleaf pour une thèse ?
    a: Souvent, oui, si vous n'avez pas besoin du modèle LaTeX d'une université. markoto gère les citations à partir d'un fichier BibTeX ou d'un export Zotero, en six styles, les figures, tableaux et équations numérotés avec renvois, les notes de bas de page, les formules et une table des matières.
  - q: markoto prend-il en charge les formules LaTeX ?
    a: Oui, à l'intérieur du Markdown. Les formules en ligne et hors texte en syntaxe LaTeX sont rendues avec KaTeX dans l'aperçu et dans le PDF.
  - q: markoto a-t-il un suivi des modifications ?
    a: Oui, dans tous les forfaits. En mode Suggestion, vos modifications apparaissent comme des propositions que d'autres acceptent ou rejettent, et un propriétaire peut imposer les suggestions. Chaque modification est en outre enregistrée : vous voyez ce qui a changé et pouvez restaurer une version antérieure. Overleaf réserve le suivi des modifications à ses forfaits payants.
  - q: markoto est-il gratuit ?
    a: Oui. markoto.app propose un forfait gratuit, avec l'export PDF et sans limite du nombre de personnes qui modifient un document par son lien ; un espace de travail gratuit accueille jusqu'à 3 personnes. Les forfaits payants (Pro pour une personne, Team et Business par place pour un espace de travail) relèvent les limites.
---
::

::cta{title="Écrivez en Markdown, obtenez des pages." secondary-label="Tous les comparatifs" secondary-to="/fr/compare"}
Gratuit sur markoto.app, sans inscription.
::

<!-- Sources for our own periodic fact checks (content/compare/overleaf.yml), not shown on the page:
::compare-sources{competitor="overleaf"}
::
-->

::compare-note{competitor="overleaf"}
::
