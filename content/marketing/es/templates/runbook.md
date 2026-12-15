---
title: Plantilla de runbook de guardia en Markdown
description: Plantilla de runbook en Markdown con niveles de gravedad, un procedimiento por alerta, contactos de escalado y referencia rápida. Con secciones numeradas y PDF.
keywords:
  - plantilla runbook
  - runbook de guardia plantilla
  - runbook de incidentes markdown
  - plantilla runbook operaciones pdf
  - plantilla procedimiento de alertas
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de runbook"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de runbook de guardia en Markdown

Un runbook lo lee a las tres de la madrugada alguien que no lo ha escrito. Esta plantilla está hecha para ese lector: primero los niveles de gravedad, después un procedimiento por alerta, con el nombre que le da el sistema de avisos y con los comandos en bloques de código, y luego los contactos de escalado y una referencia rápida de paneles y comandos.

Abajo tienes un runbook breve para un servicio inventado. El tema numera las secciones, así que «mira el 3.1» funciona en una llamada.

::try-it{theme="runbook" height="760"}
---
source: |
  # Runbook del servicio de pagos

  # Cómo usar este runbook

  Para quien está de guardia en el servicio de pagos. Busca en Procedimientos la alerta que te ha avisado y sigue los pasos en orden.

  > [!IMPORTANT]
  > Si hay clientes afectados y no has encontrado la causa en 15 minutos, declara un incidente y avisa a quien coordina incidentes.

  # Niveles de gravedad

  | Nivel | Definición | Respuesta |
  |---|---|---|
  | SEV-1 | Los clientes no pueden pagar | Avisar a quien coordina incidentes |
  | SEV-2 | Pagos lentos o con fallos parciales | Arreglar en menos de una hora |

  # Procedimientos

  ## CheckoutErrorRateHigh

  **Alerta:** Más del 2 % de las peticiones de pago fallan durante 5 minutos.

  1. Mira en el panel qué componente falla.
  2. Revisa el despliegue más reciente:
     ```bash
     kubectl rollout history deployment/checkout
     ```
  3. Si la causa es el despliegue, reviértelo.
  4. Confirma que la alerta se apaga en unos minutos. Si no, escala.

  > [!WARNING]
  > No reinicies los procesos de pago mientras haya pedidos en curso.

  # Escalado

  | Área | Primer contacto | Horario |
  |---|---|---|
  | Coordinación de incidentes | Responsable de guardia | 24/7 |
  | Pagos | Responsable del equipo de pagos | 08:00-18:00 |
---
::

::page-shots{caption="La primera página de la plantilla de runbook: el bloque de título con los servicios, el equipo y la fecha, y después la primera sección."}
---
pages:
  - src: /template-thumbs/runbook.webp
    alt: Primera página de la plantilla de runbook con un bloque de título que enumera los servicios cubiertos y una primera sección numerada.
---
::

::cta{title="Empieza tu runbook con esta plantilla." label="Usar esta plantilla" template="runbook" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de runbook seleccionada: el texto y el tema Runbook de guardia a la vez. Cada sección empieza con una indicación breve.
::

## Qué incluye

- **Bloque de título.** El título, los servicios cubiertos, el equipo responsable y la fecha. La fecha va en todas las páginas, porque las copias impresas se quedan anticuadas.
- **Cómo usar este runbook.** Para quién es y cómo está organizado un procedimiento, con un recuadro de advertencia sobre cuándo declarar un incidente.
- **Antes de tu turno.** Una lista de comprobación para el relevo: los accesos funcionan, las credenciales son válidas, los avisos te llegan.
- **Niveles de gravedad.** Una fila por nivel, con la definición en términos del cliente, un ejemplo y la respuesta.
- **Procedimientos.** Una sección por alerta, con el nombre exacto que tiene la alerta en el sistema de avisos, la condición de la alerta, pasos numerados, comandos en bloques de código y recuadros de advertencia donde un paso puede empeorar las cosas.
- **Escalado, después del incidente y referencia rápida.** A quién llamar, qué hacer antes de cerrar el incidente, y tablas de paneles y comandos.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Por qué funciona para un runbook

- **Números de sección que pone el tema.** El tema numera las secciones, así que en una llamada te refieres a la «sección 3.2», y los números siguen siendo correctos cuando mueves una sección.
- **Bloques de código** con resaltado de sintaxis, para los comandos que la gente copia.
- **Listas de tareas** que los lectores van marcando en la vista previa.
- **Un PDF para la guardia.** Exporta un PDF paginado con el título y la fecha en todas las páginas, e imprímelo o adjúntalo al relevo de guardia.
- **Varios responsables.** Cada equipo edita sus propios procedimientos en el mismo documento. El registro de actividad muestra quién cambió un paso y cuándo, y se puede restaurar un estado anterior.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Las secciones están numeradas?
    a: Sí. El tema Runbook de guardia numera las secciones, así que la gente puede decir «mira el 3.2» en una llamada. Los números nunca los escribes tú.
  - q: ¿Puedo poner comandos en el runbook?
    a: Sí. Usa bloques de código delimitados, opcionalmente con un lenguaje para el resaltado de sintaxis. Los comandos de varias líneas se mantienen juntos.
  - q: ¿Se conecta con nuestro sistema de avisos o de monitorización?
    a: No. markoto no tiene integración con herramientas de avisos ni de monitorización. Pon a cada procedimiento el nombre exacto de la alerta, para que se pueda buscar.
  - q: ¿Pueden editar un mismo runbook varios equipos?
    a: Sí. Todos los que tienen acceso de edición escriben a la vez y comentan un paso, y el registro de actividad recoge quién cambió qué.
---
::

::cta{title="Un runbook que se puede seguir a las 3 de la madrugada." label="Usar esta plantilla" template="runbook"}
Gratis en markoto.app, sin registro.
::
