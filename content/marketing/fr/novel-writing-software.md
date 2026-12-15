---
title: Logiciel d'écriture de roman dans le navigateur
description: Logiciel d'écriture de roman en ligne. Chapitres sur de nouvelles pages, commentaires des lecteurs, PDF fidèle à l'aperçu, IA qui n'agit qu'à la demande.
keywords:
  - logiciel écriture roman
  - logiciel d'écriture de roman
  - écrire un roman en ligne
  - logiciel pour écrire un livre
  - partager un manuscrit avec des bêta-lecteurs
# Menu label once reviewed (group + order come from the English page).
navLabel: "Écriture de roman"
updated: '2026-12-14'
reviewed: true
---

# Un logiciel d'écriture de roman qui tourne dans le navigateur

Vous écrivez votre livre en texte brut, en Markdown. markoto le met en pages de manuscrit pendant que vous tapez, permet à vos lecteurs de commenter précisément les passages concernés, et vous donne un PDF identique à l'aperçu. Si vous voulez un coup de main, un assistant IA peut resserrer un paragraphe ou répondre à une question sur vos notes. Il le fait quand vous le demandez, et chacune de ses modifications peut être annulée.

::tour-clip{scene="write"}
::

## Un manuscrit, pas une page web

Le modèle **Manuscrit de roman** compose le livre comme on compose un manuscrit : une page de titre avec le titre et votre nom, une épigraphe facultative seule sur sa page, et des chapitres qui commencent chacun sur une nouvelle page, numérotés par la mise en page. Un chapitre est un titre : il n'y a rien à renuméroter quand vous en déplacez un. Un changement de scène est une ligne `* * *` ; la mise en page la compose en trois astérisques espacés et commence le paragraphe suivant sans alinéa.

::page-shots{caption="La page de titre du modèle de manuscrit."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Page de titre du modèle de manuscrit, avec le titre du livre, le sous-titre A novel et un nom d'auteur.
---
::

La barre d'état affiche votre nombre de mots pendant que vous écrivez et, dans l'aperçu, le nombre de pages. Les polices, les marges et le titre courant se règlent dans le thème du document si vous souhaitez une autre présentation. Pour le détail, voir le [modèle de manuscrit de roman](/fr/templates/manuscript).

::cta{title="Commencez un manuscrit." label="Utiliser ce modèle" template="manuscript" secondary-label="Lire la documentation (en anglais)" secondary-to="/docs/getting-started/templates"}
Ouvre la fenêtre de création de document avec le modèle Manuscrit de roman sélectionné. Gratuit sur markoto.app, sans inscription.
::

## Partager des chapitres et recueillir des commentaires

Envoyez le lien, et vos lecteurs voient le document dans leur navigateur : rien à installer, pas de compte pour lire. Un lecteur commente un passage, vous répondez, et une fois le point réglé, vous résolvez le fil. Les commentaires restent attachés à leurs mots pendant que vous réécrivez autour.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un commentaire se pose sur le passage qu'il concerne, souligné en jaune.
  - Une réponse apparaît en dessous dès qu'elle est envoyée.
---
::

Quelques points à connaître avant d'envoyer le lien :

- **Pour commenter, il faut le droit de modifier.** Un lien en lecture seule permet de lire, pas de commenter. Un lien avec droit de modification permet de commenter, mais aussi de changer le texte ; l'historique vous montre chaque modification et permet de restaurer un état antérieur.
- **Un mot de passe** peut protéger le lien : seules les personnes à qui vous le donnez peuvent alors ouvrir le document.
- **Aucun compte n'est nécessaire pour lire.** Les lecteurs qui veulent commenter ouvrent eux aussi le lien dans leur navigateur.

## Un PDF identique à l'aperçu

**Fichier › Exporter › PDF** télécharge les pages que vous avez vues dans l'aperçu, avec la page de titre, les chapitres sur de nouvelles pages et le titre courant. Envoyez-le à un lecteur qui préfère le papier, ou imprimez-le. Le PDF est produit sur notre serveur à partir du document enregistré : la première fois, il faut donc compter quelques secondes.

::flow-strip{id="polished-pdf" frames="07" caption="Un PDF téléchargé : la couverture et la première page de texte, telles qu'elles apparaissaient dans l'aperçu."}
::

## L'IA comme relectrice, pas comme prête-plume

L'assistant se trouve dans une barre de prompt, au bas du document. Il travaille sur votre texte quand vous le lui demandez, aux endroits que vous lui indiquez.

- **Réécrire un passage.** Sélectionnez un paragraphe et dites ce que vous voulez : plus court, plus calme, moins de répétitions. La sélection est remplacée sur place, et les paragraphes voisins ne sont pas touchés.
- **Poser une question sur un passage, en commentaire.** Mentionnez `@markoto` dans un commentaire sur une phrase, et il répond dans le fil : ce paragraphe sonne-t-il comme le personnage du chapitre 2, que suppose cette phrase de la part du lecteur ?
- **Modifier plusieurs chapitres d'un coup.** Traduire les chapitres 2 à 5, ou changer de registre d'un bout à l'autre. Il essaie la modification sur un échantillon, vous indique combien de sections il va toucher et combien de temps cela prendra, puis les traite une à une pendant que vous continuez à écrire. Vous pouvez interrompre l'opération, et l'annuler en entier.
- **Vérifier ce qui a été écrit.** Chaque modification de l'IA apparaît dans l'onglet Activité, avec un diff et un bouton Restaurer.

::flow-strip{id="rewrite-a-selection-with-the-ai" frames="07" caption="Le paragraphe verbeux est devenu une seule phrase courte, sur place."}
::

L'IA n'écrit pas un livre de sa propre initiative à partir d'un prompt, et ne modifie jamais rien sans que vous le demandiez. Servez-vous-en aussi peu ou autant que vous voulez ; le chat peut aussi fonctionner avec votre propre fournisseur d'IA (Réglages › Fournisseur d'IA), et sans aucune IA, l'éditeur fonctionne de la même manière.

## Une aide pour la documentation

Des notes, des entretiens, une source historique : téléversez-les dans l'onglet **Connaissances** d'un espace de travail (PDF, Word, diapositives, feuilles de calcul, HTML, Markdown et texte brut). markoto les lit et les indexe par le sens et par les mots exacts. Quand vous posez à l'IA une question à leur sujet, elle cherche d'abord dans vos fichiers et répond à partir de ce qu'elle y trouve, au lieu de partir de rien.

::flow-strip{id="knowledge-grounded-ai" frames="20" caption="L'IA répond à partir d'un fichier téléversé et cite les faits que seul ce fichier contient."}
::

Elle peut aussi chercher sur le web et lire une page dont vous donnez le lien, et elle indique d'où vient la réponse. Avec le forfait gratuit de markoto.app, le stockage de connaissances est réduit (une poignée de fichiers) ; sur une instance auto-hébergée, il a la taille que fixe l'exploitant.

## Garder chaque version

Chaque modification est enregistrée, quel qu'en soit l'auteur. Remettez le livre dans l'état où il était hier, ou comparez ce qu'un lecteur a changé. Avec le forfait gratuit de markoto.app, l'historique remonte à 30 jours ; une instance auto-hébergée n'a pas de limite. Le texte est un fichier Markdown que vous pouvez télécharger à tout moment, et vous pouvez importer un manuscrit que vous avez déjà dans Word (Fichier › Importer).

## Là où markoto s'arrête

- **Un manuscrit est un seul document.** Les chapitres en sont les titres. Vous pouvez garder des brouillons de chapitres dans des documents distincts, rangés dans un dossier, mais markoto ne les assemble pas en un livre.
- **Ni tableau de liège, ni classeur, ni objectifs d'écriture.** Il n'y a pas de fiches, pas de dossier de recherches à côté du texte et pas d'objectif quotidien de mots. La barre d'état compte les mots.
- **La sortie est un PDF, un fichier Markdown ou une page web publiée.** Pour un livre composé en vue de l'impression, il vous faudra un outil de mise en page une fois l'écriture terminée.
- **Les images nécessitent un compte.** Sans compte, vous ne pouvez pas téléverser d'images dans un document.

Pour une comparaison plus détaillée, voir [markoto face à Scrivener](/fr/compare/scrivener).

## Privé par défaut, hébergé dans l'UE

Avec un compte, vos documents restent privés tant que vous ne les partagez pas. markoto.app est hébergé dans l'UE et exploité par une entreprise suisse ; les documents sont stockés en France. L'IA fait appel à des fournisseurs établis dans l'UE et ne leur envoie rien tant que vous n'utilisez pas une fonctionnalité d'IA. Les détails figurent sur la [page consacrée à l'hébergement dans l'UE](/fr/eu-markdown-editor).

## Questions

::faq{json-ld}
---
items:
  - q: Puis-je écrire un roman entier dans markoto ?
    a: Oui. Un manuscrit est un document Markdown unique dont les chapitres sont des titres, mis en pages de manuscrit, avec une page de titre et des chapitres qui commencent sur de nouvelles pages. Chaque modification est conservée dans l'historique.
  - q: Mes bêta-lecteurs peuvent-ils commenter mes chapitres ?
    a: Oui. Toute personne autorisée à modifier le document peut commenter un passage, répondre et résoudre les fils. Un lien en lecture seule ne permet pas de commenter. Comme le droit de modifier permet aussi de changer le texte, l'historique vous permet de voir et d'annuler ce qui a été modifié.
  - q: L'IA va-t-elle écrire mon livre ?
    a: Seulement si vous lui demandez d'écrire quelque chose. Elle travaille sur votre texte quand vous la sollicitez ou la mentionnez dans un commentaire, par exemple pour réécrire un paragraphe, répondre à une question sur un passage ou traduire des chapitres. Chaque modification est enregistrée et peut être annulée, et vous pouvez utiliser markoto sans aucune IA.
  - q: Puis-je téléverser ma documentation et poser des questions à son sujet ?
    a: Oui, dans un espace de travail. Téléversez des fichiers dans son onglet Connaissances, et l'IA répond à partir de ces fichiers quand vous l'interrogez. Le forfait gratuit de markoto.app autorise quelques fichiers ; une instance auto-hébergée en autorise davantage.
  - q: Puis-je sortir mon manuscrit de markoto ?
    a: Oui. Téléchargez le texte en fichier Markdown à tout moment, ou exportez le PDF mis en pages.
  - q: Où mon manuscrit est-il stocké ?
    a: markoto.app est hébergé dans l'UE (les documents sont stockés en France) et exploité par une entreprise suisse. Vous pouvez aussi faire tourner markoto sur votre propre serveur.
---
::

::cta{title="Écrivez le livre. Les pages se font toutes seules." secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Gratuit sur markoto.app, sans inscription pour commencer.
::
