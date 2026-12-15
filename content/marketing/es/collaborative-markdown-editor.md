---
title: Editor Markdown colaborativo para equipos
description: "Editad Markdown juntos en tiempo real: cursores en directo, hilos de comentarios, cada cambio con diferencias y restauración, espacios de trabajo con roles."
keywords:
  - editor markdown colaborativo
  - collaborative markdown editor
  - markdown en tiempo real
  - editor markdown para equipos
  - alternativa a word
  - alternativas a notion
# Menu label once reviewed (group + order come from the English page).
navLabel: "Edición colaborativa"
updated: '2026-12-15'
reviewed: true
---

# Un editor Markdown colaborativo

Envía el enlace de un documento y todo el que lo abra edita el mismo texto al mismo tiempo. Veis los cursores y los nombres de los demás, los cambios llegan según se teclean, y no hay botón de guardar ni conflictos de fusión. Incluye comentarios, un historial completo y espacios de trabajo con roles.

::tour-clip{scene="collab"}
::

## Escribid a la vez

Dos personas pueden escribir en el mismo párrafo sin pisarse: markoto fusiona los cambios en el momento. La barra superior muestra quién está en el documento, y cada persona tiene un cursor de su color. Funciona también sin cuenta: un documento anónimo lo puede editar cualquiera que tenga el enlace.

::flow-strip{id="two-writers-one-document" frames="07,10"}
---
captions:
  - Un párrafo escrito por una segunda persona aparece en el editor de la primera. Los avatares de arriba muestran quién está en el documento.
  - Un comentario de la segunda persona llega a la barra lateral, anclado a la línea a la que se refiere.
---
::

## Debatid en los comentarios

Selecciona un pasaje y añade un comentario. El hilo queda anclado a esas palabras y las sigue cuando cambia el texto de alrededor. Los demás responden debajo, en un espacio de trabajo puedes mencionar a los miembros con `@`, y un hilo resuelto se quita de en medio, pero se puede seguir leyendo. Si el asistente de IA está configurado, `@markoto` en un comentario le pide que responda o que haga el cambio.

::flow-strip{id="have-a-discussion" frames="11,15"}
---
captions:
  - Una respuesta aparece bajo el comentario en cuanto se envía.
  - Los hilos resueltos pasan a su propia sección, donde se pueden seguir leyendo.
---
::

## Cada cambio, con sus diferencias

La pestaña Actividad recoge cada edición: quién la hizo, cuándo y cuántas líneas cambiaron. Abre una entrada para ver las diferencias. Los comentarios, los cambios de título y de tema y las ediciones de la IA están en la misma lista. **Restaurar** devuelve el documento, para todos, a como estaba justo antes de un cambio, y la restauración también queda registrada, así que se puede deshacer. En el plan gratuito de markoto.app, la pestaña Actividad llega hasta 30 días atrás; los planes de pago y las instancias autoalojadas no tienen límite.

::flow-strip{id="see-what-changed-in-past-edits" frames="05" caption="Una entrada de la pestaña Actividad, abierta para ver sus diferencias: las líneas añadidas en verde, las eliminadas en rojo."}
::

::flow-strip{id="restore-an-earlier-version" frames="09" caption="Después de restaurar: el texto ha vuelto y la restauración aparece en la pestaña Actividad como cualquier otro cambio."}
::

Más en la documentación (en inglés): [ver qué ha cambiado](/docs/import-export/see-changes) y [restaurar una versión anterior](/docs/import-export/restore).

## Espacios de trabajo y roles

Un espacio de trabajo reúne los documentos de un equipo. Invitas a la gente por correo y se une cuando acepta. Hay tres roles: los **administradores** gestionan los miembros y el espacio de trabajo, los **editores** escriben y comentan, los **lectores** leen. Un espacio de trabajo conserva siempre al menos un administrador.

::flow-strip{id="roles-inside-a-workspace" frames="08" caption="El panel de miembros: cada persona tiene un rol, y un administrador lo cambia desde la etiqueta junto al nombre."}
::

Los documentos que están fuera de un espacio de trabajo se comparten por enlace. El propietario elige uno de cuatro modos: privado, cualquiera con el enlace puede editar, cualquiera con el enlace puede ver, o protegido con contraseña. Consulta la [documentación sobre compartir](/docs/sharing) y la de los [espacios de trabajo](/docs/workspaces) (en inglés).

## Sugerir en lugar de editar

Cambia de **Editando** a **Sugiriendo** y tus cambios aparecen como propuestas: lo añadido, subrayado; lo eliminado, tachado. Quienes editan el documento aceptan o rechazan cada propuesta, y cada sugerencia puede tener un breve hilo de respuestas. El propietario puede exigir que todos sugieran, por ejemplo cuando un cliente o un supervisor revisa un borrador. Consulta [sugerir y revisar cambios](/docs/collaborate/suggestions) (en inglés).

## La IA es un colaborador al que ves trabajar

Cuando el asistente de IA edita un documento, entra como una persona más: su cursor y sus cambios aparecen en directo para todos, en el rojo de markoto, y sus ediciones quedan en el historial como las de cualquiera. Puedes restaurar lo que haya cambiado. La IA requiere una cuenta; en markoto.app funciona con una pequeña asignación mensual o con [tu propio proveedor de IA](/docs/ai/provider).

## Lo que no hace

- **Sin modo sin conexión.** Un documento necesita conexión para abrirse. Un corte breve mientras escribes no es problema: tus cambios se sincronizan en cuanto vuelve la conexión.
- **Markdown, no un procesador de textos.** Todos editan el código Markdown; la vista previa paginada está al lado.

## Ponlo en marcha para tu equipo

markoto puede funcionar en tu propio servidor, con inicio de sesión a través del proveedor de identidad de tu empresa. Consulta [autoalojar markoto](/es/self-hosted-markdown-editor).

¿Estás eligiendo herramienta? Mira markoto junto a [HackMD](/es/compare/hackmd), [HedgeDoc](/es/compare/hedgedoc) y [Google Docs](/es/compare/google-docs). Los límites del plan gratuito están en la [página de precios](/es/pricing).

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿La colaboración en tiempo real es gratis?
    a: Sí. La coedición en directo, los comentarios y el historial forman parte del plan gratuito de markoto.app, y los documentos anónimos se pueden editar entre varios sin cuenta.
  - q: ¿Cuántas personas pueden editar un documento a la vez?
    a: No hay un límite de colaboradores por documento. Puede entrar cualquiera con un enlace de edición o con rol de editor en el espacio de trabajo. En el plan gratuito de markoto.app, un espacio de trabajo admite hasta 3 personas (miembros más invitaciones pendientes); los planes de pago permiten más, y una instancia autoalojada no tiene ese límite.
  - q: ¿Los colaboradores necesitan una cuenta?
    a: No para un documento compartido con un enlace de edición o de lectura. Para unirse a un espacio de trabajo, la persona necesita una cuenta con la dirección de correo invitada.
  - q: ¿Puedo ver quién ha cambiado qué?
    a: Sí. La pestaña Actividad recoge cada cambio con su autor y su hora, muestra las diferencias y puede restaurar el documento a como estaba antes de cualquier cambio (hasta 30 días atrás en el plan gratuito de markoto.app).
  - q: ¿Hay un modo de sugerencias o de control de cambios?
    a: Sí. En el modo Sugiriendo, tus cambios aparecen como propuestas, y quienes editan el documento aceptan o rechazan cada una. El propietario también puede exigir que todos sugieran en lugar de editar. Además, el historial conserva cada versión, así que cualquier cambio se puede revisar y deshacer después.
  - q: ¿Podemos alojarlo nosotros?
    a: Sí. markoto se instala en un servidor Linux con Docker Compose y un solo script, con inicio de sesión a través de tu propio proveedor OpenID Connect.
---
::

::cta{title="Escribid juntos desde ya." secondary-label="Leer la documentación de colaboración" secondary-to="/docs/collaborate/live-collab"}
Crea un documento y envía el enlace. Quien colabore contigo no necesita cuenta.
::
