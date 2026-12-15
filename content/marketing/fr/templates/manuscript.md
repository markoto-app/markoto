---
title: Modèle de manuscrit de roman en Markdown
description: Modèle de manuscrit en Markdown pour un roman ou un recueil de nouvelles. Page de titre, épigraphe, chapitres sur de nouvelles pages, changements de scène, PDF.
keywords:
  - modèle manuscrit roman
  - présentation manuscrit roman
  - logiciel écriture roman
  - écrire un roman en markdown
  - manuscrit roman pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de manuscrit de roman"
updated: '2026-12-14'
reviewed: true
---

# Modèle de manuscrit de roman en Markdown

La présentation d'un manuscrit obéit à quelques règles qui comptent et à beaucoup d'autres qui ne comptent pas. Ce modèle suit les premières : une page de titre, des chapitres qui commencent sur une nouvelle page, une séparation entre les scènes et le titre du livre en titre courant, en haut des pages. Vous écrivez l'histoire en Markdown brut, et le thème **Livre (fiction)** se charge de la mise en page.

Voici le début d'un roman inventé pour l'exemple. Modifiez-le, et les pages suivent.

::try-it{theme="manuscript" height="760"}
---
source: |
  # La Route du sel

  > La route se souvient de chaque pied qui l'a quittée.
  >
  > Vieux proverbe

  # La fille du passeur

  Mara compta deux fois les lampes de l'autre rive avant de s'autoriser à croire qu'il en manquait une.

  « Père, dit-elle. La lumière du palefrenier est éteinte. »

  Il ne leva pas les yeux de la corde qu'il réparait. « Alors le palefrenier dort. »

  * * *

  À minuit, tout le village le savait. Au matin, on avait pris le bac.

  # Ce que l'eau a gardé

  Le fleuve rendit la barque le neuvième jour, vide, un seul manteau plié sur le banc.
---
::

::page-shots{caption="La première page du modèle de manuscrit : la page de titre, avec le titre, le sous-titre et l'auteur."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Page de titre du modèle de manuscrit, avec un titre de livre, le sous-titre A novel et un nom d'auteur.
---
::

::cta{title="Commencez votre manuscrit avec ce modèle." label="Utiliser ce modèle" template="manuscript" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Manuscrit de roman sélectionné : le texte et le thème Livre (fiction), réunis. Il démarre avec une page de titre, une épigraphe facultative et deux chapitres.
::

## Ce qu'il contient

- **Page de titre.** Le titre, le sous-titre (« A novel ») et l'auteur, à renseigner sous **Page de couverture**, dans le thème du document. Le titre du livre figure aussi en titre courant, en haut des pages.
- **Épigraphe.** Une citation facultative, seule sur sa page, avec sa source dans un paragraphe à part.
- **Chapitres.** Chaque chapitre est un titre de premier niveau, sans numéro. La mise en page numérote les chapitres, fait commencer chacun sur une nouvelle page et compose ses premiers mots en petites capitales. Ajoutez `[[toc]]` là où le livre a besoin d'une table des matières.
- **Changements de scène.** À l'intérieur d'un chapitre, une ligne `* * *` ou `---` devient trois astérisques espacés, et le paragraphe suivant commence sans alinéa.
- **Consignes.** Sous chaque titre, une courte note explique comment ouvrir un chapitre, comment le terminer et comment présenter les dialogues. Ce sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page.

## Écrire le livre dans markoto

- **Déplacer des chapitres.** Demandez à l'IA de permuter deux chapitres : elle déplace chacun avec toutes ses scènes, en une seule modification que vous pouvez annuler.
- **Nombre de mots et de pages.** La barre d'état affiche le nombre de mots du document et, dans l'aperçu, le nombre de pages.
- **Chaque version conservée.** Chaque modification est enregistrée, et vous pouvez restaurer un état antérieur. Avec le forfait gratuit de markoto.app, l'historique remonte à 30 jours ; une instance auto-hébergée n'a pas de limite.
- **Un fichier qui vous appartient.** Le texte est un fichier Markdown que vous pouvez télécharger quand vous voulez.

## Ce qu'il ne fait pas

Ici, un manuscrit est un seul document. Il n'y a pas de dossier de manuscrit qui assemble des fichiers de chapitres en un livre, ni de tableau de liège, ni d'objectifs d'écriture. markoto produit un PDF, un fichier Markdown et, si vous le souhaitez, une page web publiée. Pour une comparaison plus détaillée avec un logiciel d'écriture de roman spécialisé, voir [markoto face à Scrivener](/fr/compare/scrivener).

## Questions

::faq{json-ld}
---
items:
  - q: Chaque chapitre commence-t-il sur une nouvelle page ?
    a: Oui. Le thème Livre (fiction) fait commencer chaque titre de premier niveau sur une nouvelle page, le numérote et compose ses premiers mots en petites capitales.
  - q: Comment marquer un changement de scène ?
    a: Placez une ligne * * * ou --- entre les scènes. Le thème compose trois astérisques espacés et commence le paragraphe suivant sans alinéa.
  - q: Puis-je garder chaque chapitre dans son propre fichier ?
    a: Pas pour en faire un seul livre. Un manuscrit est un document unique, dont les chapitres sont des titres. Vous pouvez conserver les chapitres dans des documents distincts, rangés dans un dossier, mais markoto ne les réunit pas en un seul PDF.
  - q: Mes bêta-lecteurs peuvent-ils commenter un chapitre ?
    a: Oui. Toute personne autorisée à modifier le document peut commenter un passage, répondre et résoudre les fils. Un lien en lecture seule permet de lire, pas de commenter.
---
::

::cta{title="Écrivez le livre. Les pages se font toutes seules." label="Utiliser ce modèle" template="manuscript"}
Gratuit sur markoto.app, sans inscription.
::
