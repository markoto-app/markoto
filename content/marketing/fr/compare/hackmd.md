---
title: 'markoto vs HackMD : une alternative à HackMD'
description: 'markoto et HackMD côte à côte : collaboration, mode diaporama, synchronisation GitHub, export PDF, auto-hébergement et lieu de stockage. Faits vérifiés.'
keywords:
  - markoto vs hackmd
  - alternative hackmd
  - alternative à hackmd
  - comparatif hackmd
  - éditeur markdown collaboratif
# The French hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HackMD
navOrder: 10
updated: '2026-12-15'
reviewed: true
---

# markoto vs HackMD

HackMD et markoto sont tous deux des éditeurs Markdown collaboratifs dans le navigateur : plusieurs personnes tapent en même temps dans la même note et voient les curseurs des autres. Ce qui les distingue, c'est ce à quoi la note est destinée.

**HackMD** est conçu pour les notes d'équipe et la documentation : comptes rendus de réunion, spécifications, README, diaporamas et livres composés de notes liées, avec une synchronisation GitHub pour garder les notes à côté du code.

**markoto** est conçu pour les documents qui finissent en pages : rapports, articles, propositions, supports de cours. Son aperçu affiche le document sous forme de pages imprimées, et le PDF est identique à cet aperçu. Il peut être auto-hébergé, et markoto.app stocke vos données dans l'UE.

## Comparatif des fonctionnalités

::compare-facts{competitor="hackmd"}
::

## Là où HackMD fait mieux

- **Mode diaporama et mode livre.** HackMD transforme une note en diaporama et relie des notes pour en faire un livre. markoto ne fait ni l'un ni l'autre.
- **Synchronisation GitHub.** HackMD pousse les notes vers un dépôt GitHub (20 pushs par mois avec le forfait Free). markoto n'a aucune intégration Git ou GitHub ; vous téléchargez le Markdown et faites le commit vous-même.
- **Davantage de types de diagrammes.** HackMD affiche Graphviz, PlantUML, Vega-Lite, la notation musicale et d'autres encore. markoto n'affiche que Mermaid.
- **Téléchargement en HTML.** HackMD permet de télécharger les notes en HTML comme en Markdown.
- **Maturité et certification.** HackMD existe depuis plus longtemps et fait état d'une certification SOC 2. markoto est récent et n'a aucune certification.

## Là où markoto fait mieux

- **Aperçu paginé et PDF dans tous les forfaits.** markoto affiche des pages A4 ou Letter pendant que vous tapez, avec des thèmes d'impression, une page de couverture, des en-têtes, des pieds de page et des numéros de page. Le PDF est rendu sur le serveur à partir de la même mise en page. HackMD fait figurer l'export PDF dans son forfait Prime.
- **Pas de plafond pour les collaborateurs par lien.** Toute personne disposant d'un lien de modification peut rejoindre un document markoto, sans compte et quel que soit le forfait. Avec le forfait gratuit de markoto.app, un espace de travail accueille jusqu'à 3 personnes, comme le forfait gratuit de HackMD (jusqu'à 3 membres d'équipe et 3 invités) ; les forfaits payants en autorisent davantage.
- **Mode suggestion.** Les collaborateurs proposent des modifications que les éditeurs du document acceptent ou rejettent, et un propriétaire peut imposer les suggestions. Le mode « Suggest edit » de HackMD est en bêta.
- **Un historique modification par modification.** markoto enregistre chaque modification, montre ce qui a changé et restaure n'importe quel état antérieur : jusqu'à 30 jours en arrière avec le forfait gratuit de markoto.app, sans limite en auto-hébergement. Le forfait gratuit de HackMD conserve les 10 dernières versions.
- **Assistant d'écriture IA.** L'assistant de markoto modifie directement le document, répond dans les commentaires et peut s'appuyer sur les fichiers que vous téléversez dans un espace de travail. Il fonctionne avec votre propre fournisseur d'IA, ou avec un petit quota mensuel gratuit sur markoto.app.
- **L'auto-hébergement pour tout le monde.** markoto est source-available (code source consultable) et s'installe avec un seul script et Docker Compose. HackMD propose un déploiement sur site dans son forfait Enterprise.
- **Des données stockées dans l'UE.** markoto.app stocke les documents chez OVHcloud en France et fait appel à des fournisseurs d'IA établis dans l'UE.
- **Import.** markoto convertit les fichiers DOCX, PDF, PPTX, XLSX, HTML et EPUB en Markdown.

## Lequel choisir

Choisissez **HackMD** si vos notes côtoient le code sur GitHub, si vous présentez directement à partir de vos notes, ou s'il vous faut d'autres types de diagrammes que Mermaid, comme Graphviz ou PlantUML.

Choisissez **markoto** si le résultat doit être un PDF bien mis en page, si plus de trois personnes doivent modifier un document par lien sans payer, ou si vos données doivent rester dans l'UE ou sur votre propre serveur.

## Passer de HackMD à markoto

Téléchargez une note depuis HackMD en Markdown et ouvrez-la dans markoto avec **Fichier › Importer**, ou collez le texte dans un nouveau document. Le Markdown standard, les tableaux, les notes de bas de page, les formules compatibles avec KaTeX et les diagrammes Mermaid sont conservés. La syntaxe propre à HackMD, comme les séparateurs de diapositives ou les contenus intégrés, apparaît en texte brut.

## Questions

::faq{json-ld}
---
items:
  - q: markoto est-il gratuit ?
    a: Oui. markoto.app propose un forfait gratuit, avec l'export PDF et sans limite du nombre de personnes qui modifient un document par son lien ; un espace de travail gratuit accueille jusqu'à 3 personnes. Les forfaits payants (Pro pour une personne, Team et Business par place pour un espace de travail) relèvent les limites. L'auto-hébergement est gratuit lui aussi.
  - q: markoto a-t-il un mode diaporama comme HackMD ?
    a: Non. markoto produit des documents paginés et des PDF, pas des diaporamas.
  - q: markoto peut-il se synchroniser avec GitHub ?
    a: Non. Vous pouvez télécharger n'importe quel document sous forme de fichier Markdown et faire le commit vous-même, mais il n'y a pas de synchronisation automatique.
  - q: markoto est-il open source ?
    a: markoto est source-available sous la Functional Source License (FSL-1.1). Chaque version passe sous Apache-2.0 deux ans après sa publication. Ce n'est pas, aujourd'hui, une licence open source approuvée par l'OSI.
  - q: Faut-il un compte ?
    a: Non. Vous pouvez écrire et partager un document sans vous connecter. Avec un compte, les documents vous appartiennent, et vous pouvez utiliser les espaces de travail et l'assistant IA.
---
::

::cta{title="Essayez markoto avec l'une de vos notes HackMD." secondary-label="Tous les comparatifs" secondary-to="/fr/compare"}
Collez le Markdown dans un nouveau document et voyez-le sous forme de pages. Gratuit sur markoto.app, sans inscription.
::

<!-- Sources for our own periodic fact checks (content/compare/hackmd.yml), not shown on the page:
::compare-sources{competitor="hackmd"}
::
-->

::compare-note{competitor="hackmd"}
::
