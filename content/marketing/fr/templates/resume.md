---
title: Modèle de CV en Markdown, sur une seule page
description: Un modèle de CV en Markdown qui tient sur une page, avec mise en page d'impression. Modifiez-le en ligne, vérifiez la page dans l'aperçu et téléchargez le PDF.
keywords:
  - modèle cv markdown
  - cv en markdown
  - modèle de cv une page
  - cv markdown pdf
  - markdown resume template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de CV"
updated: '2026-12-14'
reviewed: true
---

# Un modèle de CV en Markdown, sur une seule page

Un CV écrit en Markdown est du texte brut : vous pouvez le ranger dans un dossier, le coller dans un e-mail ou le versionner. Ce qui lui manque d'habitude, c'est une page. Dans markoto, l'aperçu affiche le CV sur une page A4 pendant que vous tapez : vous voyez quand il déborde, et le PDF contient exactement cette page.

Voici le modèle tel qu'il s'ouvre. Modifiez le texte à gauche ; la page, à droite, suit.

::try-it{theme="resume" height="760"}
---
source: |
  # Alex Morgan

  **Designer produit** · Hambourg, Allemagne · alex.morgan@example.com · +49 40 1234 5678 · linkedin.com/in/alexmorgan

  <!-- Un CV d'exemple pour une personne fictive : remplacez chaque ligne par vos propres informations. Tenez-vous à une page ; l'aperçu montre où la page se termine. -->

  ## Profil

  <!-- Deux ou trois phrases : ce que vous faites, pour qui, et ce que vous cherchez ensuite. -->
  Designer produit avec huit ans d'expérience sur des logiciels professionnels pour la logistique et le commerce. Je transforme des processus compliqués en outils utilisés chaque jour, en lien étroit avec les développeurs et le support. Je cherche un poste de lead dans une petite équipe produit.

  ## Expérience

  <!-- Le poste le plus récent d'abord. Poste et entreprise, puis lieu et dates, puis deux à quatre résultats, chiffrés quand c'est possible. -->

  **Designer produit senior · Harbourline Software**\
  Hambourg · 2022 – aujourd'hui

  - Refonte de l'application de réservation utilisée par 9 000 chauffeurs routiers ; les erreurs de réservation ont baissé d'un tiers.
  - Création du design system partagé par quatre équipes produit : 120 composants, documentés en Markdown.
  - 40 entretiens par an avec le personnel d'entrepôt, résumés chaque trimestre dans une synthèse de recherche.

  **Designer produit · Northwind Retail**\
  Berlin · 2019 – 2022

  - Conception de la caisse automatique pour 140 magasins ; le temps de passage moyen est passé de 3 min 10 à 2 min 05.
  - Mise en place de tests utilisateurs avant chaque version et formation de trois designers.

  **Designer UX · Studio Kranich**\
  Leipzig · 2017 – 2019

  - Sites et applications pour 12 clients, des transports publics à une banque régionale.

  ## Formation

  - **Master en design d'interaction**, HAW Hambourg, 2017. Mémoire sur les messages d'erreur des logiciels d'entrepôt.
  - **Licence en design de communication**, Université de Leipzig, 2015.

  ## Compétences

  - **Design :** Figma, prototypage, design systems, accessibilité (WCAG 2.2)
  - **Recherche :** entretiens, tests utilisateurs, enquêtes, parcours utilisateur
  - **Travail avec les développeurs :** HTML et CSS, Git, spécifications en Markdown

  ## Langues

  Allemand (langue maternelle) · Anglais (courant, C2) · Français (bon niveau, B1)
---
::

::cta{title="Commencez votre CV à partir de cette page." label="Utiliser ce modèle" template="resume" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle CV sélectionné. Il est livré avec le thème CV.
::

## Ce qu'il contient

- **Nom et ligne de contact.** Votre nom en titre, puis le poste, la ville, l'e-mail, le téléphone et un lien, sur une seule ligne.
- **Profil.** Deux ou trois phrases sur ce que vous faites et ce que vous recherchez.
- **Expérience.** Un bloc par poste, du plus récent au plus ancien : poste et entreprise, lieu et dates, puis deux à quatre résultats chiffrés.
- **Formation, compétences et langues.** Des listes courtes, pour laisser de la place à l'expérience.

Chaque rubrique comporte, dans la source, une note grise qui indique ce qu'il faut y mettre. Ces notes n'apparaissent jamais sur la page ni dans le PDF. La personne du modèle est fictive ; remplacez chaque ligne.

## À qui il s'adresse

À celles et ceux qui préfèrent écrire leur CV comme un texte plutôt que de se battre avec la mise en page d'un traitement de texte : designers, ingénieurs, chercheurs, et toute personne qui postule dans un domaine où l'on attend un CV net, sur une page. Il convient aussi pour conserver plusieurs versions, une par candidature, dans des documents distincts.

## Tenir sur une page

Le modèle est livré avec le thème **CV** : Inter en 10 pt, de petits titres soulignés d'un filet, des marges de 16 mm en A4, et ni titre courant, ni numéro de page, ni page de couverture. Avec ces réglages, l'exemple remplit l'essentiel de la page et laisse de la place pour quelques lignes de plus.

- **Surveillez le nombre de pages.** L'aperçu indique combien de pages compte le document. S'il affiche 2, coupez une ligne ou deux.
- **Réduisez légèrement le corps.** Dans le thème du document, passez le corps de texte à 9,5 pt, ou la marge à 12 mm.
- **Letter au lieu d'A4.** Changez le format de page dans le thème. Le format Letter est moins haut que l'A4 : vérifiez donc de nouveau le nombre de pages.
- **Une page par offre d'emploi.** Dupliquez le document (avec un compte) et raccourcissez chaque copie pour le poste auquel vous postulez.

## Questions

::faq{json-ld}
---
items:
  - q: Puis-je télécharger le CV en PDF ?
    a: Oui. Fichier › Exporter › PDF produit le PDF sur le serveur, avec la même page que l'aperçu. Vous pouvez aussi télécharger le fichier Markdown.
  - q: Faut-il un compte ?
    a: Non. Sans compte, le CV est un document anonyme que toute personne disposant de son lien peut modifier, et il est supprimé après 30 jours sans modification. Avec un compte gratuit, il vous appartient et reste privé.
  - q: Puis-je ajouter une photo ?
    a: Uniquement avec un compte, car les images sont des fichiers téléversés. Insérez l'image à l'endroit voulu, puis fixez sa taille avec la syntaxe de taille d'image, par exemple une largeur de 120 pixels.
  - q: Puis-je faire un CV sur deux colonnes ?
    a: Le thème peut composer tout le document sur deux colonnes, mais il n'existe pas de mise en page avec une barre latérale à côté de la colonne principale. Le modèle est volontairement sur une colonne, qui se lit bien sur papier et dans les logiciels de gestion des candidatures (ATS).
  - q: Le modèle existe-t-il dans d'autres langues ?
    a: Oui. La langue du document se choisit dans la fenêtre de création de document. Le modèle de CV existe en français, en anglais, en allemand, en espagnol, en italien, en japonais et en chinois.
---
::

::cta{title="Écrivez votre CV comme un texte, imprimez-le comme une page." label="Utiliser ce modèle" template="resume"}
Gratuit sur markoto.app, sans inscription.
::
