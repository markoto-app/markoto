---
title: "Escritura académica en Markdown: fórmulas y PDF"
description: Escribe tesis, TFG, artículos y apuntes en Markdown con fórmulas LaTeX, diagramas y notas al pie. Los coautores comentan en directo y el PDF tiene páginas.
keywords:
  - escritura académica markdown
  - escribir tfg en markdown
  - escribir tesis en markdown
  - latex online
  - alternativa a latex
  - artículo científico markdown
  - escritura académica colaborativa
# Menu label once reviewed (group + order come from the English page).
navLabel: "Escritura académica"
updated: '2026-12-14'
reviewed: true
---

# Escritura académica en Markdown

Estudiantes, investigadores y docentes escriben una y otra vez los mismos tipos de documento: un TFG, un TFM o una tesis, un artículo, un ensayo, unos apuntes de clase. markoto es para quien prefiere escribir Markdown a aprender LaTeX y aun así necesita fórmulas, tablas numeradas, notas al pie y un PDF con páginas de verdad. Los coautores y los tutores trabajan en el mismo documento, y ves sus comentarios junto a las frases a las que se refieren.

::tour-clip{scene="collab"}
::

## Elige el documento que estás escribiendo

::template-cards
---
items:
  - to: /es/templates/thesis
    title: Tesis, TFG o TFM
    image: /template-thumbs/thesis.webp
    text: Portada, resumen, índice, un capítulo por página, tablas y figuras numeradas, bibliografía y anexo.
    link: La plantilla de tesis
  - to: /es/templates/academic-paper
    title: Artículo (preprint de arXiv)
    image: /template-thumbs/arxiv.webp
    text: Del resumen a las referencias, compuesto como un preprint de arXiv, con bloque de título, secciones numeradas y fórmulas en LaTeX.
    link: La plantilla de artículo
  - to: /es/templates/lecture-notes
    title: Apuntes de clase
    image: /template-thumbs/lecture-notes.webp
    text: Objetivos de aprendizaje, definiciones, teoremas, ejemplos resueltos y ejercicios con apartados.
    link: La plantilla de apuntes
  - to: /es/templates/essay
    title: Ensayo APA
    image: /template-thumbs/essay.webp
    text: Una portada APA 7, tesis, ideas principales, contraargumentos y una lista de referencias a doble espacio.
    link: La plantilla de ensayo APA
---
::

El diálogo de nuevo documento tiene además un **Artículo de congreso IEEE** a dos columnas. Todas las plantillas están en español, inglés, alemán, francés e italiano.

## Fórmulas, diagramas y tablas

- **Fórmulas con sintaxis LaTeX.** En línea con `$...$` y en bloque con `$$...$$`, que KaTeX muestra en la página y en el PDF. Numera con `\tag{1}` una ecuación a la que te refieras.
- **Diagramas.** Mermaid dibuja diagramas de flujo, de secuencia, de clases, de estados y ER, diagramas de Gantt, mapas mentales y líneas de tiempo a partir de unas pocas líneas de texto, con los colores del tema. Mira [diagramas y fórmulas](/es/markdown-mermaid-math).
- **Tablas y figuras con leyenda.** Una línea `Table:` encima de una tabla es su leyenda. En el tema Tesis, las tablas y las figuras se numeran dentro de su capítulo.
- **Notas al pie** que se imprimen al pie de la página a la que pertenecen.
- **Código** con resaltado de sintaxis, para trabajos con programación.
- **Listas de definiciones y abreviaturas** para los términos que defines una vez y usas en todo el texto.

## Páginas, no una página web

La vista previa muestra páginas A4 o Letter mientras escribes, y el PDF tiene exactamente esas páginas. Un tema define las fuentes, los márgenes, las columnas, el encabezado y el pie. Vienen incluidos un diseño de preprint de arXiv (Times, justificado, secciones numeradas, bloque de título), uno de IEEE a dos columnas, uno de tesis con portada y una página por capítulo, y uno de apuntes de clase. Cambia cualquier detalle y guárdalo como tu propio preajuste.

::flow-strip{id="pick-a-theme" frames="05"}
---
captions:
  - "El tema Preprint de arXiv: texto justificado en Times, secciones numeradas y el título en un bloque en lo alto de la página 1."
---
::

## Escribe con coautores y tutores

- **Varias personas a la vez**, cada una con su cursor, en el mismo documento.
- **Comentarios sobre una frase.** Selecciona un pasaje, comenta, responde y resuelve. El comentario sigue en su pasaje aunque el texto cambie.
- **Historial de cada edición.** Mira quién cambió qué y restaura un estado anterior. En el plan gratuito de markoto.app el historial llega hasta 30 días atrás; en una instancia autoalojada no tiene límite.
- **Comparte un enlace** de solo lectura, con contraseña si hace falta, o invita a la gente a un espacio de trabajo. Cualquiera con acceso de edición puede comentar; con un enlace de solo lectura se puede leer, pero no comentar.

::flow-strip{id="two-writers-one-document" frames="07"}
---
captions:
  - El párrafo de un coautor aparece en el documento mientras trabajas.
---
::

## IA donde ayuda, y donde no

La barra de prompts trabaja sobre tu texto cuando se lo pides. Selecciona un párrafo y pide que quede más corto o más claro; menciona a `@markoto` en un comentario para preguntar por un pasaje; traduce un resumen o un capítulo a otro idioma, con una estimación previa y la posibilidad de deshacer el trabajo entero. Sube los artículos y las notas con los que trabajas a la pestaña **Conocimiento** de un espacio de trabajo y haz preguntas sobre ellos: la IA busca en tus archivos y responde con lo que encuentra. Cada edición de la IA queda registrada, y puedes usar markoto sin nada de IA. Comprueba todo lo que escriba la IA antes de que entre en tu trabajo.

## Lo que no hace

- **Seis estilos de cita, sin sincronización en vivo con un gestor de referencias.** Las citas y la bibliografía salen de BibTeX, de una exportación de Zotero o de un DOI, en APA, Chicago autor-fecha, Harvard, IEEE, Vancouver o DIN 1505-2. No hay otros estilos CSL, y cuando cambia tu biblioteca de Zotero la exportas de nuevo.
- **Sin plantillas de revistas ni de universidades**, aparte de los diseños de preprint de arXiv, congreso IEEE y tesis. Si tu revista o tu congreso exige su propia plantilla de LaTeX o de Word, usa esa.
- **Sin LaTeX más allá de las fórmulas.** Si necesitas paquetes, macros o un control tipográfico fino, [Overleaf](/es/compare/overleaf) o [Typst](/es/compare/typst) son mejores herramientas.

## Alojado en la UE, gestionado por una empresa suiza

markoto.app guarda los documentos en Francia, usa proveedores con sede en la UE para la IA y lo gestiona una empresa suiza. Los borradores son privados hasta que los compartes. Mira la [página sobre el alojamiento en la UE](/es/eu-markdown-editor), o instala markoto en tu propio servidor.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo escribir una tesis, un TFG o un TFM en Markdown?
    a: Sí. La plantilla de tesis define una portada, un resumen, una tabla de contenidos, un capítulo por página, tablas y figuras numeradas, notas al pie y un anexo. La bibliografía se genera a partir de las fuentes que citas, que añades por DOI, desde BibTeX o desde una exportación de Zotero.
  - q: ¿markoto admite fórmulas en LaTeX?
    a: Sí, dentro del Markdown. Las fórmulas en línea y en bloque con sintaxis LaTeX se muestran con KaTeX en la vista previa y en el PDF.
  - q: ¿Puedo escribir un artículo con coautores?
    a: Sí. Los coautores editan el mismo documento en directo y comentan pasajes concretos. Cada edición queda registrada y se puede restaurar.
  - q: ¿Puedo enviar el PDF a una revista?
    a: Si la revista acepta un PDF con cualquier maquetación, sí. Si exige su propia plantilla de LaTeX o de Word, necesitas esa plantilla.
  - q: ¿Puedo subir artículos y hacer preguntas sobre ellos?
    a: Sí, en un espacio de trabajo. Sube PDF y otros archivos a su pestaña Conocimiento y la IA responde a partir de ellos cuando preguntas. El plan gratuito de markoto.app admite unos pocos archivos.
  - q: ¿Sustituye a Overleaf?
    a: Para documentos que no necesitan paquetes de LaTeX, plantillas de revistas ni una conexión en vivo con un gestor de referencias, sí. En los demás casos usa una herramienta de LaTeX; las comparativas explican en qué es mejor cada una.
---
::

::cta{title="Escribe el artículo. Las páginas salen solas." secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Gratis en markoto.app, sin registro para empezar.
::
