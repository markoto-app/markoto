---
title: 'markoto vs Obsidian : notes ou document partagé ?'
description: 'markoto et Obsidian côte à côte : fichiers locaux ou navigateur, Sync et Publish, coédition en direct, export PDF, plugins et prix. Faits vérifiés à la source.'
keywords:
  - markoto vs obsidian
  - alternative obsidian
  - alternative à obsidian
  - obsidian collaboration
  - alternative obsidian publish
  - obsidian collaboration en temps réel
# The French hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Obsidian
navOrder: 50
updated: '2026-12-14'
reviewed: true
---

# markoto vs Obsidian

Dans les deux, on écrit en Markdown, mais ils répondent à des besoins différents.

**Obsidian** est une base de connaissances personnelle. Vos notes sont de simples fichiers Markdown sur votre propre appareil, liés les uns aux autres et utilisables hors ligne. Des milliers de plugins et de thèmes de la communauté permettent d'y modifier presque tout. Obsidian Sync et Obsidian Publish sont des options payantes pour synchroniser entre appareils et mettre des notes sur un site web.

**markoto** est fait pour les documents que plusieurs personnes écrivent ensemble et qui finissent en pages : rapports, articles, propositions, supports de cours. Il fonctionne dans le navigateur, on y modifie le même texte en même temps, et l'aperçu affiche des pages imprimées auxquelles le PDF est identique.

Beaucoup de gens utilisent les deux : Obsidian pour leurs propres notes, markoto quand une note devient un document que quelqu'un d'autre doit lire, modifier ou imprimer.

## Comparatif des fonctionnalités

::compare-facts{competitor="obsidian"}
::

## Là où Obsidian fait mieux

- **Vos fichiers, sur votre appareil.** Obsidian garde les notes sous forme de simples fichiers Markdown dans un dossier qui vous appartient. Vous pouvez les sauvegarder, les mettre dans Git ou les ouvrir dans n'importe quel éditeur. markoto stocke les documents sur un serveur ; pour obtenir un fichier, vous téléchargez le Markdown.
- **Hors ligne.** Obsidian fonctionne sans connexion sur ordinateur et sur mobile. markoto en a besoin ; il ne conserve que les modifications faites pendant une courte coupure.
- **Canvas et plugins locaux.** Obsidian propose Canvas pour les tableaux libres et des milliers de plugins communautaires. markoto inclut les `[[wikiliens]]` d'espace, les rétroliens et un graphe local et d'espace, mais n'a ni Canvas ni système de plugins.
- **Plugins.** Des milliers de plugins et de thèmes de la communauté ajoutent des tâches, des calendriers, la répétition espacée, d'autres formats d'export et bien plus encore. markoto n'a pas de système de plugins ; vous changez l'apparence d'un document avec des thèmes et du CSS personnalisé.
- **Synchronisation chiffrée de bout en bout.** Obsidian Sync chiffre votre coffre de bout en bout, et vous pouvez choisir une région à Francfort. markoto est chiffré en transit et au repos, mais ses serveurs peuvent lire les documents.
- **Gratuit pour tout usage, bien que propriétaire.** L'application Obsidian ne coûte rien, y compris pour le travail ; la licence commerciale est facultative.

## Là où markoto fait mieux

- **Coédition en direct.** Plusieurs personnes tapent dans le même document en même temps et voient les curseurs des autres. Les coffres partagés d'Obsidian synchronisent les fichiers entre 20 personnes au maximum et fusionnent les changements ; Obsidian indique que la modification en direct d'un même fichier n'est pas encore prise en charge.
- **Rien à installer, pas besoin de compte pour participer.** Un document markoto s'ouvre dans n'importe quel navigateur. Toute personne disposant du lien peut le modifier, sans inscription, si le propriétaire l'autorise.
- **Pages et PDF.** markoto affiche des pages A4 ou Letter pendant que vous tapez, avec des thèmes d'impression, une page de couverture, des en-têtes, des pieds de page, des numéros de page et une table des matières avec numéros de page. L'export PDF intégré d'Obsidian règle le format de page et les marges ; les en-têtes, les pieds de page et les numéros de page demandent des plugins, et il n'exporte pas sur mobile.
- **Commentaires et historique pour tous les participants.** Des fils ancrés au texte, et chaque modification avec un diff et la possibilité de restaurer (jusqu'à 30 jours en arrière avec le forfait gratuit de markoto.app, sans limite en auto-hébergement). Obsidian conserve les versions des fichiers avec Sync (1 ou 12 mois).
- **Assistant IA.** L'assistant de markoto modifie le document, répond dans les commentaires et peut s'appuyer sur les fichiers téléversés dans un espace de travail. Il fonctionne avec votre propre fournisseur d'IA, ou avec un petit quota mensuel sur markoto.app.
- **Auto-hébergement.** markoto est source-available (code source consultable) et s'installe sur votre propre serveur avec Docker Compose. Obsidian Sync et Publish sont des services hébergés par Obsidian.

## Prix

Sur markoto.app, le forfait gratuit ne coûte rien, mais il a des limites (par exemple 30 jours d'historique et 3 membres par espace de travail) ; Pro les lève pour 9 euros ou francs suisses par mois (90 par an), et Team et Business coûtent 12 et 20 par mois et par place pour un espace de travail ([tarifs](/fr/pricing)). Les instances auto-hébergées n'ont pas de limites de forfait. L'application Obsidian est gratuite ; Sync coûte 4 $ par utilisateur et par mois en facturation annuelle (5 $ en facturation mensuelle), Sync Plus 8 $ (10 $ en facturation mensuelle), et Publish 8 $ par site et par mois en facturation annuelle (10 $ en facturation mensuelle). Prix vérifiés à la date indiquée ci-dessous.

## Lequel choisir

Choisissez **Obsidian** pour vos propres notes et votre base de connaissances, surtout si vous voulez des fichiers locaux, une utilisation hors ligne, des liens entre les notes ou des plugins.

Choisissez **markoto** quand plusieurs personnes écrivent un même document en même temps, quand le résultat doit être un PDF mis en page, ou quand les personnes avec qui vous travaillez ne devraient rien avoir à installer.

## Passer de l'un à l'autre

Les deux utilisent Markdown : une note se déplace donc par copier-coller, ou avec **Fichier › Importer** du fichier `.md` dans markoto. Les titres, les listes, les tableaux, les notes de bas de page, les formules entre signes dollar, les diagrammes Mermaid et les `[[liens wiki]]` sont conservés (les wikiliens relient les documents d'un espace et s'affichent en texte simple dans les PDF). Les inclusions propres à Obsidian (`![[note]]`) apparaissent en texte brut dans markoto. Les callouts comme `> [!NOTE]` s'affichent comme des encarts lorsqu'ils n'ont pas de titre personnalisé. Pour faire le chemin inverse, téléchargez le document en Markdown.

## Questions

::faq{json-ld}
---
items:
  - q: Plusieurs personnes peuvent-elles modifier une note Obsidian en même temps ?
    a: Pas en direct. Obsidian Sync peut partager un coffre avec 20 personnes au maximum et fusionne leurs changements, mais Obsidian précise que la coédition en direct d'un même fichier n'est pas encore prise en charge. markoto est conçu pour la coédition en direct.
  - q: markoto remplace-t-il Obsidian ?
    a: Pour des espaces collaboratifs, oui : markoto inclut les `[[wikiliens]]`, les rétroliens et un graphe local et d'espace avec la co-édition en direct et des PDF prêts à imprimer. Si vous avez besoin de fichiers locaux hors ligne, de Canvas ou de plugins, Obsidian reste préférable pour un coffre personnel.
  - q: Puis-je ouvrir mon coffre Obsidian dans markoto ?
    a: Pas en tant que coffre. Vous pouvez importer des fichiers Markdown un par un ou coller leur texte dans un document.
  - q: markoto est-il gratuit ?
    a: Oui. markoto.app propose un forfait gratuit, collaboration en direct et export PDF compris. Les forfaits payants (Pro pour une personne, Team et Business par place pour un espace de travail) relèvent les limites. L'auto-hébergement est gratuit lui aussi.
  - q: markoto est-il open source ?
    a: markoto est source-available sous la Functional Source License (FSL-1.1). Chaque version passe sous Apache-2.0 deux ans après sa publication. Obsidian est propriétaire.
---
::

::cta{title="Faites de l'une de vos notes un document partagé." secondary-label="Tous les comparatifs" secondary-to="/fr/compare"}
Collez le Markdown dans un nouveau document, envoyez le lien et voyez-le sous forme de pages. Sans inscription.
::

<!-- Sources for our own periodic fact checks (content/compare/obsidian.yml), not shown on the page:
::compare-sources{competitor="obsidian"}
::
-->

::compare-note{competitor="obsidian"}
::
