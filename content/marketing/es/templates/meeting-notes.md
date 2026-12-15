---
title: Plantilla de acta de reunión en Markdown
description: Plantilla de acta de reunión en Markdown con orden del día, decisiones, tareas con responsable y preguntas abiertas. Escribidla juntos y compartidla en PDF.
keywords:
  - plantilla acta de reunión
  - plantilla notas de reunión
  - acta de reunión markdown
  - modelo de acta de reunión
  - plantilla de tareas y acuerdos
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de acta de reunión"
updated: '2026-12-15'
reviewed: true
---

# Plantilla de acta de reunión en Markdown

Una buena acta de reunión responde a tres preguntas una semana después: qué se decidió, quién hace qué y para cuándo, y qué sigue abierto. Esta plantilla de notas de reunión tiene una sección para cada una, además del orden del día y un breve registro del debate.

Aquí está rellenada para una reunión semanal inventada. Edítala y verás cambiar las páginas.

::try-it{theme="modern" height="640"}
---
source: |
  # Reunión semanal de producto

  **Fecha:** 4/11/2026\
  **Asistentes:** Carmen, Javier, Lucía, Tomás\
  **Objetivo:** Decidir si la función de exportación sale este mes

  ## Orden del día

  - Función de exportación: estado y decisión de salida (15 min)
  - Incidencias de soporte de la semana pasada (10 min)

  ## Debate

  ### Función de exportación

  La exportación a PDF pasa todas las pruebas salvo las tablas largas, que se cortan mal en algunas páginas. Javier tiene un arreglo en revisión. Lucía preguntó si hace falta una etiqueta de beta; a nadie le pareció necesario.

  ### Incidencias de soporte

  31 incidencias, frente a las 44 anteriores. La mayoría eran por correos de restablecimiento de contraseña que acababan en spam.

  ## Decisiones

  - La función de exportación sale el 18 de noviembre, sin etiqueta de beta.
  - Esta semana pasamos los correos de restablecimiento de contraseña al nuevo dominio de envío.

  ## Tareas

  - [ ] Javier: integrar el arreglo de las tablas largas (7 nov)
  - [ ] Lucía: redactar la nota de la versión (14 nov)
  - [ ] Tomás: cambiar el dominio de envío (8 nov)

  ## Preguntas abiertas

  - ¿Anunciamos la exportación por correo o solo en el registro de cambios? (Carmen)
---
::

::cta{title="Empieza tu próxima reunión con esta plantilla." label="Usar esta plantilla" template="meeting-notes" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de notas de reunión seleccionada. Empieza con los mismos encabezados y una nota en cada sección que dice qué va ahí.
::

## Qué incluye

- **Fecha, asistentes y objetivo.** Tres líneas al principio. El objetivo es una sola frase, como «Decidir si X sale antes de Y».
- **Orden del día.** Los temas en orden, con un tiempo asignado si la reunión va justa.
- **Debate.** Un subtítulo por punto del orden del día: qué se planteó y qué dudas surgieron, no una transcripción.
- **Decisiones.** Un punto por decisión. Un tema aplazado se anota como aplazado.
- **Tareas.** Una lista de tareas con la forma `- [ ] Responsable: acción (fecha límite)`. Toda tarea tiene un responsable.
- **Preguntas abiertas.** Lo que necesita respuesta antes de la próxima reunión, y quién se encarga de conseguirla.

La plantilla en sí es el esquema vacío. Las notas grises bajo cada encabezado dicen qué va ahí y nunca aparecen en la vista previa ni en el PDF.

::flow-strip{id="start-from-a-template" frames="16" caption="Un documento nuevo a partir de la plantilla de notas de reunión: los encabezados ya están, y las notas grises del editor dicen qué escribir en cada sección."}
::

## Para quién es

Para equipos que toman notas en un documento compartido durante la reunión. Todos los que tienen el enlace pueden escribir a la vez y ven los cursores de los demás. Después, comparte un enlace de solo lectura o envía el PDF a quienes no estuvieron.

## Cómo trabajar con ella

- **Escribid juntos.** Abre el documento en la pantalla compartida y deja que cada persona añada sus propias tareas.
- **Marca las tareas.** Cambia `[ ]` por `[x]` cuando una tarea esté hecha; la vista previa la muestra marcada.
- **Mantén una serie.** Con una cuenta, duplica las notas de la semana pasada (**Archivo › Duplicar…**) para conservar los asistentes y los puntos fijos del orden del día.
- **Mira quién cambió qué.** El registro de actividad recoge cada edición, y se puede restaurar cualquier estado anterior. En el plan gratuito de markoto.app, el historial llega hasta 30 días atrás; una instancia autoalojada no tiene límite.
- **Pide un resumen a la IA.** Con una cuenta, el asistente de escritura puede convertir el debate en un resumen breve para quienes se perdieron la reunión.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Pueden escribir el acta varias personas a la vez?
    a: Sí. Todos los que tienen el enlace editan el mismo documento en directo, cada uno con su cursor. Con una cuenta también puedes invitar a la gente a un espacio de trabajo.
  - q: ¿Cómo envío el acta a quienes no estuvieron?
    a: Comparte un enlace de solo lectura, o descarga el PDF con Archivo › Exportar › PDF y envíalo.
  - q: ¿Las tareas se sincronizan con un gestor de tareas?
    a: No. Son una lista de tareas de Markdown dentro del documento; no hay integración con Jira, Asana ni herramientas parecidas.
  - q: ¿Hay una plantilla para reuniones periódicas?
    a: Usa la misma plantilla cada vez o, con una cuenta, duplica el documento de la reunión anterior para que se mantengan los asistentes y los puntos fijos del orden del día.
---
::

::cta{title="Un acta que todos pueden escribir a la vez." label="Usar esta plantilla" template="meeting-notes"}
Gratis en markoto.app, sin registro.
::
