---
title: Plantilla de manuscrito de novela en Markdown
description: Plantilla de manuscrito para una novela o un libro de relatos en Markdown. Portada, epígrafe, capítulos en página nueva y cambios de escena, lista en PDF.
keywords:
  - plantilla manuscrito novela
  - plantilla para escribir un libro
  - formato de manuscrito
  - plantilla novela pdf
  - escribir una novela en markdown
  - programa para escribir un libro
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de manuscrito de novela"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de manuscrito de novela en Markdown

Un manuscrito tiene unas pocas reglas de formato que importan y muchas que no. Esta plantilla sigue las que sí: una portada, capítulos que empiezan en página nueva, un separador entre escenas y el título del libro en lo alto de las páginas. Tú escribes la historia en Markdown sin más y el tema **Libro de ficción** se ocupa de la maquetación.

Abajo tienes el comienzo de una novela inventada. Edítalo y las páginas se actualizan al momento.

::try-it{theme="manuscript" height="760"}
---
source: |
  # El camino de la sal

  > El camino recuerda cada pie que lo ha abandonado.
  >
  > Refrán antiguo

  # La hija del barquero

  Mara contó dos veces las luces de la otra orilla antes de permitirse creer que faltaba una.

  «Padre», dijo. «La luz del posadero está apagada».

  Él no levantó la vista de la soga que estaba remendando.

  «Entonces el posadero duerme».

  * * *

  A medianoche lo sabía todo el pueblo. Por la mañana, alguien se había llevado la barca.

  # Lo que el agua guardó

  El río devolvió la barca al noveno día, vacía, con un solo abrigo doblado sobre el banco.
---
::

::page-shots{caption="La primera página de la plantilla de manuscrito: la portada con el título, el subtítulo y el autor."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Portada de la plantilla de manuscrito con el título de un libro, el subtítulo «A novel» y el nombre de un autor.
---
::

::cta{title="Empieza tu manuscrito con esta plantilla." label="Usar esta plantilla" template="manuscript" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de manuscrito seleccionada: el texto y el tema Libro de ficción a la vez. Empieza con una portada, un epígrafe opcional y dos capítulos.
::

## Qué incluye

- **Portada.** El título, el subtítulo («Novela») y el autor, que se ponen en **Portada**, en el tema del documento. El título del libro aparece además en lo alto de las páginas.
- **Epígrafe.** Una cita opcional sola en su página, con su fuente en un párrafo aparte.
- **Capítulos.** Cada capítulo es un encabezado de primer nivel sin número. El diseño numera los capítulos, empieza cada uno en página nueva y compone sus primeras palabras en versalitas. Añade `[[toc]]` donde el libro necesite un índice.
- **Cambios de escena.** Una línea con `* * *` o `---` dentro de un capítulo se convierte en tres asteriscos espaciados, y el párrafo siguiente empieza sin sangría.
- **Indicaciones.** Una nota breve bajo cada encabezado sobre cómo abrir un capítulo, cómo cerrarlo y cómo presentar los diálogos. Son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página.

## Escribir el libro en markoto

- **Mover capítulos.** Pide a la IA que intercambie dos capítulos y moverá cada uno con todas sus escenas, en una sola edición que puedes deshacer.
- **Recuento de palabras y de páginas.** La barra de estado muestra las palabras del documento y, en la vista previa, el número de páginas.
- **Todos los borradores, guardados.** Cada edición queda registrada y puedes restaurar un estado anterior. En el plan gratuito de markoto.app el historial llega hasta 30 días atrás; una instancia autoalojada no tiene límite.
- **Un archivo que es tuyo.** El texto es un archivo Markdown que puedes descargar cuando quieras.

## Lo que no hace

Aquí un manuscrito es un solo documento. No hay una carpeta de manuscrito que ensamble archivos de capítulos en un libro, ni tablero de corcho ni objetivos de escritura. markoto genera un PDF, un archivo Markdown y, si quieres, una página web publicada. Para una comparación más larga con una herramienta dedicada a escribir novelas, mira [markoto frente a Scrivener](/es/compare/scrivener).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Cada capítulo empieza en una página nueva?
    a: Sí. El tema Libro de ficción empieza cada encabezado de primer nivel en una página nueva, lo numera y compone las primeras palabras en versalitas.
  - q: ¿Cómo marco un cambio de escena?
    a: Pon una línea con * * * o --- entre las escenas. El tema compone tres asteriscos espaciados y empieza el párrafo siguiente sin sangría.
  - q: ¿Puedo tener cada capítulo en su propio archivo?
    a: No como un único libro. Un manuscrito es un solo documento, con los capítulos como encabezados. Puedes guardar los capítulos como documentos separados en una carpeta, pero markoto no los une en un solo PDF.
  - q: ¿Los lectores beta pueden comentar un capítulo?
    a: Sí. Cualquiera con acceso de edición al documento puede comentar un pasaje, responder y resolver hilos. Un enlace de solo lectura permite leer, pero no comentar.
---
::

::cta{title="Escribe el libro. Las páginas salen solas." label="Usar esta plantilla" template="manuscript"}
Gratis en markoto.app, sin registro.
::
