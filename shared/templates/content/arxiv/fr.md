<!-- Un article de recherche sous forme de prépublication arXiv. Le bloc de titre en haut de la page 1 (thème du document › Page de couverture) affiche le titre, « A Preprint », les auteurs avec leurs affiliations et la date ; modifiez-les là, pas dans le texte. Les numéros de section viennent du thème : ne les saisissez jamais. -->

# Résumé

<!-- 150 à 250 mots en un seul paragraphe, sans citation. Une ou deux phrases de contexte, une sur le manque à combler, une ou deux sur ce que vous avez fait, deux ou trois sur ce que vous avez trouvé (avec le chiffre principal), une sur la portée du résultat. Cette section est placée dans le bloc de titre. -->

***Mots-clés*** Premier mot-clé · Deuxième mot-clé · Troisième mot-clé

# Introduction

<!-- En entonnoir : du contexte général au problème précis, puis à votre contribution. Ne citez que les travaux fondateurs ; le détail a sa place dans l'état de l'art. Terminez par un paragraphe qui commence par « Dans cet article, nous … » et, si cela aide, par une liste numérotée de deux à quatre contributions. -->

# État de l'art

<!-- Deux à quatre thèmes, un paragraphe chacun : ce qui a été fait, ce qui manque, où se situe votre travail. Faites une synthèse plutôt qu'une énumération (« X a fait A. Y a fait B. »). Citez avec [@cle], [@cle, p. 12] ou [@a; @b], en utilisant les clés des sources que vous avez ajoutées dans le panneau Références. -->

# Méthode

<!-- Assez de détails pour que quelqu'un d'autre puisse reproduire le travail : données, modèle ou protocole, hypothèses et outils utilisés. Donnez à une équation à laquelle vous renvoyez plus loin une étiquette telle que {#eq:model} après son $$ fermant ; elle est numérotée automatiquement, et @eq:model dans le texte affiche son numéro. -->

$$
y = f(x; \theta)
$$ {#eq:model}

## Données

<!-- D'où viennent les données, quel est leur volume, comment elles ont été réparties ou échantillonnées, ce qui a été exclu et pourquoi. -->

## Protocole

<!-- Les étapes de la méthode, dans l'ordre. Les remarques annexes vont en notes de bas de page, qui s'impriment en bas de leur page. -->

Première étape.[^1]

# Expériences

<!-- Rapportez ce que vous avez trouvé, pas ce que cela signifie. Les tableaux et les figures portent les résultats ; le texte y renvoie le lecteur. La légende d'un tableau se place sur une ligne « Table: » juste au-dessus de lui ; une étiquette à la fin ({#tbl:name}) vous permet d'écrire @tbl:name, qui affiche « Tableau 1 ». Une figure est une image seule dans son paragraphe ; son texte alternatif devient la légende. -->

## Dispositif expérimental

<!-- Méthodes de référence, métriques, matériel et réglages nécessaires pour répéter chaque expérience. -->

## Résultats

@tbl:results compare notre méthode à la méthode de référence.

Table: Résultats principaux. {#tbl:results}

| Méthode | Métrique A | Métrique B |
|---|--:|--:|
| Référence | - | - |
| Notre méthode | - | - |

# Discussion

<!-- Interprétez maintenant. Reprenez le résultat principal, comparez-le aux travaux antérieurs, dites ce qui vous a surpris et nommez explicitement les limites. -->

# Conclusion

<!-- Un ou deux paragraphes en langage simple pour le lecteur qui ne lit que le résumé et la conclusion : ce qu'il faut retenir et la suite envisagée. -->

# Références {.unnumbered}

<!-- Générées à partir des sources que vous citez. Ajoutez-les dans le panneau Références (icône livre au-dessus de la barre latérale) : par DOI, en collant du BibTeX, ou en important un export .bib ou CSL JSON depuis Zotero. Choisissez-y le style demandé par la revue ou la conférence (APA, Chicago, Harvard, IEEE, Vancouver, DIN 1505-2). -->

[[bibliography]]

[^1]: Texte de la note.
