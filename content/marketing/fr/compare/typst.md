---
title: 'markoto vs Typst : Markdown ou composition ?'
description: 'markoto et Typst côte à côte : Markdown ou balisage Typst, citations, maîtrise de la mise en page, commentaires, collaboration, prix et lieu de stockage.'
keywords:
  - markoto vs typst
  - alternative typst
  - alternative à typst
  - typst vs markdown
  - typst markdown
  - alternative application web typst
# The French hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Typst
navOrder: 70
updated: '2026-12-15'
reviewed: true
---

# markoto vs Typst

Tous deux transforment du texte brut en pages PDF bien composées, et tous deux ont une application web où plusieurs personnes écrivent en même temps. Ils ne vous demandent pas la même chose.

**Typst** est un langage de composition, une alternative moderne à LaTeX. Vous écrivez en balisage Typst, qui a sa propre syntaxe pour les titres, les formules et la mise en page, ainsi qu'un véritable langage de script avec fonctions, boucles et conditions. Les modèles règlent chaque détail de la page, et il gère les bibliographies et les citations. Le compilateur est open source (Apache-2.0) ; l'application web typst.app stocke les données en Allemagne.

**markoto** est un éditeur Markdown. Vous écrivez le Markdown que vous connaissez sans doute déjà, vous choisissez un thème d'impression, et vous obtenez un résultat paginé identique à l'aperçu. Rien de nouveau à apprendre, mais une maîtrise de la mise en page bien moindre que celle qu'offre un langage de composition.

## Comparatif des fonctionnalités

::compare-facts{competitor="typst"}
::

## Là où Typst fait mieux

- **Maîtrise de la mise en page.** Typst est un langage de programmation pour les documents : vous pouvez définir des fonctions, parcourir des données, calculer des valeurs et construire toute mise en page qu'un auteur de modèles peut imaginer. markoto vous donne des thèmes, un éditeur de thème et du CSS personnalisé, mais vous ne pouvez pas programmer le document.
- **Styles de citation.** Typst lit les fichiers BibLaTeX `.bib` et Hayagriva, et met en forme les citations dans n'importe quel style CSL. markoto lit lui aussi BibTeX et CSL JSON, mais ne met en forme que ses six styles intégrés (APA, Chicago auteur-date, Harvard, IEEE, Vancouver, DIN 1505-2).
- **Modèles.** Typst Universe, sa collection de paquets, propose des modèles pour les articles de revues et de conférences, les thèses, les rapports, les CV et les posters. markoto a une vingtaine de modèles de documents et dix-huit thèmes d'impression.
- **Diaporamas.** Typst a des modèles de présentation, et Pro ajoute un mode présentation dans l'application web. markoto produit des documents, pas des diaporamas.
- **Hors ligne et en local.** Le compilateur Typst s'exécute sur votre propre ordinateur en ligne de commande, et son code source est ouvert. markoto ne fonctionne que dans le navigateur et a besoin d'une connexion.
- **Davantage de formats de sortie.** PDF, PNG et SVG, et HTML à titre expérimental. markoto exporte en PDF et en Markdown.
- **Synchronisation Git.** Typst Pro synchronise les projets avec GitHub et GitLab (fonction signalée comme expérimentale). markoto n'a pas d'intégration Git.
- **Plus de place dans le forfait gratuit.** 200 Mo et jusqu'à 100 fichiers par projet.

## Là où markoto fait mieux

- **Rien à apprendre.** Si vous connaissez Markdown, vous pouvez écrire dans markoto. Typst a sa propre syntaxe, y compris sa propre notation des formules ; les formules LaTeX ne s'y collent pas telles quelles. markoto utilise la syntaxe LaTeX pour les formules.
- **Le Markdown reste du Markdown.** Votre texte fonctionne dans GitHub, dans d'autres éditeurs et dans les générateurs de sites statiques. Typst ne lit le Markdown que par des paquets comme cmarker.
- **Les commentaires dans le forfait gratuit.** Des fils ancrés au texte, pour tous les participants au document. Typst propose les commentaires avec le forfait Pro.
- **Chaque changement, avec un diff.** markoto enregistre chaque modification, montre ce qui a changé et restaure n'importe quel état antérieur : jusqu'à 30 jours en arrière avec le forfait gratuit de markoto.app, sans limite en auto-hébergement.
- **Diagrammes Mermaid intégrés.** Un bloc de code `mermaid` devient un diagramme sur la page.
- **Participer sans compte.** Toute personne disposant du lien peut modifier un document, si le propriétaire l'autorise.
- **Assistant IA.** L'assistant de markoto modifie le document, répond dans les commentaires et peut s'appuyer sur les fichiers téléversés dans un espace de travail.
- **Import.** markoto convertit Word, PDF, PowerPoint, Excel, HTML et EPUB en Markdown.
- **L'auto-hébergement pour tout le monde.** markoto s'installe gratuitement sur votre propre serveur avec Docker Compose. L'application web sur site de Typst est proposée aux organisations à partir de cinq membres.

## Prix

Sur markoto.app, le forfait gratuit ne coûte rien, mais il a des limites (par exemple 30 jours d'historique et 3 membres par espace de travail) ; Pro les lève pour 9 euros ou francs suisses par mois (90 par an), et Team et Business coûtent 12 et 20 par mois et par place pour un espace de travail ([tarifs](/fr/pricing)). Les instances auto-hébergées n'ont pas de limites de forfait. L'application web de Typst est gratuite, avec des limites ; Pro coûte 7,99 $ par mois, moins en facturation annuelle. Consultez la [page de tarifs de Typst](https://typst.app/pricing/) pour le prix annuel en vigueur.

## Lequel choisir

Choisissez **Typst** pour les articles, les thèses et les livres où la maîtrise de la mise en page et un style de citation précis comptent, si vous êtes prêt à apprendre un nouveau langage pour cela, ou si vous quittez LaTeX.

Choisissez **markoto** si vous préférez écrire du Markdown tout simple, si un thème d'impression vous donne la mise en page qu'il vous faut, ou si vos coauteurs ont besoin des commentaires et de l'historique sans forfait payant.

## Passer de l'un à l'autre

Il n'y a pas de convertisseur direct. Typst et Markdown ont des notions en commun (titres, emphase, listes), mais la syntaxe diffère : dans Typst, un titre s'écrit `= Titre` et l'emphase `_texte_`. Pour passer un document Markdown dans Typst, vous pouvez le convertir avec l'outil open source Pandoc ; pour amener du texte Typst dans markoto, réécrivez le balisage en Markdown. Exportez un document markoto en Markdown pour l'emporter où vous voulez.

## Questions

::faq{json-ld}
---
items:
  - q: Typst peut-il lire du Markdown ?
    a: Pas à lui seul. Des paquets comme cmarker convertissent le Markdown à l'intérieur d'un document Typst. markoto travaille directement avec Markdown.
  - q: markoto prend-il en charge les citations ou BibTeX ?
    a: Oui. Importez un fichier BibTeX ou CSL JSON (par exemple un export Zotero), ajoutez des références par leur DOI, citez-les sous la forme [@key] et choisissez APA, Chicago auteur-date, Harvard, IEEE, Vancouver ou DIN 1505-2. Les autres styles CSL ne sont pas disponibles.
  - q: markoto est-il plus simple que Typst ?
    a: Pour qui connaît Markdown, oui, parce qu'il n'y a rien de nouveau à apprendre. Typst vous demande d'apprendre son balisage et vous donne en échange une maîtrise bien plus grande de la mise en page.
  - q: Où les deux services stockent-ils les données ?
    a: markoto.app stocke les données chez OVHcloud en France. Typst indique que son application web stocke les données dans un centre de données en Allemagne.
  - q: markoto est-il gratuit ?
    a: Oui. markoto.app propose un forfait gratuit, commentaires, historique, collaboration et export PDF compris. Les forfaits payants (Pro pour une personne, Team et Business par place pour un espace de travail) relèvent les limites. L'auto-hébergement est gratuit lui aussi.
---
::

::cta{title="Écrivez en Markdown, obtenez des pages." secondary-label="Tous les comparatifs" secondary-to="/fr/compare"}
Créez un document, choisissez un thème d'impression et téléchargez le PDF. Sans inscription.
::

<!-- Sources for our own periodic fact checks (content/compare/typst.yml), not shown on the page:
::compare-sources{competitor="typst"}
::
-->

::compare-note{competitor="typst"}
::
