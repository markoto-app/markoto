---
title: Plantilla de tesis, TFG y TFM en Markdown
description: Plantilla de tesis, TFG o TFM en Markdown con portada, resumen, índice, un capítulo por página, tablas y figuras numeradas, notas al pie y anexo, en PDF.
keywords:
  - plantilla tfg
  - plantilla tfm
  - plantilla tesis markdown
  - plantilla tesis doctoral pdf
  - escribir tfg en markdown
  - alternativa a latex para tfg
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de tesis"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de tesis, TFG y TFM en Markdown

Una tesis es larga, tiene una estructura fija y se lee en papel o en PDF. Lo mismo vale para un trabajo de fin de grado (TFG) o de fin de máster (TFM). Esta plantilla te da la estructura: portada, resumen, agradecimientos, tabla de contenidos, después los capítulos desde la introducción hasta las conclusiones, una bibliografía y un anexo. Tú escribes Markdown; el tema **Tesis** pone cada capítulo en una página nueva bajo «Capítulo 1», «Capítulo 2», etcétera, y numera las tablas y las figuras dentro de su capítulo.

Abajo tienes el comienzo de un TFM breve escrito con ella. Edítalo y mira cómo cambian las páginas.

::try-it{theme="thesis" height="760"}
---
source: |
  # Velocidad de lectura en papel y en pantalla

  # Resumen

  Comparamos la velocidad de lectura y el recuerdo de 120 estudiantes que leyeron los mismos textos en papel y en una tableta. La velocidad no varió, pero el recuerdo de los detalles fue un 9 % menor en pantalla.

  <!-- pagebreak -->

  [[toc]]

  # Introducción

  ## Preguntas de investigación

  1. ¿Cambia el soporte la velocidad a la que se lee?
  2. ¿Cambia lo que se recuerda?

  # Método

  Cada participante leyó cuatro textos, dos por soporte. El recuerdo es la proporción de respuestas correctas, y expresamos el tamaño del efecto como

  $$
  d = \frac{\bar{x}_{\text{papel}} - \bar{x}_{\text{pantalla}}}{s_{\text{conjunta}}} \tag{1}
  $$

  # Resultados

  Table: Velocidad de lectura y recuerdo según el soporte.

  | Medida | Papel | Pantalla |
  |---|--:|--:|
  | Palabras por minuto | 238 | 241 |
  | Recuerdo (%) | 71 | 62 |

  # Conclusiones

  El soporte cambió lo que los lectores recordaban, no la velocidad a la que leían.[^1]

  [^1]: Todos los textos eran expositivos; los narrativos pueden comportarse de otra manera.
---
::

::page-shots{caption="La primera página de la plantilla de tesis: la portada, con el subtítulo, el autor y la institución tomados de los campos de la portada."}
---
pages:
  - src: /template-thumbs/thesis.webp
    alt: Portada de la plantilla de tesis con el título, el tipo de trabajo, el nombre de un autor y una institución.
---
::

::cta{title="Empieza tu tesis con esta plantilla." label="Usar esta plantilla" template="thesis" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de tesis seleccionada: el texto y el tema Tesis a la vez. Cada sección empieza con una indicación breve de lo que va ahí.
::

## Qué incluye

- **Portada.** Título, tipo de trabajo y departamento como subtítulo, tu nombre, tu institución y la fecha. Los rellenas en **Portada**, en el tema del documento.
- **Resumen y agradecimientos.** La indicación del resumen pide una página como máximo, escrita al final. Los encabezados marcados con `{.unnumbered}` quedan fuera de la numeración de capítulos.
- **Tabla de contenidos.** `[[toc]]` enumera los capítulos y las secciones con sus números de página.
- **Capítulos.** Introducción con preguntas de investigación, aportaciones y estructura; marco teórico y trabajos relacionados; método; resultados; discusión con limitaciones; conclusiones. Cada encabezado de primer nivel es un capítulo y empieza una página nueva.
- **Bibliografía y anexo.** `[[bibliography]]` enumera las fuentes que citas, en el estilo que elijas; después va el material de apoyo.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Lo que te aporta Markdown aquí

- **Tablas y figuras numeradas.** Una línea `Table:` encima de una tabla es su leyenda; una imagen sola en su párrafo recibe su texto alternativo como pie. La numeración va por capítulo.
- **Ecuaciones con número.** Fórmulas en bloque con sintaxis LaTeX, con `\tag{1}` para un número al que puedas referirte.
- **Notas al pie** que se imprimen al pie de la página a la que pertenecen.
- **Definiciones y abreviaturas.** Una lista de definiciones para los términos, y una línea como `*[ABC]: Nombre completo` para explicar una abreviatura al pasar el puntero.
- **Diagramas.** Mermaid para diagramas de flujo y líneas de tiempo.
- **Historial de versiones.** Cada edición queda registrada. Puedes ver qué cambió y restaurar un estado anterior; en el plan gratuito de markoto.app el historial llega hasta 30 días atrás, y en una instancia autoalojada no tiene límite.

## Lo que no hace

Las citas se componen en seis estilos incluidos (APA, Chicago autor-fecha, Harvard, IEEE, Vancouver, DIN 1505-2). No hay otros estilos CSL ni sincronización en vivo con un gestor de referencias: importas una exportación en BibTeX o CSL JSON. Tampoco hay plantillas específicas de cada universidad, solo este diseño general de tesis, que puedes ajustar en el tema (fuentes, márgenes, encabezado, pie, portada). Si tu universidad exige su propia clase de LaTeX o su plantilla de Word, usa esa. Mira [markoto frente a Overleaf](/es/compare/overleaf).

## Para quién es

Para estudiantes que escriben un TFG o un TFM, o una tesis doctoral en una universidad que acepta un PDF con maquetación libre. Tu tutor puede abrir el mismo documento y comentar un pasaje, y puedes enviar el PDF al tribunal.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Cada capítulo empieza en una página nueva?
    a: Sí. El tema Tesis empieza cada encabezado de primer nivel en una página nueva y lo rotula «Capítulo 1», «Capítulo 2», etcétera. Los encabezados marcados con {.unnumbered}, como el resumen y la bibliografía, no se numeran.
  - q: ¿Puedo escribir la bibliografía con BibTeX?
    a: Sí. Añade tus fuentes en el panel Referencias por DOI, pegando BibTeX o importando un archivo .bib o CSL JSON exportado desde Zotero, y cítalas como [@key]. La bibliografía se genera en el estilo que elijas.
  - q: ¿Mi tutor puede comentar el borrador?
    a: Sí. Cualquiera con acceso de edición al documento puede comentar un pasaje, responder y resolver hilos. Comparte el enlace con acceso de edición, o invítale a un espacio de trabajo.
  - q: ¿Puedo cambiar el diseño para cumplir las normas de mi facultad?
    a: En buena medida. Las fuentes, los márgenes, el encabezado, el pie y la portada se ajustan en el tema del documento, y el CSS personalizado está disponible si tu plan lo incluye. La clase de LaTeX propia de una universidad no se puede reproducir.
---
::

::cta{title="Una tesis con páginas de verdad, escrita en Markdown." label="Usar esta plantilla" template="thesis"}
Gratis en markoto.app, sin registro.
::
