---
title: Plantilla de documento de diseño y RFC
description: Plantilla de documento de diseño en Markdown con cabecera de estado, objetivos, propuesta con diagrama, alternativas, decisiones y despliegue. Con PDF.
keywords:
  - plantilla documento de diseño
  - plantilla design doc
  - plantilla rfc markdown
  - documento de diseño técnico plantilla
  - design doc pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de documento de diseño"
updated: '2026-12-15'
reviewed: true
---

# Plantilla de documento de diseño y RFC en Markdown

Un documento de diseño (*design doc*) propone un cambio y deja que los revisores lo acepten o lo cuestionen sección a sección. Esta plantilla tiene las secciones que lo hacen posible: una cabecera de estado, la motivación, los objetivos y lo que queda fuera, la propuesta, las alternativas que has considerado, las decisiones que pides, un plan de despliegue, los riesgos y las preguntas abiertas.

Abajo tienes un documento de diseño breve para un cambio inventado. El diagrama es un bloque Mermaid escrito en el código fuente.

::try-it{theme="design-doc" height="760"}
---
source: |
  # Envío de correos mediante una cola

  | | |
  |---|---|
  | **Estado** | En revisión |
  | **Autores** | Carmen |
  | **Revisores** | Javier (plataforma) |
  | **Fecha límite de decisión** | 2/12/2026 |

  # Resumen

  Enviar los correos dentro de la petición ralentiza el pago y hace que se pierdan correos cuando el proveedor no responde a tiempo. Proponemos poner los correos en una cola y enviarlos desde un proceso aparte.

  # Objetivos

  - Latencia del pago por debajo de 300 ms en el percentil 95.
  - Ningún correo perdido en una caída del proveedor de hasta una hora.

  ## Fuera del alcance

  - Cambiar de proveedor de correo.

  # Propuesta

  ```mermaid
  flowchart LR
    A[Pago] --> B[(Cola)]
    B --> C[Proceso de correo]
    C --> D[Proveedor]
  ```

  # Alternativas consideradas

  | | A: Enviar en la petición | **B: Cola (propuesta)** | C: No hacer nada |
  |---|---|---|---|
  | Esfuerzo | Ninguno | 2 semanas | Ninguno |
  | Riesgo | Correos perdidos | Bajo | Correos perdidos |

  # Decisiones

  **D1.** Usar la cola de trabajos que ya existe, no un servicio nuevo.

  # Preguntas abiertas

  - [ ] ¿Reintentamos durante 24 horas o durante 72? (Responsable: Javier)
---
::

::page-shots{caption="La primera página de la plantilla de documento de diseño: bloque de título y cabecera de estado."}
---
pages:
  - src: /template-thumbs/design-doc.webp
    alt: Primera página de la plantilla de documento de diseño con un bloque de título, una tabla de estado y la sección de resumen.
---
::

::cta{title="Empieza tu documento de diseño con esta plantilla." label="Usar esta plantilla" template="design-doc" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de documento de diseño seleccionada: el texto y el tema Documento de diseño / RFC a la vez. Cada sección empieza con una indicación breve.
::

## Qué incluye

- **Cabecera de estado.** Una tabla con el estado (borrador, en revisión, aceptado, rechazado, sustituido), los autores, los revisores, las fechas, la incidencia de seguimiento y la fecha límite de decisión.
- **Resumen y motivación.** Un párrafo para quien no va a leer nada más, y después el estado actual, las pruebas y las restricciones.
- **Objetivos y fuera del alcance.** Resultados que puedas comprobar tras el despliegue, y lo que dejas fuera a propósito.
- **Propuesta.** Una visión general con un diagrama, y después una sección por cada parte del diseño: modelo de datos, API, migración, gestión de fallos.
- **Alternativas consideradas.** Una tabla comparativa con la opción propuesta en negrita, incluida la de «no hacer nada».
- **Decisiones.** Las decisiones que pides a los revisores que acepten, etiquetadas D1, D2, para que los comentarios puedan referirse a ellas.
- **Despliegue, riesgos y preguntas abiertas.** Fases con criterios de salida, una tabla de riesgos y una lista de tareas con preguntas y sus responsables.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Revísalo donde se escribe

- **Comentarios sobre un pasaje.** Los revisores seleccionan una frase y comentan, y tú respondes o resuelves en el mismo sitio. Los hilos siguen unidos al texto cuando cambia.
- **Edición en directo.** Varios autores escriben a la vez y ven los cursores de los demás.
- **Historial.** El registro de actividad muestra quién cambió qué y cuándo, y se puede restaurar cualquier estado anterior. En el plan gratuito de markoto.app, el historial llega hasta 30 días atrás; una instancia autoalojada no tiene límite.
- **Código y diagramas.** Bloques de código con resaltado de sintaxis, y Mermaid para diagramas de flujo, de secuencia y otros, dibujados en la página.
- **PDF.** Exporta un PDF paginado para la reunión de revisión o para el archivo.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Los revisores pueden comentar frases concretas?
    a: Sí. Cualquiera con acceso de edición puede seleccionar un pasaje y comentar, responder y resolver hilos. Los comentarios siguen unidos al texto cuando el documento cambia.
  - q: ¿Puedo dibujar diagramas?
    a: "Sí, con Mermaid en un bloque de código delimitado: los diagramas de flujo, de secuencia, de estados, de Gantt y otros se dibujan en la página, en la vista previa y en el PDF."
  - q: ¿Se sincroniza con Git o GitHub?
    a: No. El documento vive en markoto. Puedes descargarlo como archivo Markdown y hacer commit de ese archivo.
  - q: ¿Puedo llevar un registro de las decisiones?
    a: La sección de decisiones y la cabecera de estado forman parte del documento, y el registro de actividad recoge cada edición. Pon el estado en «aceptado» cuando se tome la decisión y conserva el documento como registro.
---
::

::cta{title="Propón el cambio en un documento que la gente pueda revisar." label="Usar esta plantilla" template="design-doc"}
Gratis en markoto.app, sin registro.
::
