---
title: Programa para escribir un libro en el navegador
description: Escribe tu novela en Markdown en el navegador. Capítulos en página nueva, comentarios de lectores, PDF igual a la vista previa e IA solo si la pides.
keywords:
  - programa para escribir un libro
  - programa para escribir novelas
  - escribir una novela online
  - software para escritores
  - programa para manuscritos
  - compartir manuscrito con lectores beta
# Menu label once reviewed (group + order come from the English page).
navLabel: "Escribir una novela"
updated: '2026-12-14'
reviewed: true
---

# Un programa para escribir tu libro en el navegador

Escribes el libro como texto sin más, en Markdown. markoto lo maqueta en páginas de manuscrito mientras tecleas, deja que tus lectores comenten los pasajes a los que se refieren y te da un PDF que se ve como la vista previa. Si quieres ayuda, un asistente de IA puede pulir un párrafo o responder a una pregunta sobre tus notas. Lo hace cuando se lo pides, y cada cambio que hace se puede deshacer.

::tour-clip{scene="write"}
::

## Un manuscrito, no una página web

La plantilla **Manuscrito de novela** compone el libro como se compone un manuscrito: una portada con el título y tu nombre, un epígrafe opcional solo en su página, y capítulos que empiezan cada uno en página nueva, numerados por la maquetación. Un capítulo es un encabezado, así que no hay nada que renumerar cuando mueves uno. Un cambio de escena es una línea con `* * *`; la maquetación lo compone como tres asteriscos espaciados y empieza el párrafo siguiente sin sangría.

::page-shots{caption="La portada de la plantilla de manuscrito."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Portada de la plantilla de manuscrito con el título del libro, el subtítulo «A novel» y el nombre de un autor.
---
::

La barra de estado muestra el recuento de palabras mientras escribes y, en la vista previa, el número de páginas. Las fuentes, los márgenes y el encabezado se ajustan en el tema del documento si quieres otro aspecto. Detalles: la [plantilla de manuscrito de novela](/es/templates/manuscript).

::cta{title="Empieza un manuscrito." label="Usar esta plantilla" template="manuscript" secondary-label="Leer la documentación" secondary-to="/docs/getting-started/templates"}
Abre el diálogo de nuevo documento con la plantilla de manuscrito de novela seleccionada. Gratis en markoto.app, sin registro.
::

## Comparte capítulos y recoge comentarios

Envía el enlace y tus lectores ven el documento en su navegador: sin instalar nada y sin cuenta para leer. Los lectores comentan un pasaje, tú respondes y, cuando el asunto está zanjado, resuelves el hilo. Los comentarios siguen unidos a sus palabras aunque reescribas alrededor.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un comentario cae sobre el pasaje al que se refiere, con un subrayado amarillo.
  - Una respuesta aparece debajo en cuanto se envía.
---
::

Algunas cosas que conviene saber antes de enviar el enlace:

- **Comentar requiere acceso de edición.** Un enlace de solo lectura permite leer, pero no comentar. Un enlace con acceso de edición permite comentar y también cambiar el texto; el historial te deja ver cada cambio y restaurar un estado anterior.
- **Una contraseña** puede proteger el enlace, para que solo abran el documento las personas a quienes se la des.
- **Para leer no hace falta cuenta.** Los lectores que quieran comentar también abren el enlace en el navegador.

## Un PDF igual a la vista previa

**Archivo › Exportar › PDF** descarga las páginas que has visto en la vista previa, con la portada, los capítulos en página nueva y el encabezado. Envíaselo a un lector que prefiera el papel, o imprímelo. El PDF se genera en nuestro servidor a partir del documento guardado, así que la primera vez tarda unos segundos.

::flow-strip{id="polished-pdf" frames="07" caption="Un PDF descargado: la portada y la primera página de texto, tal como se veían en la vista previa."}
::

## La IA como correctora, no como escritora fantasma

El asistente está en una barra de prompts en la parte inferior del documento. Trabaja sobre tu texto cuando se lo pides, en los sitios que le indicas.

- **Reescribe un pasaje.** Selecciona un párrafo y di lo que quieres: más corto, más sereno, con menos repeticiones. La selección se sustituye en su sitio, y los párrafos de alrededor no se tocan.
- **Pregunta por un pasaje en un comentario.** Menciona a `@markoto` en un comentario sobre una frase y responde en el hilo: si este párrafo suena como el personaje del capítulo 2, qué da por sabido esta frase.
- **Cambia muchos capítulos de una vez.** Traduce los capítulos 2 a 5, o cambia el registro de todo el texto. La IA prueba el cambio con una muestra, te dice cuántas secciones va a tocar y cuánto tardará, y después las va recorriendo mientras tú sigues escribiendo. Puedes cancelar, y deshacer el trabajo entero.
- **Comprueba lo que ha escrito.** Cada edición de la IA aparece en la pestaña Actividad con sus diferencias y un botón Restaurar.

::flow-strip{id="rewrite-a-selection-with-the-ai" frames="07" caption="El párrafo farragoso es ahora una sola frase corta, en su sitio."}
::

La IA no escribe un libro por iniciativa propia a partir de un prompt y nunca edita si no se lo pides. Úsala tan poco o tanto como quieras; el chat también puede funcionar con tu propio proveedor de IA (Ajustes › Proveedor de IA), y sin nada de IA el editor funciona igual.

## Ayuda con la documentación

Notas, entrevistas, una fuente histórica: súbelas a la pestaña **Conocimiento** de un espacio de trabajo (PDF, Word, presentaciones, hojas de cálculo, HTML, Markdown y texto sin formato). markoto las lee y las indexa por significado y por palabras exactas. Cuando le haces a la IA una pregunta sobre ellas, primero busca en tus archivos y responde con lo que encuentra, en lugar de partir de la nada.

::flow-strip{id="knowledge-grounded-ai" frames="20" caption="La IA responde a partir de un archivo subido y cita los datos que solo contiene ese archivo."}
::

También puede buscar en la web y leer una página que enlaces, y dice de dónde ha salido la respuesta. El almacenamiento de conocimiento del plan gratuito de markoto.app es pequeño, un puñado de archivos; en una instancia autoalojada es tan grande como fije el operador.

## Conserva todos los borradores

Cada edición queda registrada, la haga quien la haga. Restaura el libro a como estaba ayer, o compara lo que cambió un lector. En el plan gratuito de markoto.app el historial llega hasta 30 días atrás; una instancia autoalojada no tiene límite. El texto es un archivo Markdown que puedes descargar en cualquier momento, y puedes importar un manuscrito que ya tengas en Word (Archivo › Importar).

## Hasta dónde llega

- **Un manuscrito es un solo documento.** Los capítulos son encabezados dentro de él. Puedes guardar borradores de capítulos como documentos separados en una carpeta, pero markoto no los ensambla en un libro.
- **Sin tablero de corcho, carpeta de proyecto ni objetivos de escritura.** No hay fichas, ni una carpeta de documentación junto al borrador, ni una meta diaria de palabras. La barra de estado cuenta palabras.
- **La salida es un PDF, un archivo Markdown o una página web publicada.** Para un libro maquetado para imprenta querrás una herramienta de maquetación cuando termines de escribir.
- **Las imágenes requieren una cuenta.** Sin cuenta no puedes subir imágenes a un documento.

Mira [markoto frente a Scrivener](/es/compare/scrivener) para una comparación más larga.

## Privado de forma predeterminada, alojado en la UE

Con una cuenta, tus documentos son privados hasta que los compartes. markoto.app está alojado en la UE y lo gestiona una empresa suiza; los documentos se guardan en Francia. La IA usa proveedores con sede en la UE y no les envía nada si no usas una función de IA. Los detalles están en la [página sobre el alojamiento en la UE](/es/eu-markdown-editor).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo escribir una novela entera en markoto?
    a: Sí. Un manuscrito es un único documento Markdown con los capítulos como encabezados, maquetado en páginas de manuscrito, con una portada y capítulos que empiezan en página nueva. Cada edición queda en el historial.
  - q: ¿Los lectores beta pueden comentar mis capítulos?
    a: Sí. Cualquiera con acceso de edición al documento puede comentar un pasaje, responder y resolver hilos. Un enlace de solo lectura no permite comentar. Como el acceso de edición también permite cambiar el texto, el historial te deja ver y deshacer lo que hayan cambiado.
  - q: ¿La IA va a escribir mi libro?
    a: "Solo si le pides que escriba algo. Trabaja sobre tu texto cuando le escribes un prompt o la mencionas en un comentario: reescribir un párrafo, responder a una pregunta sobre un pasaje, traducir capítulos. Cada cambio queda registrado y se puede deshacer, y puedes usar markoto sin nada de IA."
  - q: ¿Puedo subir mi documentación y hacer preguntas sobre ella?
    a: Sí, en un espacio de trabajo. Sube archivos a su pestaña Conocimiento y la IA responde a partir de ellos cuando preguntas. El plan gratuito de markoto.app admite unos pocos archivos; una instancia autoalojada admite más.
  - q: ¿Puedo sacar mi manuscrito de markoto?
    a: Sí. Descarga el texto como archivo Markdown en cualquier momento, o exporta el PDF paginado.
  - q: ¿Dónde se guarda mi manuscrito?
    a: markoto.app está alojado en la UE, con los documentos guardados en Francia, y lo gestiona una empresa suiza. También puedes instalar markoto en tu propio servidor.
---
::

::cta{title="Escribe el libro. Las páginas salen solas." secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Gratis en markoto.app, sin registro para empezar.
::
