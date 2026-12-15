---
title: 'markoto vs HedgeDoc: funciones, hosting y licencia'
description: markoto y HedgeDoc comparados en licencia, autoalojamiento, servicio alojado, modo de diapositivas, exportación a PDF e historial. Datos comprobados.
keywords:
  - markoto vs hedgedoc
  - alternativa a hedgedoc
  - hedgedoc alternativa
  - editor markdown autoalojado
  - hedgedoc exportar pdf
# The Spanish hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HedgeDoc
navOrder: 20
updated: '2026-12-14'
reviewed: true
---

# markoto vs HedgeDoc

HedgeDoc y markoto son editores Markdown colaborativos en tiempo real que puedes ejecutar en tu propio servidor.

**HedgeDoc** es un proyecto de código abierto bajo la AGPL-3.0, mantenido por su comunidad. Es una opción habitual para notas compartidas y diapositivas en un servidor propio. No hay un servicio alojado oficial, solo una instancia de demostración. La versión 1.x es estable y está en mantenimiento; la versión 2 es una reescritura en desarrollo.

**markoto** tiene el código fuente disponible (*source-available*) y funciona además como servicio alojado, markoto.app, con los datos guardados en la UE. Está pensado para documentos que se imprimen o se envían en PDF: su vista previa muestra el documento en páginas, y el PDF coincide con ella.

## Comparativa de funciones

::compare-facts{competitor="hedgedoc"}
::

## En qué es mejor HedgeDoc

- **Licencia de código abierto.** HedgeDoc es AGPL-3.0, una licencia de código abierto aprobada por la OSI. markoto usa la Functional Source License (FSL-1.1): puedes leerlo, modificarlo y autoalojarlo, pero no ofrecerlo como servicio competidor. Cada versión pasa a Apache-2.0 dos años después de su publicación.
- **Modo de diapositivas.** HedgeDoc presenta una nota como diapositivas con reveal.js. markoto no tiene modo de diapositivas.
- **Más tipos de diagramas.** HedgeDoc dibuja Graphviz, diagramas de flujo, diagramas de secuencia y notación musical ABC además de Mermaid. markoto solo dibuja Mermaid.
- **Descarga en HTML.** HedgeDoc guarda las notas en HTML además de en Markdown.
- **Proyecto comunitario.** HedgeDoc lo desarrolla una comunidad de forma abierta. markoto es un producto nuevo que desarrolla una sola empresa.
- **Instalación más pequeña.** El ejemplo de instalación con Docker de HedgeDoc son la aplicación y una base de datos Postgres. markoto ejecuta varios servicios (aplicación, servidor de sincronización, Postgres, Valkey, almacenamiento S3, una pasarela de IA, un generador de PDF y un conversor de documentos) y necesita unos 6 GB de RAM. Si solo necesitas notas compartidas, HedgeDoc da menos trabajo.

## En qué es mejor markoto

- **Exportación a PDF.** markoto genera en el servidor un PDF paginado, con temas de impresión, portada, encabezados, pies y números de página. HedgeDoc retiró su exportación a PDF por motivos de seguridad y recomienda la función de impresión del navegador; sus preguntas frecuentes sitúan su regreso, como pronto, en HedgeDoc 2.1.
- **Vista previa paginada y temas.** markoto muestra páginas A4 o Letter mientras escribes. Los temas fijan las fuentes, los colores, los márgenes y las columnas, y se pueden guardar y compartir en un espacio de trabajo.
- **Una opción alojada.** Si no quieres administrar un servidor, markoto.app tiene un plan gratuito y guarda tus datos en la UE (OVHcloud, Francia).
- **Espacios de trabajo y comentarios.** Los equipos comparten documentos en espacios de trabajo con roles de administrador, editor y lector, y debaten sobre pasajes concretos en hilos de comentarios.
- **Asistente de escritura con IA.** El asistente de markoto edita el documento, responde en los comentarios y puede usar los archivos subidos a un espacio de trabajo. Quien lo autoaloja elige el proveedor de IA, incluidos modelos locales.
- **Importación.** markoto convierte DOCX, PDF, PPTX, XLSX, HTML y EPUB a Markdown.

## Cuál elegir

Elige **HedgeDoc** si necesitas una licencia de código abierto aprobada por la OSI, si quieres diapositivas a partir de tus notas, o si quieres el servidor más ligero posible para notas compartidas.

Elige **markoto** si tus documentos tienen que salir como PDF con buen aspecto, si quieres una opción alojada además del autoalojamiento, o si quieres espacios de trabajo y un asistente de IA en la misma herramienta.

## Pasar de HedgeDoc a markoto

Descarga una nota de HedgeDoc como Markdown e impórtala con **Archivo › Importar**, o pégala en un documento nuevo. El Markdown estándar, las tablas, las notas al pie, las fórmulas de LaTeX y los diagramas Mermaid se conservan. La sintaxis propia de HedgeDoc, como los separadores de diapositivas o los contenidos incrustados, aparece como texto sin formato.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿markoto es de código abierto como HedgeDoc?
    a: No. markoto tiene el código fuente disponible (source-available) bajo la Functional Source License (FSL-1.1), que pasa a Apache-2.0 dos años después de cada versión. HedgeDoc es código abierto bajo la AGPL-3.0.
  - q: ¿Puedo autoalojar markoto?
    a: Sí, gratis. Un script de instalación lo deja montado con Docker Compose en un servidor Linux con unos 6 GB de RAM.
  - q: ¿markoto exporta a PDF?
    a: Sí. El PDF se genera en el servidor a partir de la misma maquetación paginada que ves en la vista previa.
  - q: ¿markoto tiene modo de diapositivas?
    a: No. markoto hace documentos paginados, no presentaciones.
---
::

::cta{title="Mira tus notas de HedgeDoc en páginas." label="Leer la guía de autoalojamiento (en inglés)" to="/docs/self-hosting" secondary-label="Todas las comparativas" secondary-to="/es/compare"}
O prueba antes markoto.app, gratis y sin registro.
::

<!-- Sources for our own periodic fact checks (content/compare/hedgedoc.yml), not shown on the page:
::compare-sources{competitor="hedgedoc"}
::
-->

::compare-note{competitor="hedgedoc"}
::
