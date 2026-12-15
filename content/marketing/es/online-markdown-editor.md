---
title: Editor Markdown online con vista previa en páginas
description: Escribe Markdown en el navegador y velo en páginas impresas mientras escribes. Sin registro. Comparte un enlace, edita con otros y descarga .md o PDF.
keywords:
  - editor markdown online
  - editor markdown
  - markdown editor
  - markdown viewer
  - editor markdown online gratis
  - editor de texto online
  - markdown con vista previa
# Menu label once reviewed (group + order come from the English page).
navLabel: "Editor Markdown online"
updated: '2026-12-14'
reviewed: true
---

# Editor Markdown online con vista previa en páginas

Escribe Markdown y la vista previa de al lado muestra el texto en páginas, tal como se imprimirá. Es a la vez editor y visor de Markdown (*Markdown viewer*). Funciona en tu navegador y no necesita cuenta. Pruébalo aquí:

::try-it{theme="modern"}
---
source: |
  # Notas de la reunión

  **Fecha:** 4 de noviembre · **Asistentes:** Lucía, Javier

  ## Decisiones

  1. Publicamos la beta el ==lunes==.
  2. Mantenemos la exportación antigua una versión más.

  ## Tareas

  - [ ] Lucía: redactar las notas de la versión
  - [ ] Javier: revisar el PDF en tamaño A4
  - [x] Reservar la sala

  | Tema    | Responsable | Plazo   |
  |:--------|:------------|:--------|
  | Beta    | Lucía       | lunes   |
  | Precios | Javier      | viernes |
---
::

Cuando quieras conservar el texto, **Abrir como documento** lo convierte en un documento de verdad con su propio enlace. El editor completo añade una barra de formato, menús, temas, comentarios e historial.

## Qué puedes hacer sin cuenta

En markoto.app puedes empezar a escribir al momento. Sin cuenta puedes:

- crear documentos y editarlos con el editor completo,
- compartir el enlace: cualquiera que lo tenga puede leer y editar, en directo,
- importar archivos y descargar Markdown o un PDF.

Un documento creado sin cuenta se borra tras 30 días sin cambios. La primera vez, markoto te pide que aceptes los términos y ejecuta en tu navegador una breve comprobación antibots.

Una cuenta gratuita añade documentos que te pertenecen y son privados hasta que los compartes, enlaces de solo lectura y protegidos con contraseña, espacios de trabajo para un equipo, subida de imágenes y el asistente de IA. La [página de precios](/es/pricing) detalla los límites.

## La vista previa muestra páginas

La mayoría de los editores Markdown online muestran una única página web larga. markoto muestra páginas A4 o Letter con márgenes, encabezados, pies y números de página, así que ves dónde se corta una tabla o dónde cae un encabezado antes de imprimir. El PDF usa la misma maquetación.

::tour-clip{scene="write"}
::

## Más que Markdown básico

Además de CommonMark y GitHub Markdown (tablas, listas de tareas, notas al pie, avisos), el editor muestra fórmulas en LaTeX, diagramas Mermaid, código resaltado, una tabla de contenidos y saltos de página. El menú **Insertar** añade cada uno por ti si no recuerdas la sintaxis. La [chuleta de Markdown](/es/markdown-cheat-sheet) enseña cada ejemplo junto a su resultado.

::flow-strip{id="rich-content" frames="20" caption="Un bloque de código, un aviso, una fórmula y un gráfico Mermaid, que aparecen en la página mientras escribes."}
::

## Comparte un enlace

Cada documento tiene su propio enlace. Cópialo desde el diálogo de compartir y envíalo; quien lo abra ve tus cambios mientras escribes. El propietario puede hacer el enlace de solo lectura o ponerle una contraseña, y el diálogo también muestra el enlace como código QR. Los detalles están en la [documentación sobre compartir](/docs/sharing) (en inglés).

::flow-strip{id="quick-share" frames="13" caption="El diálogo de compartir, con el enlace del documento arriba y el modo de acceso debajo."}
::

## Tu texto sigue siendo Markdown

El documento es Markdown sin más, y **Archivo › Exportar › Markdown** lo descarga como archivo `.md`. El tema y los ajustes del documento van en un breve bloque de frontmatter al principio, que otras herramientas ignoran y que markoto vuelve a leer cuando importas el archivo. **Archivo › Importar** abre archivos `.md` y convierte a Markdown archivos Word, PDF, PowerPoint, Excel, HTML y EPUB.

## Límites

- **Sin modo sin conexión.** El editor necesita conexión para abrir un documento. Un corte breve mientras escribes no es problema: tus cambios se sincronizan en cuanto vuelve la conexión.
- **Editas el código fuente.** El lado izquierdo es texto Markdown con una barra de herramientas, no una vista de procesador de textos. La vista previa es de solo lectura.
- **Sin aplicación de escritorio.** markoto funciona en el navegador, en un ordenador o en un móvil.

¿Estás comparando editores? Mira markoto junto a [HackMD](/es/compare/hackmd) y [HedgeDoc](/es/compare/hedgedoc).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿El editor Markdown online es gratis?
    a: Sí. Escribir, compartir y exportar es gratis en markoto.app, con o sin cuenta.
  - q: ¿Tengo que registrarme?
    a: No. Puedes crear y compartir documentos sin cuenta. Se borran tras 30 días sin cambios. Con una cuenta gratuita, tus documentos se conservan y son privados hasta que los compartes.
  - q: ¿Se guarda mi texto?
    a: El ejemplo de esta página no se guarda. Un documento se guarda en el servidor mientras escribes, y cada cambio queda en su historial.
  - q: ¿Pueden editar varias personas a la vez?
    a: Sí. Todo el que abre el enlace ve en directo los cursores y los cambios de los demás, sin cuenta.
  - q: ¿Puedo descargar mi documento?
    a: Sí, como archivo Markdown o como PDF, desde el menú Archivo.
  - q: ¿Funciona en el móvil?
    a: Sí. En el móvil, el editor alterna entre la escritura y la vista previa en páginas.
---
::

::cta{title="Empieza a escribir en tu navegador." secondary-label="Leer la documentación" secondary-to="/docs/getting-started/quick-share"}
Un documento nuevo se abre en unos segundos. Sin registro.
::
