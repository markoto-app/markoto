---
title: Plantilla de propuesta comercial en Markdown
description: Plantilla de propuesta comercial en Markdown con portada, resumen, enfoque por fases, calendario, tabla de precios, condiciones y bloque de firmas, en PDF.
keywords:
  - plantilla propuesta comercial
  - plantilla de propuesta para clientes
  - propuesta de consultoría plantilla
  - plantilla presupuesto pdf
  - propuesta comercial markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de propuesta comercial"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de propuesta comercial en Markdown

Una propuesta tiene que responder a las preguntas de un departamento de compras en un orden fijo: para quién es, cuál es el problema, qué vas a hacer, cuándo, por cuánto y en qué condiciones. Esta plantilla tiene una sección para cada una, una portada, una tabla de precios con aspecto de factura y un bloque de firmas para imprimir o firmar.

Abajo tienes el comienzo de una propuesta para un cliente inventado, con el tema **Propuesta comercial**.

::try-it{theme="proposal" height="760"}
---
source: |
  # Nueva web para Naviera Levante

  | | |
  |---|---|
  | **Preparada para** | Naviera Levante, S. L., Marta Soler |
  | **Preparada por** | Estudio Luz Norte, Sergio Vidal |
  | **Fecha** | 19/11/2026 |
  | **Válida hasta** | 31/12/2026 |

  # Resumen

  La web de Naviera Levante pierde visitas en el móvil y tarda una semana en actualizarse. Proponemos rehacerla en **10 semanas** por **38 400 EUR**, para que vuestro equipo pueda publicar cambios en el mismo día.

  # Nuestro enfoque

  ## Fase 1: Contenido y estructura (semanas 1-3)

  - Inventario de todas las páginas y de su tráfico.
  - Nuevo mapa del sitio, acordado con vosotros.

  ## Fase 2: Desarrollo (semanas 4-10)

  - Plantillas, migración y lanzamiento.

  # Inversión

  | Concepto | Días | Tarifa | Importe |
  |---|---:|---:|---:|
  | Contenido y estructura | 12 | 1200 | 14 400 |
  | Desarrollo | 20 | 1200 | 24 000 |
  | **Total (EUR)** | | | **38 400** |

  # Aceptación

  Con su firma, ambas partes aceptan esta propuesta y sus condiciones.

  | Naviera Levante, S. L. | Estudio Luz Norte |
  |---|---|
  | | |
  | Lugar y fecha | Lugar y fecha |
---
::

::page-shots{caption="La primera página de la plantilla de propuesta: la portada con el título, el cliente y tu empresa."}
---
pages:
  - src: /template-thumbs/proposal.webp
    alt: Portada de la plantilla de propuesta comercial con un título, el nombre del cliente y la empresa del autor.
---
::

::cta{title="Empieza tu propuesta con esta plantilla." label="Usar esta plantilla" template="proposal" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de propuesta comercial seleccionada: el texto y el tema Propuesta comercial a la vez. Cada sección empieza con una indicación breve.
::

## Qué incluye

- **Portada y datos.** El título, «Preparada para ...» y tu empresa en la portada, y una tabla con el cliente, el autor, la referencia, la fecha y la validez.
- **Resumen.** Media página para quien decide: el problema, tu propuesta, la duración y el precio.
- **Vuestra situación y objetivos.** Los problemas del cliente con sus palabras, y después de tres a cinco resultados que se puedan comprobar al final.
- **Enfoque, calendario e inversión.** Una sección por fase con sus entregables, una tabla de fechas y una tabla de precios con los importes alineados a la derecha, un subtotal y un total separado por una línea. Los conceptos opcionales tienen su propia tabla, para que el precio principal siga siendo comparable.
- **Condiciones y aceptación.** Cláusulas numeradas y un bloque de firmas con una línea de firma para cada parte.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## De la plantilla a la propuesta de un equipo

Escribe una propuesta una vez y reutilízala. Con una cuenta puedes duplicar una propuesta terminada como punto de partida de la siguiente. Para un equipo que necesita que todas las propuestas se vean igual, un espacio de trabajo puede guardar una propuesta como plantilla que los miembros copian, y puede bloquear el diseño del espacio de trabajo; mira [propuestas comerciales para consultores y agencias](/es/proposal-software-for-consultants).

## Lo que no hace

markoto no tiene firma electrónica ni pagos: el bloque de firmas es para imprimir o para firmar sobre una copia. Los precios se escriben en una tabla; no calcula totales. Revisa los importes antes de enviar.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿La tabla de precios calcula el total?
    a: No. Las tablas son Markdown sin más, así que los importes y el total los escribes tú. El tema les da formato de factura, con el total separado por una línea.
  - q: ¿El cliente puede firmarla en markoto?
    a: No. markoto no tiene firma electrónica. Exporta el PDF y fírmalo en papel o con una herramienta de firma que ya uses.
  - q: ¿Puedo añadir mi logotipo?
    a: Sí, con una cuenta, porque un logotipo es un archivo subido. La portada y el encabezado tienen un sitio para él.
  - q: ¿Puedo enviar al cliente un enlace en lugar de un PDF?
    a: Sí. Comparte el documento en modo de solo lectura o publícalo como página web. Un enlace también se puede proteger con una contraseña y, si tu plan incluye los ajustes del enlace, se le puede poner fecha de caducidad.
---
::

::cta{title="Una propuesta que parece escrita por tu empresa." label="Usar esta plantilla" template="proposal"}
Gratis en markoto.app, sin registro.
::
