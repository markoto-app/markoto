---
title: Un servidor MCP para documentos colaborativos
description: Conecta Claude Desktop, Cursor o tus scripts a markoto por MCP. Tu agente lee y edita documentos Markdown mientras tus colaboradores lo ven en directo.
keywords:
  - servidor mcp para documentos
  - mcp server
  - servidor mcp markdown
  - claude desktop documentos colaborativos
  - cursor mcp markdown
  - editar documentos con mcp
# Menu label once reviewed (group + order come from the English page).
navLabel: "Servidor MCP para agentes"
updated: '2026-12-15'
reviewed: true
---

# Un servidor MCP para documentos colaborativos

El Model Context Protocol (MCP) es la forma en que aplicaciones de IA como Claude Desktop, Cursor y Claude Code llaman a herramientas de otros servicios. markoto tiene un servidor MCP en `https://markoto.app/mcp`. Conecta tu agente y podrá listar, leer y editar tus documentos Markdown, comentarlos, cambiarles el tema y exportarlos a PDF, con las mismas herramientas que usa el asistente integrado de markoto.

La diferencia con un servidor MCP basado en archivos: los documentos están vivos. Cuando tu agente edita uno, todos los que lo tienen abierto ven llegar el cambio, como si escribiera otra persona, y el historial lo registra como una edición de tu agente.

## Conéctalo en tres pasos

1. **Inicia sesión** en markoto.app (MCP requiere una cuenta) y abre el menú de tu perfil › **Integraciones (MCP)**.
2. **Crea un token.** Ponle un nombre («Claude Desktop en el portátil») y pulsa **Generar**. Copia el token: empieza por `mkt_` y solo se muestra una vez.
3. **Añade el servidor a tu cliente** con la URL y el token como cabecera Bearer. La página de Integraciones muestra este fragmento con tu token ya puesto:

```json
{
  "mcpServers": {
    "markoto": {
      "url": "https://markoto.app/mcp",
      "headers": { "Authorization": "Bearer <your-token>" }
    }
  }
}
```

En Claude Code es un solo comando:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Dónde va la configuración cambia según el cliente y la versión, así que consulta la documentación MCP de tu cliente para ver cómo se añade un servidor remoto con una cabecera. La [página de MCP en la documentación](/docs/ai/mcp) (en inglés) tiene los detalles.

## Qué puede hacer tu agente

markoto ofrece 49 herramientas. Cuáles ve un cliente depende de los permisos (*scopes*) del token; un token nuevo recibe los cuatro.

| Permiso | Herramientas |
|---|---|
| `documents:read` | Listar tus documentos, tus carpetas y los de un espacio de trabajo; buscar en los documentos; leer un documento, un esquema o una sección, con números de línea; leer los comentarios, el tema, el contexto del proyecto y el registro de actividad, y buscar en el registro de actividad; listar las sugerencias abiertas de un documento; contar páginas; ver las páginas maquetadas y las imágenes; exportar a Markdown o PDF |
| `documents:write` | Crear, duplicar y mover documentos y crear carpetas; editar documentos (insertar, reemplazar y editar líneas, reemplazar todo, y mover, intercambiar, borrar o renumerar secciones), fijar el título, cambiar el tema, guardar un preajuste de tema; añadir, responder, resolver y borrar comentarios; proponer ediciones como sugerencias y aceptar o rechazar sugerencias; generar una imagen dentro de un documento |
| `knowledge:read` | Buscar y leer los archivos de conocimiento de los espacios de trabajo a los que perteneces |
| `web:fetch` | Buscar en la web y leer una página web |

La maquetación en páginas es lo que un simple archivo Markdown no puede darle a un agente: `view_pages` devuelve imágenes de las páginas impresas, de modo que el agente puede comprobar dónde se corta una tabla o si la página 3 está demasiado cargada, y `export_document_as_pdf` devuelve el archivo terminado.

Para usar el servidor en un ciclo de revisión, en el que un agente escribe un plan y tu equipo lo comenta, mira [revisar planes de agentes de IA](/es/review-ai-agent-plans).

## Ediciones que puedes ver y deshacer

Tu agente entra en el documento como un colaborador aparte. La edición aparece en directo en todos los editores abiertos. El [registro de actividad](/docs/import-export) la muestra como hecha por tu cliente MCP («Claude Desktop», «Cursor») en tu nombre, con sus diferencias, y **Restaurar** devuelve el documento a como estaba antes.

::tour-clip{scene="history"}
::

## Límites y seguridad

- **Un token actúa en tu nombre y nunca tiene más acceso que tú.** No puede abrir un documento que tú no puedas abrir ni editar uno que solo puedas leer. Las herramientas que quedan fuera de los permisos del token ni siquiera aparecen, y cada llamada se vuelve a comprobar.
- **Los tokens se guardan como hash.** Revoca uno en la página de Integraciones y deja de funcionar al instante. Puedes tener hasta 20.
- **Límites de uso.** 120 llamadas a herramientas por minuto por cuenta, 300 peticiones por minuto por dirección de red y 240 por token. Generar páginas o PDF consume la misma cuota de PDF que el editor (10 por minuto); la generación de imágenes está limitada a 20 por hora. Hasta 20 conexiones abiertas por cuenta; al abrir una más se cierra la que lleva más tiempo sin usarse, y el cliente se reconecta.
- **Plan gratuito en markoto.app.** Ahí MCP es de solo lectura: el agente puede listar, buscar y leer tus documentos, pero no cambiarlos, y el plan gratuito permite 100 llamadas a herramientas al día. El acceso de escritura y las herramientas que nos cuestan dinero por llamada (búsqueda web, lectura de páginas, maquetación, generación de imágenes) requieren un plan de pago (Pro y superiores). Una instancia autoalojada no tiene esos límites salvo que su operador los fije.
- **La búsqueda web y la lectura de páginas** (Pro y superiores en markoto.app) comparten la cuota del asistente integrado: de forma predeterminada, como máximo 30 llamadas por hora y 100 al día por cuenta, algo que el operador puede cambiar. En el plan gratuito de markoto.app, el asistente integrado tiene 20 al día. Sus resultados los resume, del lado de markoto, tu proveedor de chat (el tuyo propio o la asignación mensual gratuita). La generación de imágenes necesita un proveedor de imágenes en tus [ajustes de proveedor de IA](/docs/ai/provider).
- **El modelo de tu agente.** El razonamiento se hace en tu cliente MCP, con su propio modelo y sus propios ajustes de confirmación. markoto no te pide que confirmes las llamadas a herramientas del cliente; eso lo hace tu cliente.

## También en instancias autoalojadas

El servidor MCP forma parte de todas las instancias de markoto. En una [autoalojada](/es/self-hosted-markdown-editor), usa la dirección de tu instancia en lugar de `markoto.app`, por ejemplo `https://docs.example.com/mcp`. Los tokens se crean igual, en la página de Integraciones de esa instancia.

## Lo que no hace (todavía)

- **Solo tokens de acceso personal.** No hay un flujo de inicio de sesión OAuth para clientes MCP; pegas un token.
- **Solo herramientas.** El servidor responde a llamadas a herramientas. No ofrece recursos ni prompts de MCP, y no avisa a tu agente cuando otra persona cambia un documento.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Qué clientes MCP funcionan?
    a: Cualquier cliente que pueda conectarse a un servidor MCP remoto por HTTP y enviar una cabecera Authorization, por ejemplo Claude Desktop, Claude Code y Cursor, o tus propios scripts con un SDK de MCP.
  - q: ¿El servidor MCP es gratis?
    a: Sí. Está incluido en una cuenta gratuita de markoto.app (solo lectura, hasta 100 llamadas a herramientas al día; el acceso de escritura llega con Pro y superiores) y, sin esos límites, en todas las instancias autoalojadas. El razonamiento del agente se ejecuta en el modelo de tu propio cliente. Solo la búsqueda web y la lectura de páginas se resumen del lado de markoto (con tu propio proveedor de chat o con la asignación mensual gratuita), y la generación de imágenes usa el proveedor de imágenes de tus ajustes.
  - q: ¿Los demás pueden ver lo que hace mi agente?
    a: Sí. Cualquiera que tenga el documento abierto ve llegar en directo las ediciones del agente, y el registro de actividad las marca como hechas por tu cliente MCP en tu nombre.
  - q: ¿El agente puede leer documentos a los que yo no tengo acceso?
    a: No. Un token tiene como máximo tu propio acceso, limitado además por sus permisos.
  - q: ¿Qué pasa si se filtra un token?
    a: Revócalo en la página de Integraciones; deja de funcionar de inmediato. markoto solo guarda un hash del token, así que tampoco se puede recuperar desde nuestro lado.
  - q: ¿Necesito una cuenta?
    a: Sí. Los tokens pertenecen a una cuenta, así que el servidor MCP no está disponible para visitantes anónimos.
---
::

::cta{title="Dale a tu agente un documento en el que escribir." secondary-label="Leer la documentación de MCP" secondary-to="/docs/ai/mcp"}
Regístrate gratis, crea un token en Integraciones y conecta tu cliente. Empieza con un documento tuyo.
::
