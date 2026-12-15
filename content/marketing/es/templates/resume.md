---
title: Plantilla de currículum en Markdown de una página
description: Plantilla de currículum (CV) en Markdown de una página, con diseño de impresión. Edítala en el navegador, revisa la página en la vista previa y descarga el PDF.
keywords:
  - plantilla currículum markdown
  - plantilla cv markdown
  - currículum en markdown
  - currículum markdown a pdf
  - plantilla currículum una página
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de currículum"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de currículum en Markdown de una página

Un currículum escrito en Markdown es texto sin más que puedes guardar en una carpeta, pegar en un correo o poner bajo control de versiones. Lo que suele faltarle es una página. En markoto, la vista previa muestra el currículum como una página A4 mientras escribes, así que ves cuándo el texto ya no cabe, y el PDF tiene exactamente esa página.

Esta es la plantilla tal como se abre. Cambia el texto de la izquierda; la página de la derecha se actualiza al momento.

::try-it{theme="resume" height="760"}
---
source: |
  # Alex Morgan

  **Diseñadora de producto** · Hamburgo, Alemania · alex.morgan@example.com · +49 40 1234 5678 · linkedin.com/in/alexmorgan

  <!-- Un currículum de ejemplo para una persona inventada: sustituye cada línea por tus propios datos. Limítate a una página; la vista previa muestra dónde termina. -->

  ## Perfil

  <!-- Dos o tres frases: qué haces, para quién y qué buscas ahora. -->
  Diseñadora de producto con ocho años de experiencia en software empresarial para logística y comercio. Convierto procesos complicados en herramientas que la gente usa a diario y trabajo de cerca con desarrollo y soporte. Busco un puesto de liderazgo en un equipo de producto pequeño.

  ## Experiencia

  <!-- Lo más reciente primero. Puesto y empresa, luego lugar y fechas, luego de dos a cuatro resultados, con cifras cuando las tengas. -->

  **Diseñadora de producto sénior · Harbourline Software**\
  Hamburgo · 2022 – actualidad

  - Dirigí el rediseño de la app de reservas que usan 9.000 camioneros; los errores de reserva bajaron un tercio.
  - Creé el sistema de diseño que comparten cuatro equipos de producto: 120 componentes, documentados en Markdown.
  - Hago 40 entrevistas al año con personal de almacén y las resumo cada trimestre en un informe de investigación.

  **Diseñadora de producto · Northwind Retail**\
  Berlín · 2019 – 2022

  - Diseñé el autopago para 140 tiendas; el tiempo medio en caja bajó de 3:10 a 2:05 minutos.
  - Introduje pruebas de usabilidad antes de cada versión y formé a tres diseñadores para hacerlas.

  **Diseñadora UX · Studio Kranich**\
  Leipzig · 2017 – 2019

  - Webs y apps para 12 clientes, del transporte público a un banco regional.

  ## Formación

  - **Máster en Diseño de Interacción**, HAW Hamburgo, 2017. Tesis sobre mensajes de error en software de almacén.
  - **Grado en Diseño de Comunicación**, Universidad de Leipzig, 2015.

  ## Habilidades

  - **Diseño:** Figma, prototipos, sistemas de diseño, accesibilidad (WCAG 2.2)
  - **Investigación:** entrevistas, pruebas de usabilidad, encuestas, mapas de recorrido
  - **Trabajo con desarrollo:** HTML y CSS, Git, especificaciones en Markdown

  ## Idiomas

  Alemán (nativo) · Inglés (fluido, C2) · Francés (bueno, B1)
---
::

::cta{title="Empieza tu currículum con esta página." label="Usar esta plantilla" template="resume" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de currículum seleccionada. Viene con el tema Currículum.
::

## Qué incluye

- **Nombre y línea de contacto.** Tu nombre como título y, en una sola línea, puesto, ciudad, correo, teléfono y un enlace.
- **Perfil.** Dos o tres frases sobre lo que haces y lo que buscas.
- **Experiencia.** Un bloque por puesto, lo más reciente primero: puesto y empresa, lugar y fechas, y de dos a cuatro resultados con cifras.
- **Formación, habilidades e idiomas.** Listas cortas, para que la página tenga sitio para la experiencia.

Cada sección tiene en el código fuente una nota gris que dice qué va ahí. Las notas nunca aparecen en la página ni en el PDF. La persona de la plantilla es inventada; sustituye cada línea.

## Para quién es

Para quien prefiere escribir su CV como texto antes que pelearse con la maquetación de un procesador de textos: diseñadores, ingenieros, investigadores, cualquiera que opte a un puesto en un sector donde se espera un currículum limpio de una página. También va bien para guardar varias versiones, una por candidatura, como documentos separados.

## Que quepa en una página

La plantilla viene con el tema **Currículum**: Inter a 10 pt, encabezados pequeños con una línea debajo, márgenes de 16 mm en A4, y sin encabezado, número de página ni portada. Así, el ejemplo llena casi toda la página y deja sitio para unas pocas líneas más.

- **Vigila el número de páginas.** La vista previa muestra cuántas páginas tiene el documento. Si dice 2, quita una línea o dos.
- **Reduce un poco la letra.** En el tema del documento, pon el texto a 9,5 pt o el margen a 12 mm.
- **Letter en lugar de A4.** Cambia el tamaño de página en el tema. Letter es más corto que A4, así que vuelve a mirar el número de páginas.
- **Una página por oferta.** Duplica el documento (con una cuenta) y acorta cada copia para el puesto al que te presentas.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo descargar el currículum en PDF?
    a: Sí. Archivo › Exportar › PDF genera el PDF en el servidor, con la misma página que la vista previa. También puedes descargar el archivo Markdown.
  - q: ¿Necesito una cuenta?
    a: No. Sin cuenta, el currículum es un documento anónimo que cualquiera con su enlace puede editar, y se borra tras 30 días sin cambios. Con una cuenta gratuita es tuyo y privado.
  - q: ¿Puedo añadir una foto?
    a: Solo con una cuenta, porque las imágenes son archivos subidos. Inserta la imagen donde deba ir y fija su tamaño con la sintaxis de tamaño de imagen, por ejemplo un ancho de 120 píxeles.
  - q: ¿Puedo hacer un currículum a dos columnas?
    a: El tema puede componer todo el documento a dos columnas, pero no hay un diseño con una barra lateral junto a la columna principal. La plantilla es de una columna a propósito; se lee bien en papel y en los sistemas de seguimiento de candidatos (ATS).
  - q: ¿La plantilla está disponible en otros idiomas?
    a: Sí. Elige el idioma del documento en el diálogo de nuevo documento. La plantilla de currículum está en español, inglés, alemán, francés, italiano, japonés y chino.
---
::

::cta{title="Escribe tu currículum como texto, imprímelo como página." label="Usar esta plantilla" template="resume"}
Gratis en markoto.app, sin registro.
::
