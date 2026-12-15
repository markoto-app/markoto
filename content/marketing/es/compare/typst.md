---
title: 'markoto vs Typst: ¿Markdown o tipografía?'
description: markoto y Typst frente a frente. Markdown o marcado de Typst, citas, control de la maquetación, comentarios, colaboración, precios y ubicación de los datos.
keywords:
  - markoto vs typst
  - alternativa a typst
  - typst alternativa
  - typst vs markdown
  - typst markdown
  - alternativa a la aplicación web de typst
# The Spanish hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Typst
navOrder: 70
updated: '2026-12-15'
reviewed: true
---

# markoto vs Typst

Los dos convierten texto plano en páginas PDF bien compuestas, y los dos tienen una aplicación web en la que varias personas editan a la vez. Te piden cosas distintas.

**Typst** es un lenguaje de composición tipográfica, una alternativa moderna a LaTeX. Escribes en el marcado de Typst, que tiene su propia sintaxis para encabezados, fórmulas y maquetación, además de un lenguaje de scripting de verdad, con funciones, bucles y condicionales. Las plantillas controlan cada detalle de la página, y gestiona bibliografías y citas. El compilador es de código abierto (Apache-2.0); la aplicación web de typst.app guarda los datos en Alemania.

**markoto** es un editor Markdown. Escribes el Markdown que probablemente ya conoces, eliges un tema de impresión y obtienes un resultado paginado que coincide con la vista previa. No hay nada nuevo que aprender, pero tienes mucho menos control sobre la maquetación del que da un lenguaje de composición tipográfica.

## Comparativa de funciones

::compare-facts{competitor="typst"}
::

## En qué es mejor Typst

- **Control de la maquetación.** Typst es un lenguaje de programación para documentos: puedes definir funciones, recorrer datos en bucle, calcular valores y construir cualquier maquetación que el autor de una plantilla pueda imaginar. markoto te da temas, un editor de temas y CSS personalizado, pero no puedes programar el documento.
- **Estilos de cita.** Typst lee archivos `.bib` de BibLaTeX y archivos de Hayagriva, y da formato a las citas en cualquier estilo CSL. markoto también lee BibTeX y CSL JSON, pero solo da formato en sus seis estilos incluidos (APA, Chicago autor-fecha, Harvard, IEEE, Vancouver, DIN 1505-2).
- **Plantillas.** Typst Universe, su colección de paquetes, tiene plantillas para artículos de revistas y congresos, tesis, informes, currículums y pósteres. markoto tiene una veintena de plantillas de documentos y dieciocho temas de impresión.
- **Diapositivas.** Typst tiene plantillas de presentación, y Pro añade un modo de presentación en la aplicación web. markoto hace documentos, no presentaciones.
- **Sin conexión y en local.** El compilador de Typst se ejecuta en tu propio ordenador desde la línea de comandos, y su código es abierto. markoto solo funciona en el navegador y necesita conexión.
- **Más formatos de salida.** PDF, PNG y SVG, y HTML de forma experimental. markoto exporta PDF y Markdown.
- **Sincronización con Git.** Typst Pro sincroniza los proyectos con GitHub y GitLab (marcado como experimental). markoto no tiene integración con Git.
- **Más espacio en el plan gratuito.** 200 MB y hasta 100 archivos por proyecto.

## En qué es mejor markoto

- **Nada que aprender.** Si sabes Markdown, puedes escribir en markoto. Typst tiene su propia sintaxis, también su propia notación matemática; las fórmulas de LaTeX no se pueden pegar tal cual. markoto usa la sintaxis matemática de LaTeX.
- **El Markdown sigue siendo Markdown.** Tu texto funciona en GitHub, en otros editores y en generadores de sitios estáticos. Typst solo lee Markdown mediante paquetes como cmarker.
- **Comentarios en el plan gratuito.** Hilos anclados al texto, para todos los que están en el documento. Typst tiene comentarios en Pro.
- **Cada cambio, con sus diferencias.** markoto registra cada edición, muestra qué ha cambiado y restaura cualquier estado anterior: hasta 30 días atrás en el plan gratuito de markoto.app, sin límite si lo autoalojas.
- **Diagramas Mermaid integrados.** Un bloque de código `mermaid` se convierte en un diagrama en la página.
- **Unirse sin cuenta.** Cualquiera que tenga el enlace puede editar un documento, si el propietario lo permite.
- **Asistente de IA.** El asistente de markoto edita el documento, responde en los comentarios y puede usar los archivos subidos a un espacio de trabajo.
- **Importación.** markoto convierte Word, PDF, PowerPoint, Excel, HTML y EPUB a Markdown.
- **Autoalojamiento para cualquiera.** markoto se instala en tu propio servidor con Docker Compose, gratis. La aplicación web de Typst en infraestructura propia se ofrece a organizaciones a partir de cinco miembros.

## Precios

En markoto.app el plan gratuito no cuesta nada, pero tiene límites (por ejemplo, 30 días de historial y 3 miembros por espacio de trabajo); Pro los amplía por 9 euros o francos suizos al mes (90 al año), y Team y Business cuestan 12 y 20 al mes por puesto para un espacio de trabajo ([precios](/es/pricing)). Las instancias autoalojadas no tienen límites de plan. La aplicación web de Typst es gratuita con límites; Pro cuesta 7,99 $ al mes, menos con facturación anual. Consulta la [página de precios de Typst](https://typst.app/pricing/) para ver el precio anual actual.

## Cuál elegir

Elige **Typst** para artículos, tesis y libros en los que importan el control de la maquetación y un estilo de cita concreto, si no te importa aprender un lenguaje nuevo para ello, o si quieres dejar LaTeX.

Elige **markoto** si prefieres escribir Markdown sin más, si un tema de impresión te da la maquetación que necesitas, o si tus coautores necesitan comentarios e historial sin un plan de pago.

## Pasar de uno a otro

No hay un conversor directo. Typst y Markdown comparten ideas (encabezados, énfasis, listas), pero la sintaxis es distinta: en Typst un encabezado es `= Título` y el énfasis es `_texto_`. Para pasar un documento Markdown a Typst, la herramienta de código abierto Pandoc puede convertirlo; para traer texto de Typst a markoto, reescribe el marcado como Markdown. Exporta un documento de markoto como Markdown para llevártelo a cualquier parte.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Typst puede leer Markdown?
    a: Por sí solo, no. Paquetes como cmarker convierten Markdown dentro de un documento de Typst. markoto trabaja directamente con Markdown.
  - q: ¿markoto admite citas o BibTeX?
    a: Sí. Importa un archivo BibTeX o CSL JSON (por ejemplo, una exportación de Zotero), añade obras por su DOI, cítalas como [@key] y elige APA, Chicago autor-fecha, Harvard, IEEE, Vancouver o DIN 1505-2. No hay otros estilos CSL disponibles.
  - q: ¿markoto es más fácil que Typst?
    a: Para quien sabe Markdown, sí, porque no hay nada nuevo que aprender. Typst te pide aprender su marcado y a cambio te da mucho más control sobre la maquetación.
  - q: ¿Dónde guardan los datos los dos servicios?
    a: markoto.app guarda los datos en OVHcloud, en Francia. Typst indica que su aplicación web guarda los datos en un centro de datos en Alemania.
  - q: ¿markoto es gratis?
    a: Sí. markoto.app tiene un plan gratuito, con comentarios, historial, colaboración y exportación a PDF incluidos. Los planes de pago (Pro para una persona, Team y Business por puesto para un espacio de trabajo) amplían los límites. Autoalojarlo también es gratis.
---
::

::cta{title="Escribe en Markdown, obtén páginas." secondary-label="Todas las comparativas" secondary-to="/es/compare"}
Empieza un documento, elige un tema de impresión y descarga el PDF. Sin registro.
::

<!-- Sources for our own periodic fact checks (content/compare/typst.yml), not shown on the page:
::compare-sources{competitor="typst"}
::
-->

::compare-note{competitor="typst"}
::
