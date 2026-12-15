---
title: Plantilla de informe en Markdown, con PDF
description: "Plantilla de informe en Markdown para informes trimestrales, anuales y de proyecto: portada, índice, cifras clave, gráficos y notas al pie, en un PDF paginado."
keywords:
  - plantilla informe
  - plantilla de informe markdown
  - plantilla informe trimestral
  - informe de proyecto markdown
  - markdown a pdf informe
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de informe"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de informe en Markdown, impresa en páginas

Un informe se lee en papel o en PDF, así que la maquetación importa tanto como el texto: una portada, una tabla de contenidos con números de página, tablas bien alineadas, gráficos y notas al pie de la página. En markoto lo escribes todo en Markdown y la vista previa te va mostrando las páginas.

Estas páginas son de un informe trimestral de 12 páginas escrito en markoto para una empresa de software inventada. El texto es Markdown; el gráfico es un diagrama Mermaid escrito en el código fuente; el tema añade el encabezado y los números de página.

::page-shots{caption="Tres páginas del informe trimestral de ejemplo: el resumen ejecutivo con notas al pie, las tablas de cifras clave y de ingresos, y un gráfico de barras dibujado a partir de números del código fuente."}
---
pages:
  - src: /tour/light/share/sharePdf-0-720.webp
    small: /tour/light/share/sharePdf-0-400.webp
    alt: Página de informe con el resumen ejecutivo, una lista de puntos destacados y dos notas al pie de la página.
  - src: /tour/light/share/sharePdf-1-720.webp
    small: /tour/light/share/sharePdf-1-400.webp
    alt: Página de informe con una tabla de cifras clave, un recuadro de nota y una tabla de ingresos por segmento.
  - src: /tour/light/share/sharePdf-2-720.webp
    small: /tour/light/share/sharePdf-2-400.webp
    alt: Página de informe con un gráfico de barras y líneas de los ingresos trimestrales y una tabla de ingresos por región.
---
::

::cta{title="Empieza tu informe con esta plantilla." label="Usar esta plantilla" template="report" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de informe seleccionada. Viene con el tema Informe corporativo, que tiene portada. La plantilla es el esquema del informe de arriba, con una indicación breve en cada sección.
::

## Qué incluye

- **Portada y tabla de contenidos.** El tema compone la portada con el título del documento, un subtítulo, la fecha y los autores. `[[toc]]` enumera las secciones con sus números de página.
- **Resumen ejecutivo.** Media página para quienes no pasan de ahí: qué ha ocurrido, las tres cifras que importan, qué quieres que decidan.
- **Puntos destacados.** De cuatro a seis puntos, cada uno una afirmación en negrita con la cifra que la respalda.
- **Cifras clave.** Una tabla con este periodo, el periodo anterior, el mismo periodo del año pasado y la variación.
- **Resultados.** Una subsección por área, y cada una empieza con su cifra.
- **Riesgos y perspectivas**, y después un **anexo** para definiciones y tablas completas, tras un salto de página.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Qué usa el informe de arriba

- **Tablas con cifras alineadas a la derecha**, incluida una tabla ancha con letra más pequeña.
- **Gráficos**: `xychart-beta` de Mermaid para barras y líneas, además de `pie` y `flowchart`, dibujados con los colores del tema.
- **Notas al pie** que se imprimen al pie de su página.
- **Avisos** (`> [!NOTE]`, `> [!WARNING]`) para las observaciones que deben destacar.
- **Un tema personalizado**: IBM Plex Sans para el texto, Source Serif 4 para los encabezados, un encabezado, «página / páginas» en el pie y unas pocas líneas de CSS personalizado para las figuras.

La plantilla, en cambio, se abre con el tema incluido **Informe corporativo**. Cambia las fuentes, los colores, el encabezado y el pie en el tema del documento, y guarda el resultado como tu propio preajuste para reutilizarlo en el próximo informe.

## Para quién es

Para equipos de finanzas y operaciones que escriben informes trimestrales o para el consejo, responsables de proyecto que escriben informes de seguimiento, y consultores y analistas que entregan un informe en PDF. Varias personas pueden escribir secciones distintas a la vez, comentar las cifras y restaurar una versión anterior.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿El PDF se ve como la vista previa?
    a: Sí. La vista previa y el PDF usan la misma maquetación y el mismo tema, así que las páginas se cortan en los mismos sitios, incluidas la portada y la tabla de contenidos.
  - q: ¿Puedo añadir gráficos?
    a: Sí. Escribe un diagrama Mermaid en el código fuente, por ejemplo un bloque xychart-beta con tus números, y se dibuja en la página con los colores del tema.
  - q: ¿Puedo poner nuestro logotipo en la portada y en el encabezado?
    a: Sí, con una cuenta, porque los logotipos son archivos subidos. El tema tiene un logotipo para la portada y un espacio para una imagen en el encabezado y en el pie.
  - q: ¿Puedo reutilizar el diseño cada trimestre?
    a: Sí. Guarda el tema como tu propio preajuste, o duplica el informe del trimestre pasado y actualiza las cifras. Ambas cosas requieren una cuenta.
---
::

::cta{title="Escribe el informe una vez, imprímelo cada trimestre." label="Usar esta plantilla" template="report"}
Gratis en markoto.app, sin registro.
::
