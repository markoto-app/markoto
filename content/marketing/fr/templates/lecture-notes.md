---
title: Modèle de notes de cours en Markdown (formules)
description: Un modèle de notes de cours en Markdown, avec objectifs, définitions, théorèmes, exemples corrigés et exercices, mis en page en polycopié PDF. Formules LaTeX.
keywords:
  - modèle notes de cours
  - modèle de polycopié de cours
  - support de cours markdown
  - notes de cours pdf
  - formules latex markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de notes de cours"
updated: '2026-12-14'
reviewed: true
---

# Modèle de notes de cours en Markdown

Des notes de cours se lisent deux fois : pendant le cours, puis avant l'examen. Il leur faut des objectifs d'apprentissage en tête, des définitions faciles à retrouver, des exemples corrigés et des exercices à la fin. Ce modèle réunit tout cela, dans le thème **Notes de cours**, avec des sections numérotées et un bloc de titre indiquant le cours, l'enseignant et la date.

Voici un court chapitre de cours rédigé avec ce modèle. Modifiez le Markdown, et l'aperçu suit.

::try-it{theme="lecture-notes" height="760"}
---
source: |
  # Cours 3 : moyenne et variance

  # Objectifs d'apprentissage {.unnumbered}

  À l'issue de ce cours, vous saurez :

  - calculer la moyenne et la variance d'une série de données ;
  - expliquer pourquoi la variance repose sur des carrés ;
  - décider quand la médiane résume mieux les données.

  # La moyenne

  Moyenne
  : La **moyenne** de $n$ valeurs est leur somme divisée par $n$.

  > [!TIP]
  > Intuition : la moyenne est le point où une règle chargée de poids tient en équilibre.

  **Exemple 3.1.** Les valeurs 2, 4 et 9 ont pour moyenne

  $$
  \bar{x} = \frac{2 + 4 + 9}{3} = 5.
  $$

  # La variance

  > [!IMPORTANT]
  > **Théorème 3.2.** La variance est la moyenne des carrés des écarts à la moyenne : $s^2 = \frac{1}{n}\sum_i (x_i - \bar{x})^2$.

  > [!WARNING]
  > Diviser par $n - 1$ au lieu de $n$ donne la variance corrigée de l'échantillon. Vérifiez laquelle figure dans votre formulaire.

  # Exercices

  1. Calculez la variance de 2, 4 et 9.
  2. Deux séries de données ont la même moyenne. Leurs variances peuvent-elles différer ?
  3. ★ Montrez qu'ajouter une constante à chaque valeur ne change pas la variance.
---
::

::page-shots{caption="La première page du modèle de notes de cours, avec le bloc de titre indiquant le cours, l'enseignant et la date."}
---
pages:
  - src: /template-thumbs/lecture-notes.webp
    alt: Première page du modèle de notes de cours, avec un bloc de titre, les objectifs d'apprentissage et le début du premier sujet.
---
::

::cta{title="Préparez votre prochain cours avec ce modèle." label="Utiliser ce modèle" template="lecture-notes" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Notes de cours sélectionné : le texte et le thème Notes de cours, réunis.
::

## Ce qu'il contient

- **Bloc de titre.** Le cours et le semestre en sous-titre, le titre de la séance, l'enseignant et la date.
- **Objectifs d'apprentissage.** Trois à cinq objectifs, chacun commençant par un verbe qui permet à l'étudiant de s'évaluer.
- **Des sujets avec leurs définitions.** Une liste de définitions pour les termes, un encart d'astuce pour l'intuition, et un exemple corrigé numéroté par séance (3.1, 3.2), pour que les étudiants puissent le citer.
- **Le résultat principal.** Un théorème dans un encart, une démonstration, une remarque sur son domaine de validité et un avertissement sur l'erreur fréquente.
- **Résumé et exercices.** Des exercices du plus simple au plus difficile (signalez les plus difficiles par une étoile), avec des questions (a), (b), (c) en liste imbriquée, puis des lectures complémentaires.

Les notes grises sous chaque titre sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais dans le PDF.

## Ce que Markdown vous apporte ici

- **Des formules en syntaxe LaTeX**, en ligne avec `$...$` et en bloc avec `$$...$$`, affichées avec KaTeX dans l'aperçu et dans le PDF.
- **Des encarts** (`> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!NOTE]`) pour l'intuition, les théorèmes et les pièges.
- **Des diagrammes** avec Mermaid, et des blocs de code avec coloration syntaxique pour les cours de programmation.
- **Des sections numérotées** par le thème : vous ne tapez jamais de numéros qui deviennent faux quand vous déplacez une section.

## Le réutiliser chaque semaine

Dupliquez le cours de la semaine précédente (**Fichier › Dupliquer…**, avec un compte) pour conserver le bloc de titre et la structure. Les étudiants peuvent ouvrir le lien en lecture seule, ou vous pouvez publier les notes comme page web : un instantané à sa propre adresse, que chacun peut lire sans compte. La publication est incluse dans tous les forfaits.

## Ce qu'il ne fait pas

Les exercices sont du texte : markoto n'a ni quiz, ni vérification des réponses, ni mode diaporama. Pour ce que markoto propose, voir [markoto pour les enseignants](/fr/for-teachers).

## Questions

::faq{json-ld}
---
items:
  - q: Puis-je écrire des formules dans les notes ?
    a: Oui. Les formules en ligne et en bloc, écrites en syntaxe LaTeX, sont affichées avec KaTeX dans l'aperçu et dans le PDF.
  - q: Les étudiants peuvent-ils lire les notes sans compte ?
    a: Oui. Partagez le document en lecture seule ou publiez-le comme page web. Toute personne qui connaît l'adresse peut le lire sans s'inscrire.
  - q: Puis-je numéroter automatiquement les théorèmes et les exemples ?
    a: Les numéros de section viennent du thème. Les définitions, les théorèmes et les exemples se numérotent à la main (3.1, 3.2), dans un intitulé en gras en début de paragraphe, pour pouvoir être cités.
  - q: Puis-je imprimer les notes en polycopié ?
    a: Oui. Téléchargez le PDF avec Fichier › Exporter › PDF. Il contient les mêmes pages que l'aperçu.
---
::

::cta{title="Des notes de cours qui s'impriment comme un polycopié." label="Utiliser ce modèle" template="lecture-notes"}
Gratuit sur markoto.app, sans inscription.
::
