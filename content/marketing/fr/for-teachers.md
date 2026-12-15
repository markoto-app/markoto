---
title: Créer des fiches d'exercices et supports de cours
description: Créez fiches d'exercices, polycopiés et notes de cours en Markdown. Imprimez le PDF, partagez un lien ou publiez une page web. Traduction par l'IA.
keywords:
  - créer fiche d'exercices
  - créer des supports de cours
  - polycopié de cours pdf
  - outil pour enseignants markdown
  - notes de cours pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Enseignants et formateurs"
updated: '2026-12-14'
reviewed: true
---

# Fiches d'exercices et supports de cours pour enseignants et formateurs

Un support de cours se réécrit à chaque rentrée : de nouveaux chiffres, une nouvelle classe, une autre langue. Dans markoto, vous l'écrivez en texte brut, la mise en page se fait toute seule, et le résultat part sous forme de PDF à imprimer, de lien, ou de page web que les élèves ouvrent sur leur téléphone. Pour reprendre le document de l'an dernier, vous le dupliquez au lieu de refaire sa mise en forme.

::tour-clip{scene="rich"}
::

## Ce que vous pouvez mettre sur une page

- **Du texte, des listes et des tableaux.** Des listes de tâches (`- [ ]`) pour les cases à cocher, des tableaux pour les grilles à compléter et les corrigés.
- **Des formules** en syntaxe LaTeX, affichées sur la page, et **des diagrammes** dessinés à partir de quelques lignes de texte (diagrammes de flux, frises chronologiques, cartes mentales).
- **Du code** avec coloration syntaxique, pour les cours de programmation et d'informatique.
- **Des encarts** (astuce, note, avertissement) pour les indications et les erreurs fréquentes.
- **Des images**, avec un compte.
- **Des sauts de page** là où vous les voulez, ainsi qu'un en-tête et un pied de page avec le titre, la date et les numéros de page.

L'aperçu affiche les pages imprimées pendant que vous tapez : vous voyez où la fiche se termine avant de l'imprimer. Pour le détail, voir la [référence Markdown](/docs/writing/markdown-reference) (en anglais).

## Partir d'un modèle

Le modèle **Notes de cours** contient des objectifs d'apprentissage, des définitions, un exemple corrigé, un encadré de théorème, un résumé et des exercices à plusieurs questions (a), (b), (c). Supprimez ce dont vous n'avez pas besoin, et il devient un polycopié. Le **One-pager** est une feuille unique avec un argumentaire, des chiffres clés et des prochaines étapes, et les **Notes de réunion** conviennent à une réunion d'équipe pédagogique. Le modèle **Essai APA** est destiné aux étudiants qui rédigent un travail.

Il n'existe pas de modèle de fiche d'exercices à proprement parler. Créez-en une, puis conservez-la : avec un compte, vous pouvez enregistrer sa présentation comme préréglage et dupliquer une fiche terminée pour commencer la suivante.

::cta{title="Partez des notes de cours." label="Utiliser ce modèle" template="lecture-notes" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Notes de cours sélectionné. Gratuit sur markoto.app, sans inscription.
::

## Imprimer, partager un lien, publier

**En PDF.** **Fichier › Exporter › PDF** télécharge les pages que vous avez vues, en A4 ou en Letter. Imprimez-le ou joignez-le à un message.

**Par lien.** Partagez le document en lecture seule : les élèves l'ouvrent dans leur navigateur et le lisent, sans compte et sans éditeur. Un mot de passe peut protéger le lien.

**En page web.** La publication place un instantané du support à sa propre adresse. Il se lit bien sur un téléphone, et toute personne qui connaît l'adresse peut le lire sans compte. Modifiez le support, cliquez sur **Mettre à jour la page**, et la même adresse affiche la nouvelle version. La publication est incluse dans tous les forfaits.

::flow-strip{id="publish-a-document-as-a-web-page" frames="05,06"}
---
captions:
  - Le support publié à sa propre adresse.
  - Un élève ouvre l'adresse, sans compte et sans éditeur.
---
::

## Traduire tout un support

Vous enseignez à une classe plurilingue, ou votre cours est donné en deux langues ? Demandez à l'IA, dans la barre de prompt, de traduire des chapitres ou des sections dans une autre langue. Elle commence par un essai sur un échantillon, vous indique combien de sections elle va modifier et combien de temps cela prendra, puis les traite une à une pendant que vous continuez à écrire. Le code, les formules et les adresses des liens restent tels quels, et vous pouvez annuler toute l'opération en une seule fois.

::flow-strip{id="translate-many-sections-with-ai" frames="09,15"}
---
captions:
  - Les chapitres sont traduits, le code et l'introduction restent intacts.
  - L'opération est annulée en entier, et le texte d'origine est revenu.
---
::

Sur markoto.app, le forfait gratuit comprend un petit quota mensuel d'IA et quelques traductions par jour ; vous pouvez aussi connecter votre propre fournisseur d'IA. Relisez le résultat avant de le remettre aux élèves : l'IA traduit bien, mais c'est à l'enseignant de lire le texte final. La même barre de prompt peut aussi réécrire un paragraphe sélectionné pour un public plus jeune ou plus âgé.

## Travailler avec un collègue

Partagez le document avec un collègue : vous y écrivez tous les deux en même temps, avec des commentaires sur des phrases précises et un historique de chaque modification. Un espace de travail offre à une équipe pédagogique un lieu commun pour ses documents et ses dossiers ; sur markoto.app, le forfait gratuit autorise jusqu'à 3 membres par espace de travail, et une instance auto-hébergée n'a pas cette limite.

## Ce que markoto ne fait pas

- **Ni quiz ni correction automatique.** Les exercices sont du texte sur une page ; il n'y a pas de vérification des réponses, de carnet de notes ni de comptes élèves.
- **Pas de mode diaporama.** Un support de cours est un document, pas une présentation.
- **Pas d'intégration à un ENT ou à une plateforme pédagogique (LMS).** Partagez un lien ou un PDF là où vos élèves se trouvent déjà.
- **Les images nécessitent un compte.** Sans compte, vous ne pouvez pas téléverser d'images dans un document.

## Hébergé dans l'UE, exploité par une entreprise suisse

Les élèves lisent un support sans compte, et aucun cookie de pistage n'est déposé. markoto.app est hébergé dans l'UE et exploité par une entreprise suisse ; les documents sont stockés en France. La [page sur l'hébergement dans l'UE](/fr/eu-markdown-editor) indique où vont les données. Un établissement peut aussi faire tourner markoto sur son propre serveur ([auto-hébergement](/fr/self-hosted-markdown-editor)).

## Questions

::faq{json-ld}
---
items:
  - q: Les élèves peuvent-ils ouvrir un support sans compte ?
    a: Oui. Partagez-le en lecture seule ou publiez-le en page web, et les élèves le lisent dans leur navigateur, sans compte.
  - q: Puis-je imprimer une fiche d'exercices ?
    a: Oui. Téléchargez le PDF avec Fichier › Exporter › PDF, en A4 ou en Letter. Il contient les mêmes pages que l'aperçu.
  - q: Puis-je écrire des formules ?
    a: Oui. Les formules en ligne et en bloc, écrites en syntaxe LaTeX, s'affichent sur la page, dans l'aperçu comme dans le PDF.
  - q: L'IA peut-elle traduire mes supports ?
    a: Oui. Demandez-le dans la barre de prompt. Pour une grande partie d'un document, l'IA teste la modification sur un échantillon, affiche une estimation, puis traduit en arrière-plan, et vous pouvez annuler toute l'opération. Relisez le résultat avant de l'utiliser avec vos élèves.
  - q: Existe-t-il un quiz corrigé automatiquement ?
    a: Non. markoto produit des documents. Les exercices sont du texte, et les réponses ne sont pas vérifiées.
  - q: Est-ce gratuit ?
    a: Oui. Écrire, partager, publier et exporter en PDF sont gratuits sur markoto.app, sans inscription pour commencer. Les fonctionnalités d'IA nécessitent un compte et fonctionnent avec un petit quota mensuel, ou avec votre propre fournisseur d'IA.
---
::

::cta{title="Écrivez une fois. Imprimez, partagez, traduisez." secondary-label="Lire la documentation (en anglais)" secondary-to="/docs/getting-started/quick-share"}
Gratuit sur markoto.app, sans inscription pour commencer.
::
