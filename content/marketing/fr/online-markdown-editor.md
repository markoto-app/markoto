---
title: Éditeur Markdown en ligne, gratuit, avec aperçu
description: Éditeur Markdown en ligne, gratuit et sans inscription. Aperçu en pages pendant la frappe, partage par lien, édition à plusieurs, export .md ou PDF.
keywords:
  - éditeur markdown en ligne
  - éditeur markdown
  - markdown editor
  - markdown viewer
  - éditeur markdown en ligne gratuit
  - éditeur markdown avec aperçu
  - éditeur de texte en ligne
# Menu label once reviewed (group + order come from the English page).
navLabel: "Éditeur Markdown en ligne"
updated: '2026-12-14'
reviewed: true
---

# Un éditeur Markdown en ligne avec aperçu en pages

Vous tapez du Markdown et, juste à côté, l'aperçu affiche le texte en pages, telles qu'elles sortiront à l'impression. L'éditeur fonctionne dans votre navigateur, sans compte. Essayez ici :

::try-it{theme="modern"}
---
source: |
  # Compte rendu de réunion

  **Date :** 4 novembre · **Présents :** Maya, Sam

  ## Décisions

  1. La bêta sort ==lundi==.
  2. L'ancien export est conservé pour une version de plus.

  ## Actions à mener

  - [ ] Maya : rédiger les notes de version
  - [ ] Sam : vérifier le PDF au format Letter
  - [x] Réserver la salle

  | Sujet   | Responsable | Échéance |
  |:--------|:------------|:---------|
  | Bêta    | Maya        | lundi    |
  | Tarifs  | Sam         | vendredi |
---
::

Pour conserver le texte, **Ouvrir comme document** en fait un vrai document, avec son propre lien. L'éditeur complet y ajoute une barre de mise en forme, des menus, des thèmes, des commentaires et un historique.

## Ce que vous pouvez faire sans compte

Sur markoto.app, vous commencez à écrire tout de suite. Sans compte, vous pouvez :

- créer des documents et les modifier avec l'éditeur complet ;
- partager le lien : toute personne qui le reçoit peut lire et modifier, en direct ;
- importer des fichiers et télécharger le Markdown ou un PDF.

Un document créé sans compte est supprimé après 30 jours sans modification. La première fois, markoto vous demande d'accepter les conditions d'utilisation et effectue une brève vérification anti-robots dans votre navigateur.

Un compte gratuit y ajoute des documents qui vous appartiennent et restent privés tant que vous ne les partagez pas, des liens en lecture seule ou protégés par mot de passe, des espaces de travail pour une équipe, le téléversement d'images et l'assistant IA. La [page des tarifs](/fr/pricing) précise les limites.

## Un aperçu en pages, pas une page web

La plupart des éditeurs Markdown en ligne, qu'ils se présentent comme « Markdown editor » ou « Markdown viewer », affichent une longue page web. markoto affiche des pages A4 ou Letter avec marges, en-têtes, pieds de page et numéros de page : vous voyez où un tableau se coupe et où tombe un titre avant d'imprimer. Le PDF reprend la même mise en page.

::tour-clip{scene="write"}
::

## Plus que le Markdown de base

Outre CommonMark et GitHub Markdown (tableaux, listes de tâches, notes de bas de page, encarts), l'éditeur affiche les formules LaTeX, les diagrammes Mermaid, le code avec coloration syntaxique, une table des matières et les sauts de page. Si la syntaxe vous échappe, le menu **Insérer** ajoute chacun de ces éléments à votre place. L'[aide-mémoire Markdown](/fr/markdown-cheat-sheet) montre chaque exemple à côté de son résultat.

::flow-strip{id="rich-content" frames="20" caption="Un bloc de code, un encart, une formule et un diagramme Mermaid, affichés pendant la frappe."}
::

## Partager un lien

Chaque document a son propre lien. Copiez-le depuis la fenêtre de partage et envoyez-le : la personne qui l'ouvre voit vos modifications pendant que vous tapez. Le propriétaire peut passer le lien en lecture seule ou le protéger par un mot de passe, et la fenêtre affiche aussi le lien sous forme de QR code. Les détails sont dans la [documentation sur le partage](/docs/sharing) (en anglais).

::flow-strip{id="quick-share" frames="13" caption="La fenêtre de partage, avec le lien du document en haut et le mode d'accès en dessous."}
::

## Votre texte reste du Markdown

Le document est du Markdown en texte brut, et **Fichier › Exporter › Markdown** le télécharge sous forme de fichier `.md`. Le thème et les réglages du document sont rangés dans un court bloc frontmatter en tête de fichier, que les autres outils ignorent et que markoto relit à l'import. **Fichier › Importer** ouvre les fichiers `.md` et convertit en Markdown les fichiers Word, PDF, PowerPoint, Excel, HTML et EPUB.

## Limites

- **Pas de mode hors ligne.** L'éditeur a besoin d'une connexion pour ouvrir un document. Une courte coupure pendant la frappe ne pose pas de problème : vos modifications se synchronisent à votre retour.
- **Vous modifiez la source.** La partie gauche est du texte Markdown avec une barre d'outils, pas un traitement de texte. L'aperçu n'est pas modifiable.
- **Pas d'application de bureau.** markoto fonctionne dans le navigateur, sur ordinateur comme sur téléphone.

Vous comparez plusieurs éditeurs ? Voyez markoto face à [HackMD](/fr/compare/hackmd) et [HedgeDoc](/fr/compare/hedgedoc).

## Questions

::faq{json-ld}
---
items:
  - q: L'éditeur Markdown en ligne est-il gratuit ?
    a: Oui. Écrire, partager et exporter sont gratuits sur markoto.app, avec ou sans compte.
  - q: Faut-il s'inscrire ?
    a: Non. Vous pouvez créer et partager des documents sans compte. Ils sont supprimés après 30 jours sans modification. Avec un compte gratuit, vos documents sont conservés et restent privés tant que vous ne les partagez pas.
  - q: Mon texte est-il enregistré ?
    a: L'exemple de cette page n'est pas enregistré. Un document, lui, est enregistré sur le serveur pendant que vous tapez, et chaque modification est conservée dans son historique.
  - q: Plusieurs personnes peuvent-elles modifier en même temps ?
    a: Oui. Toutes les personnes qui ouvrent le lien voient en direct les curseurs et les modifications des autres, sans compte.
  - q: Puis-je télécharger mon document ?
    a: Oui, en fichier Markdown ou en PDF, depuis le menu Fichier.
  - q: L'éditeur fonctionne-t-il sur téléphone ?
    a: Oui. Sur téléphone, l'éditeur bascule entre l'écriture et l'aperçu en pages.
---
::

::cta{title="Commencez à écrire dans votre navigateur." secondary-label="Lire la documentation (en anglais)" secondary-to="/docs/getting-started/quick-share"}
Un nouveau document s'ouvre en quelques secondes. Sans inscription.
::
