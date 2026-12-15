---
title: Modèle d'essai APA 7 en Markdown, export PDF
description: Un modèle de travail étudiant aux normes APA 7 en Markdown. Page de titre, thèse, titres, citations en bloc et références en double interligne. En PDF.
keywords:
  - modèle essai apa
  - normes apa 7 modèle
  - page de titre apa modèle
  - modèle de travail universitaire apa
  - apa essay template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle d'essai APA"
updated: '2026-12-14'
reviewed: true
---

# Modèle d'essai APA en Markdown

Un travail rendu dans le cadre d'un cours doit souvent respecter les normes APA 7 : une page de titre avec votre nom, votre département, le cours et l'enseignant, un texte en double interligne, des titres au style imposé et une liste de références en retrait suspendu. Ce modèle règle tout cela pour vous : vous pouvez consacrer votre temps à l'argumentation.

Voici le début d'un essai rédigé avec le thème **Essai universitaire (APA)**. La page de titre provient du titre du document et des champs de couverture ; le texte commence juste en dessous.

::try-it{theme="essay" height="760"}
---
source: |
  # Le livre imprimé enseigne-t-il encore mieux ?

  De nombreuses études rapportent que l'on comprend mieux un texte imprimé qu'un texte lu à l'écran (Clinton, 2019). Peu d'entre elles se demandent si cette différence subsiste une fois les lecteurs habitués aux tablettes. Cet essai soutient que le support compte moins que les habitudes de lecture qui l'accompagnent.

  # Ce que montrent les expériences

  Delgado et al. (2018) ont regroupé 54 études et constaté un léger avantage du papier, qui augmentait avec la longueur du texte.[^1] Cet avantage disparaissait quand les lecteurs pouvaient prendre des notes à l'écran.

  > Les écrans ne sont pas moins bons parce que ce sont des écrans. Ils le sont parce que nous y lisons en diagonale.
  > (Auteur hypothétique, 2020, p. 12)

  # Contre-arguments

  L'objection la plus forte est que la lecture en diagonale n'est pas une habitude, mais une réponse à l'interface. Si c'est vrai, une meilleure interface devrait combler l'écart.

  # Conclusion

  Le support façonne notre manière de lire, mais les lecteurs peuvent changer leur manière de s'en servir.

  # Références

  Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, *42*(2), 288-325.

  Delgado, P., Vargas, C., Ackerman, R., & Salmeron, L. (2018). Don't throw away your printed books. *Educational Research Review*, *25*, 23-38.

  [^1]: La taille d'effet était d = 0,21.
---
::

::page-shots{caption="La première page du modèle d'essai APA : la page de titre, avec le nom, le département, le cours et l'enseignant."}
---
pages:
  - src: /template-thumbs/essay.webp
    alt: Page de titre APA avec le titre du travail, un nom d'auteur, un département universitaire, un cours et un enseignant.
---
::

::cta{title="Commencez votre essai avec ce modèle." label="Utiliser ce modèle" template="essay" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Essai APA sélectionné : le texte et le thème Essai universitaire (APA), réunis. Chaque rubrique commence par une courte consigne.
::

## Ce qu'il contient

- **Page de titre.** Le titre, votre nom et, dans le champ d'affiliation, le département et l'université, le numéro et l'intitulé du cours, puis l'enseignant, à raison d'une ligne chacun. La date provient de la couverture. Le titre est répété en haut de la page 2 : l'introduction n'a donc pas besoin de titre.
- **Introduction avec une thèse.** La consigne demande une phrase qui prend une position que l'on pourrait contester.
- **Arguments principaux.** Un titre par argument : une affirmation, des preuves avec leurs citations, et la manière dont ces preuves appuient l'affirmation.
- **Contre-arguments.** L'objection la plus forte, exposée loyalement, et votre réponse.
- **Conclusion et références.** La liste de références commence sur une nouvelle page, en double interligne et en retrait suspendu.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Ce que Markdown vous apporte ici

- **Des citations en bloc.** Une ligne qui commence par `>` compose en bloc, sans guillemets, une citation de 40 mots ou plus.
- **Des notes de bas de page** avec `[^1]`, imprimées au bas de la page.
- **Des titres** aux niveaux qu'utilise l'APA 7, mis en forme par le thème.

## Ce qu'il ne fait pas

Le modèle contient au départ des citations dans le texte, comme (Auteur, année), et une liste de références écrite à la main, à titre d'exemple. markoto peut aussi les mettre en forme : ajoutez vos sources dans le panneau Références, citez-les sous la forme `[@key]` et choisissez le style APA ([citations, bibliographie et renvois](/docs/writing/citations), en anglais). Il ne vérifie pas les règles APA à votre place. Si un détail de mise en page du thème diffère de ce qu'exige votre cours, demandez à votre enseignant ; vous pouvez modifier les polices, les marges et l'en-tête dans le thème du document.

## À qui il s'adresse

Aux étudiants qui rédigent un essai pour un cours ou un court travail aux normes APA 7, en français, en anglais, en allemand, en espagnol ou en italien (le modèle existe dans ces cinq langues). Partagez le lien pour une relecture entre étudiants : toute personne autorisée à modifier peut commenter un passage.

## Questions

::faq{json-ld}
---
items:
  - q: Est-ce le format APA 7 des travaux étudiants ?
    a: Il suit la structure d'un travail étudiant APA 7, avec une page de titre portant le nom, l'affiliation, le cours et l'enseignant, un texte en double interligne, des titres de niveau 1 et une liste de références en retrait suspendu. Vérifiez les détails auprès de votre enseignant.
  - q: markoto met-il mes citations en forme ?
    a: Il peut le faire. Le modèle contient au départ une liste de références écrite à la main, à titre d'exemple. Si vous ajoutez vos sources dans le panneau Références et les citez sous la forme [@key], markoto met en forme les citations et la liste de références en APA.
  - q: Un camarade peut-il commenter mon brouillon ?
    a: Oui. Toute personne autorisée à modifier le document peut commenter un passage. Partagez le lien avec droit de modification, puis résolvez les fils à mesure que vous les traitez.
  - q: Puis-je rédiger l'essai en français ou dans une autre langue ?
    a: Oui. Le modèle existe en français, en anglais, en allemand, en espagnol et en italien. La langue du document se choisit dans la fenêtre de création de document.
---
::

::cta{title="Un essai APA qui sort directement en pages." label="Utiliser ce modèle" template="essay"}
Gratuit sur markoto.app, sans inscription.
::
