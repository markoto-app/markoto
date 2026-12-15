---
title: 'markoto vs HackMD: una alternativa a HackMD'
description: markoto y HackMD frente a frente. Límites de colaboración, modo de diapositivas, GitHub, exportación a PDF, autoalojamiento y dónde se guardan tus datos.
keywords:
  - markoto vs hackmd
  - alternativa a hackmd
  - hackmd alternativa
  - hackmd comparativa
  - editor markdown colaborativo
# The Spanish hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HackMD
navOrder: 10
updated: '2026-12-15'
reviewed: true
---

# markoto vs HackMD

HackMD y markoto son editores Markdown colaborativos en el navegador: varias personas escriben a la vez en la misma nota y ven los cursores de las demás. La diferencia está en para qué sirve la nota.

**HackMD** está hecho para notas de equipo y documentación: actas de reunión, especificaciones, README, presentaciones y libros formados por notas enlazadas, con sincronización con GitHub para tener las notas junto al código.

**markoto** está hecho para documentos que acaban siendo páginas: informes, artículos, propuestas, material para repartir. Su vista previa muestra el documento en páginas impresas, y el PDF coincide con esa vista previa. Se puede autoalojar, y markoto.app guarda tus datos en la UE.

## Comparativa de funciones

::compare-facts{competitor="hackmd"}
::

## En qué es mejor HackMD

- **Modo de diapositivas y modo libro.** HackMD convierte una nota en una presentación y enlaza notas para formar un libro. markoto no tiene ninguna de las dos cosas.
- **Sincronización con GitHub.** HackMD envía las notas a un repositorio de GitHub (20 envíos al mes en Free). markoto no tiene integración con Git ni con GitHub; descargas el Markdown y haces el commit tú.
- **Más tipos de diagramas.** HackMD dibuja Graphviz, PlantUML, Vega-Lite, notación musical y más. markoto solo dibuja Mermaid.
- **Descarga en HTML.** HackMD descarga las notas en HTML además de en Markdown.
- **Madurez y certificación.** HackMD es el producto con más trayectoria y declara tener la certificación SOC 2. markoto es nuevo y no tiene ninguna certificación.

## En qué es mejor markoto

- **Vista previa paginada y PDF en todos los planes.** markoto muestra páginas A4 o Letter mientras escribes, con temas de impresión, portada, encabezados, pies y números de página. El PDF se genera en el servidor a partir de la misma maquetación. HackMD incluye la exportación a PDF en su plan Prime.
- **Sin tope de colaboradores por enlace.** Cualquiera que tenga un enlace de edición puede unirse a un documento de markoto, sin cuenta y con cualquier plan. Un espacio de trabajo en el plan gratuito de markoto.app admite hasta 3 personas, igual que el plan gratuito de HackMD (hasta 3 compañeros de equipo y 3 invitados); los planes de pago permiten más.
- **Modo de sugerencias.** Los colaboradores proponen cambios que quienes editan el documento aceptan o rechazan, y un propietario puede exigir sugerencias. El modo «Suggest edit» de HackMD está en beta.
- **Historial edición por edición.** markoto registra cada edición, muestra qué ha cambiado y restaura cualquier estado anterior: hasta 30 días atrás en el plan gratuito de markoto.app, sin límite si lo autoalojas. El plan gratuito de HackMD conserva las 10 últimas versiones.
- **Asistente de escritura con IA.** El asistente de markoto edita el documento directamente, responde en los comentarios y puede usar los archivos que subas a un espacio de trabajo. Funciona con tu propio proveedor de IA, o con una pequeña asignación mensual gratuita en markoto.app.
- **Autoalojamiento para todo el mundo.** markoto tiene el código fuente disponible (*source-available*) y se instala con un script y Docker Compose. HackMD ofrece el despliegue en infraestructura propia en su plan Enterprise.
- **Datos en la UE.** markoto.app guarda los documentos en OVHcloud, en Francia, y usa proveedores de IA con sede en la UE.
- **Importación.** markoto convierte DOCX, PDF, PPTX, XLSX, HTML y EPUB a Markdown.

## Cuál elegir

Elige **HackMD** si tus notas viven junto al código en GitHub, si haces presentaciones a partir de tus notas, o si necesitas tipos de diagramas más allá de Mermaid, como Graphviz o PlantUML.

Elige **markoto** si el resultado tiene que ser un PDF bien maquetado, si más de tres personas tienen que editar un documento por enlace sin pagar, o si tus datos tienen que quedarse en la UE o en tu propio servidor.

## Pasar de HackMD a markoto

Descarga una nota de HackMD como Markdown y ábrela en markoto con **Archivo › Importar**, o pega el texto en un documento nuevo. El Markdown estándar, las tablas, las notas al pie, las fórmulas compatibles con KaTeX y los diagramas Mermaid se conservan. La sintaxis propia de HackMD, como los separadores de diapositivas o los contenidos incrustados, aparece como texto sin formato.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿markoto es gratis?
    a: Sí. markoto.app tiene un plan gratuito, con la exportación a PDF incluida y sin límite de personas que editan un documento a través de su enlace; un espacio de trabajo gratuito admite hasta 3 personas. Los planes de pago (Pro para una persona, Team y Business por puesto para un espacio de trabajo) amplían los límites. Autoalojarlo también es gratis.
  - q: ¿markoto tiene un modo de diapositivas como HackMD?
    a: No. markoto hace documentos paginados y PDF, no presentaciones.
  - q: ¿markoto se puede sincronizar con GitHub?
    a: No. Puedes descargar cualquier documento como archivo Markdown y hacer el commit tú, pero no hay sincronización automática.
  - q: ¿markoto es de código abierto?
    a: markoto tiene el código fuente disponible (source-available) bajo la Functional Source License (FSL-1.1). Cada versión pasa a Apache-2.0 dos años después de publicarse. Hoy no es una licencia de código abierto aprobada por la OSI.
  - q: ¿Necesito una cuenta?
    a: No. Puedes escribir y compartir un documento sin iniciar sesión. Con una cuenta eres propietario de tus documentos y puedes usar los espacios de trabajo y el asistente de IA.
---
::

::cta{title="Prueba markoto con una de tus notas de HackMD." secondary-label="Todas las comparativas" secondary-to="/es/compare"}
Pega el Markdown en un documento nuevo y míralo en páginas. Gratis en markoto.app, sin registro.
::

<!-- Sources for our own periodic fact checks (content/compare/hackmd.yml), not shown on the page:
::compare-sources{competitor="hackmd"}
::
-->

::compare-note{competitor="hackmd"}
::
