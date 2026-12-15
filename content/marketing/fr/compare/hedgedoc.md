---
title: 'markoto vs HedgeDoc : hébergement, licence, PDF'
description: 'markoto et HedgeDoc comparés : licence, auto-hébergement, offre hébergée, mode diaporama, export PDF et historique. Faits vérifiés à la source.'
keywords:
  - markoto vs hedgedoc
  - alternative hedgedoc
  - alternative à hedgedoc
  - éditeur markdown auto-hébergé
  - hedgedoc export pdf
# The French hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HedgeDoc
navOrder: 20
updated: '2026-12-14'
reviewed: true
---

# markoto vs HedgeDoc

HedgeDoc et markoto sont tous deux des éditeurs Markdown collaboratifs en temps réel que vous pouvez faire tourner sur votre propre serveur.

**HedgeDoc** est un projet open source sous AGPL-3.0, porté par sa communauté. C'est un choix courant pour des notes partagées et des diaporamas sur son propre serveur. Il n'existe pas de service hébergé officiel, seulement une instance de démonstration. La version 1.x est stable et en maintenance ; la version 2 est une réécriture en cours de développement.

**markoto** est source-available (code source consultable) et existe aussi en service hébergé, markoto.app, avec des données stockées dans l'UE. Il vise les documents que l'on imprime ou que l'on envoie en PDF : son aperçu affiche le document en pages, et le PDF lui est identique.

## Comparatif des fonctionnalités

::compare-facts{competitor="hedgedoc"}
::

## Là où HedgeDoc fait mieux

- **Licence open source.** HedgeDoc est sous AGPL-3.0, une licence open source approuvée par l'OSI. markoto utilise la Functional Source License (FSL-1.1) : vous pouvez lire le code, le modifier et l'auto-héberger, mais pas le proposer comme service concurrent. Chaque version passe sous Apache-2.0 deux ans après sa publication.
- **Mode diaporama.** HedgeDoc présente une note sous forme de diapositives avec reveal.js. markoto n'a pas de mode diaporama.
- **Davantage de types de diagrammes.** HedgeDoc affiche Graphviz, les logigrammes, les diagrammes de séquence et la notation musicale ABC en plus de Mermaid. markoto n'affiche que Mermaid.
- **Téléchargement en HTML.** HedgeDoc enregistre les notes en HTML comme en Markdown.
- **Projet communautaire.** HedgeDoc est développé ouvertement par une communauté. markoto est un produit récent développé par une seule entreprise.
- **Installation plus légère.** L'installation Docker donnée en exemple par HedgeDoc comprend l'application et une base Postgres. markoto fait tourner plusieurs services (application, serveur de synchronisation, Postgres, Valkey, stockage S3, passerelle d'IA, moteur de rendu PDF et convertisseur de documents) et demande environ 6 Go de RAM. Si vous n'avez besoin que de notes partagées, HedgeDoc est moins lourd à faire tourner.

## Là où markoto fait mieux

- **Export PDF.** markoto produit sur le serveur un PDF paginé, avec des thèmes d'impression, une page de couverture, des en-têtes, des pieds de page et des numéros de page. HedgeDoc a retiré son export PDF pour des raisons de sécurité et conseille la fonction d'impression du navigateur ; sa FAQ cite HedgeDoc 2.1 comme la première version susceptible de le rétablir.
- **Aperçu paginé et thèmes.** markoto affiche des pages A4 ou Letter pendant que vous tapez. Les thèmes définissent les polices, les couleurs, les marges et les colonnes, et peuvent être enregistrés et partagés dans un espace de travail.
- **Une offre hébergée.** Si vous ne voulez pas gérer de serveur, markoto.app propose un forfait gratuit et stocke vos données dans l'UE (OVHcloud, France).
- **Espaces de travail et commentaires.** Les équipes partagent des documents dans des espaces de travail, avec des rôles d'administrateur, d'éditeur et de lecteur, et discutent des passages dans des fils de commentaires.
- **Assistant d'écriture IA.** L'assistant de markoto modifie le document, répond dans les commentaires et peut s'appuyer sur les fichiers téléversés dans un espace de travail. En auto-hébergement, c'est vous qui choisissez le fournisseur d'IA, modèles locaux compris.
- **Import.** markoto convertit les fichiers DOCX, PDF, PPTX, XLSX, HTML et EPUB en Markdown.

## Lequel choisir

Choisissez **HedgeDoc** s'il vous faut une licence open source approuvée par l'OSI, si vous voulez tirer des diapositives de vos notes, ou si vous voulez le serveur le plus léger possible pour des notes partagées.

Choisissez **markoto** si vos documents doivent sortir sous forme de beaux PDF, si vous voulez une offre hébergée en plus de l'auto-hébergement, ou si vous voulez des espaces de travail et un assistant IA dans le même outil.

## Passer de HedgeDoc à markoto

Téléchargez une note en Markdown depuis HedgeDoc et importez-la avec **Fichier › Importer**, ou collez-la dans un nouveau document. Le Markdown standard, les tableaux, les notes de bas de page, les formules LaTeX et les diagrammes Mermaid sont conservés. La syntaxe propre à HedgeDoc, comme les séparateurs de diapositives ou les contenus intégrés, apparaît en texte brut.

## Questions

::faq{json-ld}
---
items:
  - q: markoto est-il open source comme HedgeDoc ?
    a: Non. markoto est source-available sous la Functional Source License (FSL-1.1), qui devient Apache-2.0 deux ans après chaque version. HedgeDoc est open source sous AGPL-3.0.
  - q: Puis-je auto-héberger markoto ?
    a: Oui, gratuitement. Un seul script d'installation le met en place avec Docker Compose sur un serveur Linux disposant d'environ 6 Go de RAM.
  - q: markoto exporte-t-il en PDF ?
    a: Oui. Le PDF est rendu sur le serveur à partir de la même mise en page paginée que celle de l'aperçu.
  - q: markoto a-t-il un mode diaporama ?
    a: Non. markoto produit des documents paginés, pas des présentations.
---
::

::cta{title="Voyez vos notes HedgeDoc sous forme de pages." label="Lire le guide d'auto-hébergement (en anglais)" to="/docs/self-hosting" secondary-label="Tous les comparatifs" secondary-to="/fr/compare"}
Ou essayez d'abord markoto.app : gratuit, sans inscription.
::

<!-- Sources for our own periodic fact checks (content/compare/hedgedoc.yml), not shown on the page:
::compare-sources{competitor="hedgedoc"}
::
-->

::compare-note{competitor="hedgedoc"}
::
