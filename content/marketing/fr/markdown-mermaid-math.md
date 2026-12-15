---
title: Diagrammes Mermaid et formules LaTeX en Markdown
description: Écrivez des diagrammes Mermaid et des formules LaTeX (KaTeX) en Markdown, et retrouvez-les sur les pages et dans le PDF, aux polices et couleurs du document.
keywords:
  - markdown mermaid
  - diagramme mermaid markdown
  - formules latex markdown
  - markdown katex
  - latex en ligne
  - markdown avec diagrammes pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Diagrammes et formules"
updated: '2026-12-14'
reviewed: true
---

# Diagrammes Mermaid et formules LaTeX en Markdown

Dans markoto, un diagramme est un bloc de code dont le langage est `mermaid`, et une formule est du LaTeX entre deux signes dollar. L'un et l'autre sont dessinés dans l'aperçu pendant que vous tapez, sur les mêmes pages que le reste du document, et le PDF les place exactement là où l'aperçu les montrait. Le texte reste du Markdown brut, lisible par d'autres outils.

Modifiez l'exemple ci-dessous et regardez les pages se mettre à jour.

::try-it{theme="modern" height="620"}
---
source: |
  # Bilan de la mise en production

  ## Le parcours d'une modification

  ```mermaid
  flowchart LR
    PR["Pull request"] --> CI{"Tests réussis ?"}
    CI -->|oui| Review["Relecture"]
    CI -->|non| PR
    Review --> Release["Mise en production"]
  ```

  ## Budget d'erreur

  Avec un objectif de disponibilité de $99{,}9\,\%$, un mois de 30 jours autorise

  $$
  (1 - 0{,}999) \times 30 \times 24 \times 60 \approx 43{,}2 \text{ minutes}
  $$

  d'indisponibilité.

  ```mermaid
  pie title Origine des indisponibilités
    "Déploiements" : 18
    "Base de données" : 12
    "Réseau" : 6
  ```
---
::

## Des diagrammes avec Mermaid

[Mermaid](https://mermaid.js.org/) transforme quelques lignes de texte en diagramme. markoto prend en charge les diagrammes de flux, de séquence, de classes, d'états et entité-association, les diagrammes de Gantt, les diagrammes circulaires, les cartes mentales, les graphes Git et les frises chronologiques. Le menu **Insérer › Diagramme** ajoute un exemple fonctionnel pour les types courants : inutile de retenir la syntaxe.

Un diagramme de flux :

::sample{kind="gfm"}
---
source: |
  ```mermaid
  flowchart TD
    A["Brouillon"] --> B{"Validé ?"}
    B -->|oui| C["Publier"]
    B -->|non| D["Réviser"]
    D --> A
  ```
---
::

Un diagramme de séquence :

::sample{kind="gfm"}
---
source: |
  ```mermaid
  sequenceDiagram
    Navigateur->>Serveur: GET /rapport
    Serveur->>Base: requête
    Base-->>Serveur: lignes
    Serveur-->>Navigateur: 200 OK
  ```
---
::

Un diagramme d'états :

::sample{kind="gfm"}
---
source: |
  ```mermaid
  stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Relecture : soumettre
    Relecture --> Brouillon : modifications demandées
    Relecture --> Publication : valider
    Publication --> [*]
  ```
---
::

### Des diagrammes à la mesure de la page

Dans markoto, un diagramme fait partie d'un document imprimé : il suit donc le thème du document.

- **La police du document.** Les libellés sont composés dans la police du corps de texte et restent du vrai texte dans le PDF : ils sont nets à n'importe quel niveau de zoom, et on peut les sélectionner et y faire des recherches.
- **Les couleurs du document.** Le style de diagramme par défaut reprend les couleurs du thème (accent, titres, texte, papier). Vous pouvez passer à l'un des styles propres à Mermaid dans le panneau du thème.
- **Jamais coupé entre deux pages.** Un diagramme n'est jamais scindé par un saut de page. Les grands diagrammes sont ramenés à la largeur du texte et à moins d'une demi-page de hauteur ; les diagrammes circulaires sont dessinés plus petits.

::flow-strip{id="rich-content" frames="20" caption="Un bloc de code, un encart, une formule et un diagramme circulaire Mermaid : le Markdown à gauche, la page à droite."}
::

## Des formules avec KaTeX

Écrivez vos formules LaTeX entre deux signes dollar pour une formule dans une phrase, ou entre deux lignes `$$` pour une formule sur sa propre ligne. markoto les dessine avec [KaTeX](https://katex.org/), qui couvre les mathématiques LaTeX les plus courantes : fractions, sommes et intégrales, matrices, lettres grecques, équations alignées.

::sample{kind="gfm"}
---
source: |
  L'aire d'un disque est $A = \pi r^2$.

  $$
  \int_0^1 x^2 \, dx = \frac{1}{3}
  $$
---
::

Étapes alignées et matrices :

::sample{kind="gfm"}
---
source: |
  $$
  \begin{aligned}
  (a + b)^2 &= (a + b)(a + b) \\
            &= a^2 + 2ab + b^2
  \end{aligned}
  $$

  $$
  M = \begin{pmatrix}
    1 & 0 \\
    0 & 1
  \end{pmatrix}
  $$
---
::

Écrivez `\$` quand vous voulez un vrai signe dollar. Une formule qui contient une erreur s'affiche en rouge, sans casser le reste de la page.

## Autour des diagrammes

Les mêmes documents ont généralement besoin d'autre chose qu'un diagramme. markoto affiche aussi :

- **Les encarts** `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` et `[!CAUTION]`, comme sur GitHub.
- **Les notes de bas de page**, placées au bas de la page à laquelle elles se rapportent.
- **Les blocs de code avec coloration syntaxique**, pour la plupart des langages.
- **Une table des matières** avec numéros de page, écrite `[[toc]]`.
- **Les sauts de page**, là où vous placez `<!-- pagebreak -->`.

L'[aide-mémoire Markdown](/fr/markdown-cheat-sheet) présente toute la syntaxe, exemples à l'appui.

## Ses limites

- **Mermaid uniquement.** Graphviz, PlantUML, Vega-Lite et la notation musicale ne sont pas pris en charge ; ils s'affichent comme de simples blocs de code.
- **KaTeX, pas un LaTeX complet.** KaTeX dessine les formules LaTeX, mais il n'y a ni paquets LaTeX, ni classes de document, ni fichiers de macros. Pour les articles qui en dépendent, un véritable LaTeX en ligne ou Typst conviendra mieux ; voir [markoto face à Overleaf](/fr/compare/overleaf) et [markoto face à Typst](/fr/compare/typst).
- **Pas d'outil de dessin.** Les diagrammes s'écrivent sous forme de texte. Il n'y a pas de surface de dessin où déplacer des boîtes à la souris.
- **Six styles de citation.** Les citations à partir de BibTeX fonctionnent ([citations, bibliographie et renvois](/docs/writing/citations), en anglais), mais uniquement dans les styles intégrés.

## Questions

::faq{json-ld}
---
items:
  - q: Comment ajouter un diagramme Mermaid dans du Markdown ?
    a: Ouvrez un bloc de code avec trois accents graves suivis du mot mermaid, écrivez le diagramme, puis fermez le bloc. Dans markoto, le diagramme apparaît aussitôt dans l'aperçu. Si vous ne connaissez pas la syntaxe, le menu Insérer ajoute un diagramme de départ.
  - q: Quels types de diagrammes Mermaid fonctionnent ?
    a: Les diagrammes de flux, de séquence, de classes, d'états et entité-association, les diagrammes de Gantt, les diagrammes circulaires, les cartes mentales, les graphes Git et les frises chronologiques.
  - q: Les diagrammes et les formules apparaissent-ils dans le PDF ?
    a: Oui. Le PDF est produit à partir des mêmes pages que l'aperçu. Diagrammes et formules s'y trouvent donc là où vous les avez vus, et les libellés des diagrammes restent du vrai texte.
  - q: La syntaxe des formules est-elle celle de LaTeX ?
    a: Oui, c'est la syntaxe mathématique de LaTeX, dessinée avec KaTeX. Une formule en ligne se place entre deux signes dollar, une formule sur sa propre ligne entre doubles signes dollar.
  - q: Mon Markdown fonctionnera-t-il encore dans d'autres éditeurs ?
    a: En grande partie. Les blocs de code Mermaid et les formules entre signes dollar sont compris par GitHub et par de nombreux éditeurs. Ailleurs, ils s'affichent en texte brut, et rien n'est perdu.
  - q: Faut-il un compte ?
    a: Non. Vous pouvez écrire, prévisualiser et télécharger un PDF sans vous connecter.
---
::

::cta{title="Écrivez un document avec diagrammes et formules." secondary-label="Lire la documentation (en anglais)" secondary-to="/docs/writing/rich-content"}
Créez un document, ajoutez un diagramme depuis le menu Insérer et téléchargez le PDF quand les pages vous conviennent. Sans inscription.
::
