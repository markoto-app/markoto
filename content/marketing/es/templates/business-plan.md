---
title: Plantilla de plan de negocio en Markdown
description: Plantilla de plan de negocio en Markdown con resumen ejecutivo, mercado, modelo de negocio, finanzas y riesgos. Escríbelo con tus socios y exporta el PDF.
keywords:
  - plantilla plan de negocio
  - plantilla plan de empresa
  - plan de negocio markdown
  - plantilla plan de negocio pdf
  - plan de negocio para emprendedores
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de plan de negocio"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de plan de negocio en Markdown

Un plan de negocio lo lee gente que decide si te da dinero, tiempo o un préstamo. Buscan las mismas cosas en el mismo orden: qué vendes, a quién, por qué ahora, cómo ganas dinero y qué puede salir mal. Esta plantilla tiene una sección para cada una, con una indicación breve bajo cada encabezado.

Abajo tienes el comienzo de un plan para una empresa inventada, con el tema **Informe corporativo**. La primera página es la portada; desplázate por la vista previa para ver el texto.

::try-it{theme="business-report" height="760"}
---
source: |
  # Cooperativa Horno de Valhondo

  [[toc]]

  ## Resumen ejecutivo

  Horno de Valhondo es una panadería cooperativa para los cuatro pueblos del valle de Valhondo, que perdieron su última panadería en 2025. Haremos pan y bollería seis días a la semana y repartiremos a dos tiendas de pueblo y a 300 suscriptores. Necesitamos 180 000 EUR: el 60 % de 400 participaciones de socios y el 40 % de un préstamo bancario.

  ## El problema

  La panadería más cercana está a 14 km. Una encuesta a 520 hogares mostró que el 61 % compraría pan en el pueblo al menos tres veces por semana.

  ## Modelo de negocio

  | Fuente de ingresos | Año 1 | Año 2 | Año 3 |
  |---|--:|--:|--:|
  | Suscripciones de pan | 96 000 | 118 000 | 131 000 |
  | Tiendas de pueblo | 54 000 | 61 000 | 66 000 |
  | Cafetería los sábados | 18 000 | 24 000 | 27 000 |
  | **Total (EUR)** | **168 000** | **203 000** | **224 000** |

  ## Riesgos y medidas

  > [!WARNING]
  > La energía es el mayor coste después de los salarios. Una subida del 30 % en el precio de la energía reduciría el margen del año 2 del 6 % al 2 %.

  - **Muy pocos suscriptores.** No empezamos a hornear hasta que se hayan apuntado 250 hogares.
  - **Dependencia de personas clave.** Dos panaderos comparten todas las recetas y todos los turnos.
---
::

::cta{title="Escribe tu plan a partir de esta plantilla." label="Usar esta plantilla" template="business-plan" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de plan de negocio seleccionada. Viene con el tema Informe corporativo. Empieza con los mismos encabezados y una indicación breve en cada sección.
::

## Qué incluye

- **Tabla de contenidos** con números de página, generada a partir de los encabezados.
- **Resumen ejecutivo.** Dos o tres frases: el negocio, a quién se dirige, el problema que resuelve y su valor en una línea.
- **El problema y nuestra solución.** El problema del cliente, cuantificado, y cómo lo resuelves.
- **Mercado y competencia.** El tamaño del mercado si importa, y los tres competidores principales en una tabla.
- **Modelo de negocio y salida al mercado.** Precios, canales, rentabilidad por unidad y las tres primeras vías por las que encontrarás clientes.
- **Hoja de ruta, equipo, finanzas.** Hitos a 6, 12 y 18 meses, una línea por persona, una proyección a tres años.
- **Riesgos y medidas.** De tres a cinco riesgos principales y qué harás con cada uno.

Las indicaciones son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Para quién es

Para emprendedores que escriben un plan para un banco, un inversor, una subvención o una asamblea de cooperativa, y para equipos que escriben un plan interno para una nueva línea de producto. Los socios pueden trabajar a la vez en el mismo documento, comentar las cifras de los demás y restaurar una versión anterior cuando un borrador se tuerce.

## Para que se lea bien

- **Portada.** El tema Informe corporativo empieza con una portada: título, subtítulo, fecha y autores. La plantilla rellena un subtítulo y un nombre de empresa de ejemplo; cámbialos en **Portada**, en el tema del documento.
- **Tablas para las cifras.** Alinea a la derecha las columnas de números con `--:` en la segunda línea de la tabla, como en el ejemplo.
- **Gráficos.** Un bloque Mermaid `xychart-beta` dibuja un gráfico de barras o de líneas a partir de los números que escribes en el código fuente.
- **Destaca un riesgo.** Un aviso (`> [!WARNING]`) resalta en la página sin más formato.

markoto no tiene hoja de cálculo: escribe las finanzas como tablas, o importa un archivo Excel, que se convierte en tablas Markdown.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo descargar el plan de negocio en PDF?
    a: Sí. Archivo › Exportar › PDF te da las mismas páginas que la vista previa, con la portada, la tabla de contenidos y los números de página.
  - q: ¿Puedo mantener el plan en privado?
    a: Sí, con una cuenta gratuita. Los documentos que creas con la sesión iniciada son tuyos y solo los abren las personas con quienes los compartes. Sin cuenta, un documento es anónimo y cualquiera con su enlace puede editarlo.
  - q: ¿La IA puede ayudarme a escribir el plan?
    a: Con una cuenta, el asistente de escritura puede redactar o pulir una sección. Sigue la indicación que hay bajo cada encabezado.
  - q: ¿markoto calcula las finanzas?
    a: No. Las tablas contienen números, pero no los calculan. Haz las cuentas en una hoja de cálculo y pega o importa el resultado.
---
::

::cta{title="Tu plan, en un documento que se deja leer." label="Usar esta plantilla" template="business-plan"}
Gratis en markoto.app, sin registro.
::
