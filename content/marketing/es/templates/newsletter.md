---
title: Plantilla de boletín en Markdown, con PDF
description: Plantilla de boletín impreso en Markdown con cabecera, dos columnas, artículo principal, cita destacada, agenda y breves, en PDF para asociaciones y colegios.
keywords:
  - plantilla boletín
  - plantilla boletín informativo
  - plantilla boletín asociación
  - plantilla boletín escolar pdf
  - boletín para imprimir
  - newsletter markdown pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de boletín"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de boletín en Markdown

El boletín de una asociación, un colegio o un barrio muchas veces se imprime o se envía en PDF. Esta plantilla compone un número como un pequeño periódico: una cabecera con el nombre del boletín, la línea del número, un artículo principal con una cita destacada, una tabla de fechas y una lista de breves, a dos columnas.

Abajo tienes un número escrito con el tema **Boletín**. Edita el texto y las columnas se recolocan.

::try-it{theme="newsletter" height="760"}
---
source: |
  # La Gaceta de Valhondo

  **Número 4 · Noviembre de 2026 · Edita la Asociación de Vecinos de Valhondo**

  ---

  # El horno abre en marzo

  Después de dos años sin panadero, Valhondo volverá a tener pan. La cooperativa alcanzó la semana pasada su objetivo de 400 participaciones de socios, y el lunes se firmó el alquiler de la antigua lechería.

  > «Haremos pan seis días a la semana».

  Todavía es posible hacerse socio hasta final de año. Una participación cuesta 450 euros.

  # Agenda

  | Fecha | Hora | Acto | Lugar |
  |---|---|---|---|
  | Sáb. 14 nov. | 10:00 | Fiesta de la sidra | Plaza Mayor |
  | Mié. 18 nov. | 19:30 | Asamblea de la asociación | Centro cívico |

  > [!NOTE]
  > El centro cívico está cerrado por obras hasta el 16 de noviembre; la asamblea se traslada al colegio.

  # Breves

  - **Basuras:** La recogida pasa a los martes desde diciembre.
  - **Coro:** Se admiten nuevas voces los jueves por la tarde.

  ---

  *La Gaceta de Valhondo sale cuatro veces al año. Colaboraciones a gaceta@example.org.*
---
::

::page-shots{caption="La primera página de la plantilla de boletín: cabecera, línea del número y un artículo principal a dos columnas."}
---
pages:
  - src: /template-thumbs/newsletter.webp
    alt: Primera página de la plantilla de boletín con una cabecera, la línea del número y un artículo principal compuesto a dos columnas.
---
::

::cta{title="Empieza tu próximo número con esta plantilla." label="Usar esta plantilla" template="newsletter" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de boletín seleccionada: el texto y el tema Boletín a la vez.
::

## Qué incluye

- **Cabecera y línea del número.** El título del documento pasa a ser el nombre del boletín; la línea en negrita de debajo lleva el número, el mes y quién lo edita, y la línea horizontal que la sigue cierra la cabecera.
- **Artículo principal.** De 250 a 400 palabras, con una cita destacada que repite en letra grande una frase corta del artículo.
- **Segundo artículo.** Una pieza más corta que termina explicando cómo pueden participar los lectores.
- **Agenda.** Una tabla de actos por orden de fecha y un recuadro de nota para un aviso práctico.
- **Breves.** Noticias cortas que empiezan con una etiqueta en negrita.
- **Pie.** Quién escribe el boletín, cada cuánto sale y adónde se envían las colaboraciones.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor, nunca en el PDF.

## Qué te da Markdown aquí

- **Fotos.** Pon una imagen justo debajo de un titular con `![Pie de foto.](imagen){width=100%}`. Subir imágenes requiere una cuenta.
- **Dos columnas**, de las que se encarga el tema, con el titular de cada artículo a lo ancho de ambas.
- **Varias personas escribiendo.** El tesorero añade las fechas y la redactora el artículo principal, todo en el mismo documento y a la vez.

## Cómo enviarlo

Descarga el PDF e imprímelo o envíalo por correo. O publica el número como página web: una instantánea en su propia dirección que cualquiera puede leer en un navegador, también en el móvil. markoto no envía correos; hace el número, y tú lo distribuyes.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿markoto envía el boletín por correo?
    a: No. markoto genera el número como PDF o como página web. El PDF o la dirección de la página los envías tú.
  - q: ¿Pueden escribir un número varias personas?
    a: Sí. Todos los que tienen el enlace editan el mismo documento en directo y ven los cursores de los demás. Los comentarios y el historial de cambios están incluidos.
  - q: ¿Puedo añadir fotos?
    a: Sí, con una cuenta. Arrastra una imagen al documento, o usa la sintaxis de imagen de Markdown con un ancho. Sin cuenta no puedes subir imágenes.
  - q: ¿Puedo usar el mismo diseño para el próximo número?
    a: Sí. Con una cuenta, duplica el último número y sustituye el texto, o conserva el diseño de la plantilla como tema guardado.
---
::

::cta{title="Un boletín de asociación que se imprime como tal." label="Usar esta plantilla" template="newsletter"}
Gratis en markoto.app, sin registro.
::
