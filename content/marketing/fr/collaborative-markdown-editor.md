---
title: Éditeur Markdown collaboratif en temps réel
description: Écrivez du Markdown à plusieurs en temps réel. Curseurs en direct, fils de commentaires, historique avec diff et restauration, espaces de travail avec rôles.
keywords:
  - éditeur markdown collaboratif
  - markdown editor collaboratif
  - collaboration markdown en temps réel
  - édition collaborative markdown
  - éditeur markdown pour équipe
  - alternative google docs
# Menu label once reviewed (group + order come from the English page).
navLabel: "Édition collaborative"
updated: '2026-12-15'
reviewed: true
---

# Un éditeur Markdown collaboratif, en temps réel

Envoyez le lien d'un document : toutes les personnes qui l'ouvrent modifient le même texte en même temps. Vous voyez le curseur et le nom de chacun, les modifications arrivent à mesure qu'elles sont tapées, et il n'y a ni bouton Enregistrer ni conflit de fusion. Les commentaires, un historique complet et des espaces de travail avec rôles sont inclus.

::tour-clip{scene="collab"}
::

## Écrire en même temps

Deux personnes peuvent taper dans le même paragraphe sans écraser le texte de l'autre : markoto fusionne les modifications à mesure qu'elles arrivent. La barre du haut indique qui se trouve dans le document, et chaque personne a un curseur de sa propre couleur. Cela fonctionne aussi sans compte : un document anonyme peut être modifié par toute personne disposant de son lien.

::flow-strip{id="two-writers-one-document" frames="07,10"}
---
captions:
  - Un paragraphe tapé par une deuxième personne apparaît dans l'éditeur de la première. Les avatars en haut indiquent qui se trouve dans le document.
  - Un commentaire de la deuxième personne arrive dans la barre latérale, ancré à la ligne qu'il concerne.
---
::

## Discuter dans les commentaires

Sélectionnez un passage et ajoutez un commentaire. Le fil est ancré à ces mots et les suit quand le texte autour change. Les autres répondent en dessous ; dans un espace de travail, vous pouvez mentionner un membre avec `@`. Un fil résolu se range à part, mais reste lisible. Si l'assistant IA est configuré, écrire `@markoto` dans un commentaire lui demande de répondre ou d'effectuer la modification.

::flow-strip{id="have-a-discussion" frames="11,15"}
---
captions:
  - Une réponse apparaît sous le commentaire dès qu'elle est envoyée.
  - Les fils résolus passent dans une section à part, où ils restent lisibles.
---
::

## Chaque modification, avec son diff

L'onglet Activité liste chaque modification avec son auteur, sa date et le nombre de lignes modifiées. Ouvrez une entrée pour voir le diff. Les commentaires, les changements de titre et de thème et les modifications de l'IA figurent dans la même liste. **Restaurer** remet le document, pour tout le monde, dans l'état où il était juste avant une modification. La restauration figure elle aussi dans la liste : elle peut donc être annulée à son tour. Avec le forfait gratuit de markoto.app, l'onglet Activité remonte jusqu'à 30 jours en arrière ; les forfaits payants et les instances auto-hébergées n'ont pas de limite.

::flow-strip{id="see-what-changed-in-past-edits" frames="05" caption="Une entrée de l'onglet Activité, ouverte sur son diff : lignes ajoutées en vert, lignes supprimées en rouge."}
::

::flow-strip{id="restore-an-earlier-version" frames="09" caption="Après une restauration : le texte est revenu, et la restauration figure dans l'onglet Activité comme n'importe quelle autre modification."}
::

Pour aller plus loin, dans la documentation (en anglais) : [voir ce qui a changé](/docs/import-export/see-changes) et [restaurer une version antérieure](/docs/import-export/restore).

## Espaces de travail et rôles

Un espace de travail regroupe les documents d'une équipe. Vous invitez les personnes par e-mail, et elles rejoignent l'espace en acceptant l'invitation. Il existe trois rôles : les **administrateurs** gèrent les membres et l'espace, les **éditeurs** écrivent et commentent, les **lecteurs** lisent. Un espace de travail conserve toujours au moins un administrateur.

::flow-strip{id="roles-inside-a-workspace" frames="08" caption="La liste des membres : chaque personne a un rôle, qu'un administrateur modifie depuis la pastille à côté du nom."}
::

Les documents situés hors d'un espace de travail se partagent par lien. Le propriétaire choisit l'un des quatre modes : privé, modifiable par toute personne disposant du lien, lisible par toute personne disposant du lien, ou protégé par mot de passe. Voir la documentation sur le [partage](/docs/sharing) et sur les [espaces de travail](/docs/workspaces) (en anglais).

## Suggérer au lieu de modifier

Passez du mode **Modification** au mode **Suggestion**, et vos modifications apparaissent comme des propositions : les ajouts soulignés, les suppressions barrées. Les personnes qui modifient le document acceptent ou rejettent chacune d'elles, et chaque suggestion peut recevoir une courte discussion. Le propriétaire peut exiger des suggestions de tout le monde, par exemple quand un client ou un directeur de thèse relit un brouillon. Voir [suggérer et relire des modifications](/docs/collaborate/suggestions) (en anglais).

## L'IA, un collaborateur que l'on voit travailler

Quand l'assistant IA modifie un document, il le rejoint comme une personne de plus : son curseur et ses modifications apparaissent en direct chez tout le monde, dans le rouge de markoto, et ses modifications figurent dans l'historique comme celles des autres. Vous pouvez restaurer ce qu'il a changé. L'IA nécessite un compte ; sur markoto.app, elle fonctionne avec un petit quota mensuel ou avec [votre propre fournisseur d'IA](/docs/ai/provider).

## Ce que markoto ne fait pas

- **Pas de mode hors ligne.** Un document a besoin d'une connexion pour s'ouvrir. Une courte coupure pendant la frappe ne pose pas de problème : vos modifications se synchronisent à votre retour.
- **Du Markdown, pas un traitement de texte.** Tout le monde modifie la source Markdown ; l'aperçu paginé se trouve à côté.

## L'héberger pour votre équipe

markoto peut tourner sur votre propre serveur, avec une connexion par le fournisseur d'identité de votre entreprise. Voir [héberger markoto vous-même](/fr/self-hosted-markdown-editor).

Vous hésitez entre plusieurs outils, ou vous cherchez une alternative à Google Docs, à Framapad ou à CryptPad ? Voyez markoto face à [HackMD](/fr/compare/hackmd), [HedgeDoc](/fr/compare/hedgedoc) et [Google Docs](/fr/compare/google-docs). Les limites du forfait gratuit figurent sur la [page des tarifs](/fr/pricing).

## Questions

::faq{json-ld}
---
items:
  - q: La collaboration en temps réel est-elle gratuite ?
    a: Oui. La coédition en direct, les commentaires et l'historique font partie du forfait gratuit de markoto.app, et les documents anonymes peuvent être modifiés à plusieurs sans compte.
  - q: Combien de personnes peuvent modifier un document en même temps ?
    a: Le nombre de collaborateurs par document n'est pas limité. Toute personne disposant d'un lien de modification, ou ayant le rôle d'éditeur dans l'espace de travail, peut participer. Avec le forfait gratuit de markoto.app, un espace de travail accueille jusqu'à 3 personnes (membres et invitations en attente) ; les forfaits payants en autorisent davantage, et une instance auto-hébergée n'a pas cette limite.
  - q: Les collaborateurs ont-ils besoin d'un compte ?
    a: Pas pour un document partagé par un lien de modification ou de lecture. Pour rejoindre un espace de travail, il faut un compte associé à l'adresse e-mail invitée.
  - q: Puis-je voir qui a modifié quoi ?
    a: Oui. L'onglet Activité liste chaque modification avec son auteur et sa date, affiche le diff et peut remettre le document dans l'état où il était avant n'importe quelle modification (jusqu'à 30 jours en arrière avec le forfait gratuit de markoto.app).
  - q: Existe-t-il un mode suggestion ou un suivi des modifications ?
    a: Oui. En mode Suggestion, vos modifications apparaissent comme des propositions, et les personnes qui modifient le document acceptent ou rejettent chacune d'elles. Le propriétaire peut aussi demander que tout le monde suggère au lieu de modifier. L'historique conserve en outre chaque version : toute modification peut être relue et annulée après coup.
  - q: Pouvons-nous l'héberger nous-mêmes ?
    a: Oui. markoto s'installe sur un serveur Linux avec Docker Compose et un seul script, avec une connexion par votre propre fournisseur OpenID Connect.
---
::

::cta{title="Écrivez à plusieurs, dès maintenant." secondary-label="Lire la documentation (en anglais)" secondary-to="/docs/collaborate/live-collab"}
Créez un document et envoyez le lien. La personne qui vous rejoint n'a pas besoin de compte.
::
