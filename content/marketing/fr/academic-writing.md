---
title: Rédaction scientifique en Markdown, formules LaTeX
description: Rédigez mémoires, thèses, articles et notes de cours en Markdown, avec formules LaTeX, diagrammes et notes de bas de page. Commentaires en direct, PDF en pages.
keywords:
  - rédaction scientifique markdown
  - rédiger un mémoire en markdown
  - latex en ligne
  - formules latex markdown
  - markdown pour la recherche
  - rédaction collaborative article scientifique
# Menu label once reviewed (group + order come from the English page).
navLabel: "Rédaction scientifique"
updated: '2026-12-14'
reviewed: true
---

# La rédaction scientifique en Markdown

Étudiants, chercheurs et enseignants rédigent sans cesse les mêmes types de documents : un mémoire ou une thèse, un article, un essai, des notes de cours. markoto s'adresse à celles et ceux qui préfèrent écrire en Markdown plutôt qu'apprendre LaTeX, mais qui ont tout de même besoin de formules, de tableaux numérotés, de notes de bas de page et d'un PDF avec de vraies pages. Si vous cherchiez un LaTeX en ligne, sachez-le d'emblée : ici, seules les formules s'écrivent en LaTeX. Coauteurs et directeurs de recherche travaillent dans le même document, et leurs commentaires s'affichent à côté des phrases qu'ils visent.

::tour-clip{scene="collab"}
::

## Choisissez le document que vous rédigez

::template-cards
---
items:
  - to: /fr/templates/thesis
    title: Mémoire ou thèse
    image: /template-thumbs/thesis.webp
    text: Page de titre, résumé, table des matières, un chapitre par page, tableaux et figures numérotés, bibliographie et annexe.
    link: Le modèle de mémoire
  - to: /fr/templates/academic-paper
    title: Article (prépublication arXiv)
    image: /template-thumbs/arxiv.webp
    text: Du résumé aux références, composé comme une prépublication arXiv, avec bloc de titre, sections numérotées et formules LaTeX.
    link: Le modèle d'article
  - to: /fr/templates/lecture-notes
    title: Notes de cours
    image: /template-thumbs/lecture-notes.webp
    text: Objectifs d'apprentissage, définitions, théorèmes, exemples corrigés et exercices à plusieurs questions.
    link: Le modèle de notes de cours
  - to: /fr/templates/essay
    title: Essai APA
    image: /template-thumbs/essay.webp
    text: Une page de titre APA 7, un énoncé de thèse, des arguments, des contre-arguments et une liste de références en double interligne.
    link: Le modèle d'essai APA
---
::

La fenêtre de création de document propose aussi un **Article de conférence IEEE** sur deux colonnes. Tous les modèles existent en français, en anglais, en allemand, en espagnol et en italien.

## Formules, diagrammes et tableaux

- **Des formules en syntaxe LaTeX.** `$...$` dans le fil du texte et `$$...$$` en bloc, affichées avec KaTeX sur la page et dans le PDF. Pour numéroter une équation à laquelle vous renvoyez, utilisez `\tag{1}`.
- **Des diagrammes.** À partir de quelques lignes de texte, Mermaid dessine des diagrammes de flux, de séquence, de classes, d'états et entité-association, des diagrammes de Gantt, des cartes mentales et des frises chronologiques, aux couleurs du thème. Voir [diagrammes et formules](/fr/markdown-mermaid-math).
- **Des tableaux et des figures légendés.** Une ligne `Table:` placée au-dessus d'un tableau en devient la légende. Avec le thème Thèse, tableaux et figures sont numérotés par chapitre.
- **Des notes de bas de page**, imprimées au bas de la page à laquelle elles se rapportent.
- **Du code** avec coloration syntaxique, pour les travaux qui en contiennent.
- **Des listes de définitions et des abréviations**, pour les termes que vous définissez une fois et employez partout.

## Des pages, pas une page web

L'aperçu affiche des pages A4 ou Letter pendant que vous écrivez, et le PDF contient exactement ces pages. Un thème règle les polices, les marges, les colonnes, l'en-tête et le pied de page. Sont fournis : une présentation de prépublication arXiv (Times, texte justifié, sections numérotées, bloc de titre), une présentation IEEE sur deux colonnes, une présentation de thèse avec page de titre et un chapitre par page, et une présentation de notes de cours. Modifiez le détail que vous voulez et enregistrez le résultat comme votre propre préréglage.

::flow-strip{id="pick-a-theme" frames="05"}
---
captions:
  - Le thème Prépublication arXiv, avec son texte justifié en Times, ses sections numérotées et le titre dans un bloc en haut de la page 1.
---
::

## Écrire avec vos coauteurs et vos directeurs de recherche

- **Plusieurs personnes à la fois**, chacune avec son curseur, dans le même document.
- **Des commentaires sur une phrase.** Sélectionnez un passage, commentez, répondez, puis résolvez le fil. Le commentaire reste attaché à son passage quand le texte change.
- **L'historique de chaque modification.** Voyez qui a modifié quoi, et restaurez un état antérieur. Avec le forfait gratuit de markoto.app, l'historique remonte à 30 jours ; sur une instance auto-hébergée, il n'est pas limité.
- **Un lien à partager** en lecture seule, avec un mot de passe au besoin, ou une invitation dans un espace de travail. Toute personne autorisée à modifier peut commenter ; un lien en lecture seule permet de lire, pas de commenter.

::flow-strip{id="two-writers-one-document" frames="07"}
---
captions:
  - Le paragraphe d'un coauteur apparaît dans le document pendant que vous travaillez.
---
::

## L'IA là où elle aide, et pas ailleurs

La barre de prompt intervient sur votre texte quand vous le lui demandez. Sélectionnez un paragraphe et demandez qu'il soit plus court ou plus clair ; mentionnez `@markoto` dans un commentaire pour poser une question sur un passage ; faites traduire un résumé ou un chapitre dans une autre langue, avec une estimation préalable et la possibilité d'annuler toute l'opération. Téléversez les articles et les notes sur lesquels vous vous appuyez dans l'onglet **Connaissances** d'un espace de travail, puis posez vos questions : l'IA cherche dans vos fichiers et répond à partir de ce qu'elle y trouve. Chaque modification de l'IA est enregistrée, et vous pouvez utiliser markoto sans aucune IA. Vérifiez tout ce que l'IA écrit avant de l'intégrer à votre travail.

## Ce que markoto ne fait pas

- **Six styles de citation, sans synchronisation en direct avec un gestionnaire de références.** Les citations et la bibliographie sont produites à partir de BibTeX, d'un export Zotero ou d'un DOI, en APA, Chicago auteur-date, Harvard, IEEE, Vancouver ou DIN 1505-2. Les autres styles CSL ne sont pas disponibles, et quand votre bibliothèque Zotero change, vous l'exportez de nouveau.
- **Pas de modèles de revues ou d'universités**, hormis les présentations prépublication arXiv, conférence IEEE et thèse. Si votre revue impose son propre modèle LaTeX ou Word, utilisez celui-ci.
- **Pas de LaTeX au-delà des formules.** S'il vous faut des paquets, des macros ou un contrôle typographique fin, [Overleaf](/fr/compare/overleaf) ou [Typst](/fr/compare/typst) sont de meilleurs outils.

## Hébergé dans l'UE, exploité par une entreprise suisse

markoto.app stocke les documents en France, fait appel à des fournisseurs d'IA établis dans l'UE et est exploité par une entreprise suisse. Vos brouillons restent privés tant que vous ne les partagez pas. Voir la [page sur l'hébergement dans l'UE](/fr/eu-markdown-editor), ou faites tourner markoto sur votre propre serveur.

## Questions

::faq{json-ld}
---
items:
  - q: Peut-on rédiger un mémoire ou une thèse en Markdown ?
    a: Oui. Le modèle de thèse met en place une page de titre, un résumé, une table des matières, un chapitre par page, des tableaux et des figures numérotés, des notes de bas de page et une annexe. La bibliographie est générée à partir des sources que vous citez, que vous ajoutez par DOI, depuis BibTeX ou depuis un export Zotero.
  - q: markoto prend-il en charge les formules LaTeX ?
    a: Oui, à l'intérieur du Markdown. Les formules en ligne et en bloc, écrites en syntaxe LaTeX, sont affichées avec KaTeX dans l'aperçu et dans le PDF.
  - q: Peut-on écrire un article à plusieurs ?
    a: Oui. Les coauteurs modifient le même document en direct et commentent des passages précis. Chaque modification est enregistrée et peut être restaurée.
  - q: Puis-je soumettre le PDF à une revue ?
    a: Oui, si la revue accepte un PDF dans une mise en page libre. Si elle impose son propre modèle LaTeX ou Word, il vous faut ce modèle.
  - q: Puis-je téléverser des articles et poser des questions à leur sujet ?
    a: Oui, dans un espace de travail. Téléversez des PDF et d'autres fichiers dans son onglet Connaissances, et l'IA répond à partir de ces fichiers quand vous l'interrogez. Le forfait gratuit de markoto.app autorise quelques fichiers.
  - q: markoto remplace-t-il Overleaf ?
    a: Oui, pour les documents qui n'ont besoin ni de paquets LaTeX, ni de modèles de revues, ni d'une connexion en direct avec un gestionnaire de références. Sinon, utilisez un outil LaTeX. Les pages de comparaison indiquent dans quels cas chacun l'emporte.
---
::

::cta{title="Écrivez l'article. Les pages suivent." secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Gratuit sur markoto.app, sans inscription pour commencer.
::
