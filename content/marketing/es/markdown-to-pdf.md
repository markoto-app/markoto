---
title: "Markdown to PDF: convertir Markdown a PDF"
description: Pega tu Markdown, velo en páginas A4 o Letter y descarga el PDF. Con encabezados, pies, números de página, portada, tabla de contenidos y fórmulas.
keywords:
  - markdown to pdf
  - md to pdf
  - md a pdf
  - markdown a pdf
  - convertir markdown a pdf
  - convertir md a pdf online
  - markdown a pdf con números de página
# Menu label once reviewed (group + order come from the English page).
navLabel: "Markdown a PDF"
updated: '2026-12-15'
howTo:
  name: "Convertir Markdown a PDF con markoto"
  steps:
    - name: "Pega tu Markdown"
      text: "Pega tu Markdown en el recuadro de esta página. Para un archivo .md, crea un documento y elige Archivo › Importar."
    - name: "Revisa las páginas"
      text: "La vista previa maqueta el texto en páginas impresas mientras escribes, con un encabezado y números de página."
    - name: "Descarga el PDF"
      text: "Pulsa Descargar PDF. Tu texto se guarda primero como documento, y el PDF tiene las mismas páginas que la vista previa."
reviewed: true
---

# Markdown to PDF: convertir Markdown a PDF con páginas de verdad

Pega tu Markdown en el recuadro de abajo. La vista previa lo maqueta en páginas impresas mientras escribes, con un encabezado y números de página. Cuando te guste el resultado, pulsa **Descargar PDF**: el archivo tiene las mismas páginas que la vista previa.

::try-it{theme="modern" height="600"}
---
source: |
  # Informe de proyecto

  [[toc]]

  ## Resumen

  Pega aquí tu propio Markdown. La vista previa lo muestra en páginas A4, y **Descargar PDF** te da esas mismas páginas en un archivo.

  ## Resultados

  | Trimestre | Pedidos | Variación |
  |:----------|--------:|----------:|
  | T1        |    1240 |         – |
  | T2        |    1610 |     +30 % |

  La tasa de crecimiento es $g = \frac{1610 - 1240}{1240} \approx 0{,}30$.[^1]

  > [!NOTE]
  > El encabezado muestra el título; el pie, la página *n* de *total*.

  <!-- pagebreak -->

  ## Próximos pasos

  - [x] Escribir el borrador
  - [ ] Elegir un tema
  - [ ] Enviar el PDF

  [^1]: Las notas van al pie de la página a la que pertenecen.
---
::

El PDF se genera en nuestro servidor a partir de un documento guardado, así que **Descargar PDF** guarda primero tu texto como documento. Mientras solo escribes en el recuadro no se guarda nada.

## Qué lleva el PDF

Un conversor transforma el Markdown en una única página HTML muy larga y la imprime. markoto maqueta primero el texto en páginas, para que veas y decidas dónde cae cada cosa:

- **Tamaño de página y márgenes.** A4, A5, Letter (carta) o Legal, en vertical u horizontal, con los márgenes que elijas.
- **Encabezados y pies de página.** Zonas a la izquierda, en el centro y a la derecha con el título del documento, el número de página, el total de páginas y la fecha, más un logotipo opcional.
- **Una portada.** Cuatro diseños con título, subtítulo, autores, fecha y logotipo. La portada no lleva encabezado ni número de página.
- **Una tabla de contenidos con números de página.** Escribe `[[toc]]` donde deba aparecer.
- **Notas al pie de la página**, no agrupadas al final.
- **Saltos de página** donde pongas `<!-- pagebreak -->` en una línea aparte.
- **Fórmulas, diagramas y código.** Las fórmulas en LaTeX (KaTeX), los diagramas Mermaid, los bloques de código resaltados, las tablas y los avisos al estilo de GitHub se muestran en la página.

::flow-strip{id="polished-pdf" frames="07" caption="Un PDF descargado: la portada y la primera página de contenido, tal como se veían en la vista previa."}
::

## Cambia el aspecto sin tocar el texto

Cada documento tiene un tema: fuentes, colores, márgenes, columnas, tablas, encabezado, pie y portada. Entre los preajustes incluidos están markoto, Moderno, Preprint de arXiv, Artículo de congreso IEEE (dos columnas), Tesis, Documentación técnica, Informe corporativo, Boletín y Currículum. Elige uno y cambia después cualquier detalle. La vista previa y el PDF usan el mismo tema. Si ningún ajuste hace lo que buscas, puedes añadir tu propio [CSS](/docs/themes/custom-css) al documento.

::flow-strip{id="pick-a-theme" frames="05,14"}
---
captions:
  - El preajuste Preprint de arXiv compone el texto en Times, justificado, con secciones numeradas y el título en un bloque en lo alto de la página 1.
  - El preajuste markoto con su portada, que lleva el logotipo, el título y la fecha, pero no número de página.
---
::

Más en la documentación (en inglés): [elegir un tema](/docs/themes/pick-a-theme), [editar la portada](/docs/themes/cover-page), [fuentes, colores y diseño de página](/docs/themes/customize).

## ¿Ya tienes un archivo .md?

Crea un documento, elige **Archivo › Importar** y selecciona el archivo. Los archivos Markdown de hasta 10 MB se cargan tal cual. Los archivos Word (.docx), PDF, PowerPoint, Excel, HTML y EPUB (hasta 10 MB en el plan gratuito de markoto.app, hasta 50 MB en sus planes de pago y si lo autoalojas) se convierten antes a Markdown. Después, pasa el md a PDF con **Archivo › Exportar › PDF**.

::flow-strip{id="import-existing-document" frames="11" caption="Un archivo importado en el editor, con la vista previa paginada al lado."}
::

## Límites

- **El PDF se genera en el servidor.** Un PDF nuevo tarda unos segundos; volver a pedirlo sin cambios es instantáneo. Puedes exportar hasta 10 PDF por minuto desde una misma red. `Cmd/Ctrl + P` imprime las mismas páginas desde tu navegador.
- **El HTML en bruto no se interpreta.** Las etiquetas HTML del Markdown se muestran como texto. Usa la sintaxis de Markdown o el tema.
- **Cuatro tamaños de página.** A4, A5, Letter y Legal. No hay tamaños personalizados.
- **Las imágenes requieren una cuenta.** Sin cuenta no puedes subir imágenes a un documento.
- **Un documento cada vez.** En esta página no hay conversión por lotes. Para exportar muchos documentos desde un script, usa el [servidor MCP](/docs/ai/mcp) con una cuenta.

Para artículos académicos, mira cómo se compara markoto con [Overleaf](/es/compare/overleaf). Los precios y los límites están en la [página de precios](/es/pricing).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Convertir Markdown a PDF es gratis?
    a: Sí. En markoto.app puedes escribir, previsualizar y descargar PDF sin cuenta y sin pagar.
  - q: ¿Tengo que registrarme?
    a: No. Sin cuenta, el PDF se genera a partir de un documento anónimo que cualquiera con el enlace puede editar y que se borra tras 30 días sin cambios. Con una cuenta gratuita, el documento es tuyo y privado.
  - q: ¿El PDF puede llevar números de página y tabla de contenidos?
    a: Sí. El pie o el encabezado pueden mostrar el número de página y el total de páginas, y la tabla de contenidos escrita con [[toc]] indica la página de cada encabezado.
  - q: ¿El PDF se ve igual que la vista previa?
    a: Sí. La vista previa y el PDF salen de la misma maquetación y del mismo tema, así que las páginas se cortan en los mismos sitios.
  - q: ¿Qué Markdown admite?
    a: CommonMark y GitHub Markdown (tablas, listas de tareas, tachado, notas al pie, avisos), además de fórmulas en LaTeX, diagramas Mermaid y algunas extensiones como el resaltado y las listas de definiciones. La chuleta de Markdown las recoge todas.
  - q: ¿Puedo usar el tamaño Letter en lugar de A4?
    a: Sí. Cada tema define el tamaño de página; están disponibles A4, A5, Letter y Legal, en vertical u horizontal.
---
::

::cta{title="Convierte tu Markdown en un PDF." secondary-label="Leer la guía del PDF" secondary-to="/docs/import-export/polished-pdf"}
Crea un documento, pega tu texto y descarga el PDF cuando las páginas te convenzan. Sin registro.
::
