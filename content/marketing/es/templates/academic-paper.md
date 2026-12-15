---
title: Plantilla de artículo académico en Markdown
description: Plantilla de artículo académico en Markdown con resumen, fórmulas LaTeX, notas al pie y citas desde BibTeX o Zotero, compuesta como un preprint de arXiv.
keywords:
  - plantilla artículo académico
  - plantilla artículo científico markdown
  - paper en markdown
  - latex online
  - fórmulas latex en markdown
  - artículo markdown a pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de artículo académico"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de artículo académico en Markdown

Esta plantilla sigue la estructura habitual de un artículo de investigación: resumen, introducción, trabajos relacionados, métodos, resultados, discusión, conclusiones y referencias. Tú escribes Markdown, con fórmulas en sintaxis LaTeX y notas al pie, y el tema **Preprint de arXiv** lo compone como un preprint hecho en LaTeX: Times, justificado, secciones numeradas, y el título y el resumen en un bloque en lo alto de la página 1.

Abajo tienes un artículo breve escrito con la plantilla. Su primera línea, `# Velocidad de lectura en papel y en pantalla`, es el título: el tema lo coloca en el bloque de título, entre dos líneas.

::try-it{theme="arxiv" height="760"}
---
source: |
  # Velocidad de lectura en papel y en pantalla

  ## Resumen

  Comparamos la velocidad de lectura y el recuerdo de 120 estudiantes que leyeron los mismos textos en papel y en una tableta. La velocidad de lectura no varió, pero el recuerdo de los detalles fue un 9 % menor en pantalla. La diferencia fue mayor en los textos de más de 2000 palabras.

  ## Introducción

  Muchos estudios señalan que se comprende mejor el texto impreso que el texto en pantalla.[^1] Son menos los que separan la velocidad del recuerdo. En este artículo medimos ambos en un mismo diseño.

  ## Métodos

  Cada participante leyó cuatro textos, dos por soporte, en orden aleatorio. El recuerdo se puntuó como la proporción de respuestas correctas, y expresamos el tamaño del efecto como

  $$
  d = \frac{\bar{x}_{\text{papel}} - \bar{x}_{\text{pantalla}}}{s_{\text{conjunta}}}
  $$

  donde $s_{\text{conjunta}}$ es la desviación típica conjunta.

  ## Resultados

  | Medida | Papel | Pantalla | $d$ |
  |---|--:|--:|--:|
  | Palabras por minuto | 238 | 241 | 0,03 |
  | Recuerdo (%) | 71 | 62 | 0,41 |

  ## Discusión

  El soporte cambió lo que los lectores recordaban, no la velocidad a la que leían. Una limitación es que todos los textos eran expositivos; los narrativos pueden comportarse de otra manera.[^2]

  ## Referencias {.unnumbered}

  1. Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, 42(2), 288–325.
  2. Delgado, P. et al. (2018). Don't throw away your printed books. *Educational Research Review*, 25, 23–38.

  [^1]: Véanse los metaanálisis de Clinton (2019) y Delgado et al. (2018).
  [^2]: Los textos narrativos se dejaron fuera para que el tiempo de lectura no pasara de una hora.
---
::

::cta{title="Escribe tu artículo a partir de esta plantilla." label="Usar esta plantilla" template="arxiv" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla Preprint de arXiv seleccionada: el texto y el tema Preprint de arXiv a la vez. Empieza con los mismos encabezados y una indicación breve en cada sección.
::

## Qué incluye

- **Título, autores y afiliaciones.** El bloque de título empieza con autores y afiliaciones de ejemplo. Sustitúyelos en **Portada**, en el tema del documento: se componen uno al lado de otro bajo el título.
- **Resumen.** Una indicación para 150 a 250 palabras: contexto, laguna que cubres, qué hiciste, qué encontraste, por qué importa.
- **Introducción, trabajos relacionados, métodos, resultados, discusión, conclusiones.** Cada sección tiene una nota sobre lo que va ahí, como «cuenta lo que encontraste, no lo que significa» en Resultados.
- **Una tabla, una ecuación y una nota al pie.** Una de cada, para enseñar la sintaxis: una línea de leyenda `Table:`, una ecuación en bloque numerada, una nota al pie.
- **Referencias.** Generadas a partir de las fuentes que citas, en el estilo que pida la revista o el congreso.

Las notas son comentarios de Markdown: se ven en el editor y las ve el asistente de IA, pero nunca salen en la página ni en el PDF.

## Lo que te aporta Markdown aquí

- **Fórmulas.** En línea con `$...$` y en bloque con `$$...$$`, con sintaxis LaTeX, que KaTeX muestra en la vista previa y en el PDF.
- **Notas al pie.** `[^1]` en el texto y la nota más abajo; se imprime al pie de la página donde se cita.
- **Tabla de contenidos.** `[[toc]]` enumera los encabezados con sus números de página.
- **Tablas, figuras y diagramas.** Tablas Markdown, imágenes con pie (con una cuenta) y diagramas Mermaid.
- **Una o dos columnas.** El tema Preprint de arXiv compone a una columna; el tema Artículo de congreso IEEE, a dos. Cualquier tema se puede cambiar a una u otra.

## Lo que no hace

Las citas salen de la bibliografía del documento: importa un archivo BibTeX o CSL JSON (sirve una exportación de Zotero), o añade una obra por su DOI, y cítala como `[@key]`. markoto les da formato en **seis estilos incluidos** (APA, Chicago autor-fecha, Harvard, IEEE, Vancouver, DIN 1505-2); no hay otros estilos CSL ni estilos de cita en nota al pie, y no hay sincronización en vivo con Zotero. Aparte de los diseños de preprint de arXiv y de artículo de congreso IEEE, no hay plantillas de revistas ni de universidades, ni LaTeX más allá de las fórmulas. Si los necesitas, [Overleaf](/es/compare/overleaf) o [Typst](/es/compare/typst) son mejores herramientas.

## Para quién es

Para estudiantes que escriben un trabajo de asignatura o una tesina, investigadores que preparan con coautores un documento de trabajo o un informe, y cualquiera cuya revista o congreso acepte un PDF sin plantilla obligatoria. Los coautores pueden editar el mismo documento a la vez, dejar comentarios y restaurar versiones anteriores.

Para tesis, ensayos y apuntes de clase, y todo lo demás que markoto ofrece a quienes investigan, mira [escritura académica en Markdown](/es/academic-writing).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo escribir fórmulas de LaTeX en Markdown aquí?
    a: Sí. Las fórmulas en línea van entre símbolos de dólar simples y las fórmulas en bloque entre dobles, con sintaxis LaTeX. KaTeX las muestra en la vista previa y en el PDF.
  - q: ¿La plantilla admite BibTeX o Zotero?
    a: Sí. Importa un archivo .bib o CSL JSON en el panel Referencias (expórtalo desde Zotero) o añade obras por DOI, cítalas como [@key], y la lista de referencias se genera en el estilo que elijas.
  - q: ¿Puedo componer el artículo a dos columnas?
    a: Sí. Elige el tema Artículo de congreso IEEE, o pon el diseño a dos columnas en el tema del documento.
  - q: ¿Puedo enviar el PDF a una revista?
    a: Si la revista acepta un PDF con cualquier maquetación, sí. Si exige su propia plantilla de LaTeX o de Word, usa esa plantilla.
---
::

::cta{title="Entra Markdown, sale un artículo maquetado." label="Usar esta plantilla" template="arxiv"}
Gratis en markoto.app, sin registro.
::
