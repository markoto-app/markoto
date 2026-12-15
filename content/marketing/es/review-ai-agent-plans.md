---
title: Revisa planes de agentes de IA con comentarios
description: Deja que Claude Code, Cursor o cualquier agente MCP escriba su plan en markoto. Tu equipo lo lee y comenta en la página, y el agente lee los comentarios.
keywords:
  - revisar planes de agentes de ia
  - revisar plan de claude code
  - revisar plan de cursor
  - revisión de documentos con mcp
  - revisar especificaciones de ia con comentarios
# Menu label once reviewed (group + order come from the English page).
navLabel: "Revisar planes de agentes"
updated: '2026-12-14'
reviewed: true
---

# Revisa con tu equipo los planes y especificaciones de agentes de IA

Un agente de programación escribe un plan, una especificación o un diseño en un archivo Markdown de tu repositorio. Ahí no lo lee nadie más. markoto le da al plan un lugar donde la gente sí puede leerlo: el agente lo escribe en un documento por MCP, tu equipo lo lee como una página maquetada, comenta las frases con las que no está de acuerdo, y el agente lee esos comentarios y corrige el plan.

## El ciclo

1. **El agente escribe el plan.** A través del servidor MCP crea un documento, con el Markdown como cuerpo, y te da el enlace.
2. **La gente lee la página.** El Markdown se muestra como una página con encabezados, tablas, listas de tareas y diagramas, no como código fuente. Se abre en el navegador, sin instalar nada.
3. **La gente comenta.** Selecciona una frase, comenta, menciona a un compañero. Varios revisores lo hacen a la vez; cada comentario queda anclado al pasaje al que se refiere.
4. **El agente lee los comentarios.** Le dices al agente que mire el documento; lee cada hilo con el rango de líneas al que está anclado, las respuestas y si está resuelto.
5. **El agente corrige y responde.** Reescribe las secciones afectadas, responde en el hilo y resuelve los que ha atendido. Ves llegar sus ediciones al documento abierto, atribuidas a tu cliente MCP, y puedes restaurar la versión anterior.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un comentario sobre el pasaje al que se refiere.
  - Una respuesta debajo, visible en cuanto se envía. En este ciclo, la respuesta puede venir de tu agente.
---
::

## Qué herramientas usa el agente

El servidor MCP de markoto ofrece estas herramientas para el ciclo. Cuáles ve tu cliente depende de los permisos (*scopes*) del token.

| Paso | Herramienta | Permiso |
|---|---|---|
| Escribir el plan | `create_document` (con el Markdown como texto inicial), `insert_markdown` | `documents:write` |
| Leer un plan largo | `outline`, `read_section`, `view_document` | `documents:read` |
| Leer los comentarios | `read_comments`: identificadores de hilo, rango de líneas, estado de resolución, textos y respuestas | `documents:read` |
| Corregir | `replace_section`, `edit_lines`, `replace_text`, `move_section` | `documents:write` |
| Responder | `reply_to_comment`, `resolve_comment`, `create_comment` | `documents:write` |
| Comprobar la maquetación | `view_pages` (imágenes de las páginas impresas), `export_document_as_pdf` | `documents:read` |

`replace_section` toca solo las palabras que cambian, así que los comentarios sobre texto que el agente no ha tocado se quedan donde están, y puede rechazar una edición si la sección ha cambiado desde que el agente la leyó.

## Conecta tu agente

En Claude Code es un solo comando, con un token de acceso personal del menú de tu perfil, en **Integraciones (MCP)**:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Cursor y otros clientes usan la misma URL y la misma cabecera. La [página del servidor MCP](/es/mcp-document-server) y la [documentación de MCP](/docs/ai/mcp) (en inglés) tienen los detalles. Un token actúa en tu nombre y nunca tiene más acceso que tú: no puede abrir un documento que tú no puedas abrir.

## Lo que conviene saber antes

- **Escribir requiere acceso de escritura.** En el plan gratuito de markoto.app, el servidor MCP es de solo lectura (100 llamadas a herramientas al día): un agente puede leer un documento y sus comentarios, pero no crear el plan ni responder. El acceso de escritura por MCP será una función de los planes de pago cuando se lancen. En una instancia autoalojada, el ciclo completo funciona hoy, sin tope diario.
- **El agente no recibe avisos.** El servidor MCP responde a llamadas a herramientas y no envía nada por su cuenta. Dile al agente que lea los comentarios cuando la revisión esté hecha.
- **Los revisores necesitan acceso de edición para comentar.** Comparte el documento con un espacio de trabajo o con un enlace con acceso de edición. Con un enlace de solo lectura se puede leer el plan, pero no comentar.
- **El modelo del agente es el tuyo.** Razona en tu cliente MCP, con sus propios ajustes de confirmación. markoto no te pide que confirmes cada llamada a herramienta.
- **Todo queda registrado.** La pestaña Actividad muestra lo que ha cambiado tu cliente MCP, con sus diferencias y un botón Restaurar.

## Por qué un documento y no un archivo

- **Una página que se puede revisar.** Las tablas, las listas de tareas, las fórmulas y los diagramas Mermaid se dibujan; la revisión se hace sobre la página, no sobre Markdown en bruto.
- **Comentarios sobre una frase.** Los revisores discuten una línea concreta, y el hilo sigue anclado cuando el agente reescribe el texto de alrededor.
- **En directo.** Ves las ediciones del agente según llegan, como las de cualquier otro colaborador.
- **Historial.** Restaura el plan a como estaba antes de los cambios del agente.
- **Un PDF o una página web.** Exporta el plan terminado a PDF o publícalo como una página web de solo lectura.

Para partir de una estructura, la plantilla **Documento de diseño / RFC** tiene una cabecera de estado, objetivos, alternativas, decisiones y riesgos. Dile al agente que cree el documento a partir de ella con `create_document` y el id de la plantilla.

## Lo que no hace

- **Sin sincronización con Git.** El plan vive en markoto. Descárgalo como Markdown y haz commit cuando sea definitivo.
- **Sin aprobaciones.** Hay una línea de estado que puedes fijar en el documento, pero no un flujo de aprobación.
- **Sin avisos al agente.** Lee los comentarios cuando se lo pides.
- **Solo tokens de acceso personal.** No hay inicio de sesión OAuth para clientes MCP.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Mi agente puede leer los comentarios que deja mi equipo?
    a: "Sí. La herramienta read_comments devuelve todos los hilos de un documento con el rango de líneas al que están anclados, el estado de resolución, los textos de los comentarios y las respuestas. Necesita el permiso documents:read."
  - q: ¿El agente puede responder a un comentario y resolverlo?
    a: "Sí, con reply_to_comment y resolve_comment, que necesitan documents:write. En markoto.app, el plan gratuito tiene MCP de solo lectura, así que escribir requerirá un plan de pago cuando se lancen los planes, o una instancia autoalojada."
  - q: ¿Qué agentes funcionan?
    a: Cualquier cliente MCP que pueda conectarse a un servidor remoto por HTTP con una cabecera Authorization, por ejemplo Claude Code, Claude Desktop y Cursor, o tus propios scripts.
  - q: ¿El agente recibe un aviso cuando alguien comenta?
    a: No. El servidor responde a llamadas a herramientas y no envía notificaciones. Pídele al agente que lea los comentarios cuando la revisión esté hecha.
  - q: ¿La gente puede ver lo que ha cambiado el agente?
    a: Sí. Sus ediciones aparecen en directo para todos los que tienen el documento abierto, y la pestaña Actividad las muestra como hechas por tu cliente MCP, con sus diferencias y un botón Restaurar.
  - q: ¿Se sincroniza con un repositorio Git?
    a: No. markoto no tiene integración con Git. Descarga el plan final como Markdown y añádelo tú a tu repositorio.
---
::

::cta{title="Dale a tu agente un lugar donde escribir que la gente pueda revisar." secondary-label="Servidor MCP para documentos" secondary-to="/es/mcp-document-server"}
Regístrate, crea un token en Integraciones y conecta tu cliente. En una instancia autoalojada, el ciclo completo funciona hoy.
::
