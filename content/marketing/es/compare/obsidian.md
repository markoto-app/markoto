---
title: 'markoto vs Obsidian: ¿app de notas o documento?'
description: markoto y Obsidian frente a frente. Archivos locales o navegador, Sync y Publish, coedición en directo, exportación a PDF, plugins y precios. Datos comprobados.
keywords:
  - markoto vs obsidian
  - alternativa a obsidian
  - obsidian alternativa
  - obsidian colaboración
  - alternativa a obsidian publish
  - obsidian colaboración en tiempo real
# The Spanish hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Obsidian
navOrder: 50
updated: '2026-12-14'
reviewed: true
---

# markoto vs Obsidian

Los dos escriben Markdown, pero resuelven problemas distintos.

**Obsidian** es una base de conocimiento personal. Tus notas son archivos Markdown de texto plano en tu propio dispositivo, enlazadas entre sí, y funcionan sin conexión. Miles de plugins y temas de la comunidad cambian casi todo en él. Obsidian Sync y Obsidian Publish son complementos de pago para sincronizar entre dispositivos y publicar notas en un sitio web.

**markoto** es para documentos que varias personas escriben juntas y que acaban siendo páginas: informes, artículos, propuestas, material para repartir. Funciona en el navegador, la gente edita el mismo texto al mismo tiempo, y la vista previa muestra páginas impresas con las que coincide el PDF.

Mucha gente usa los dos: Obsidian para sus propias notas, markoto cuando una nota se convierte en un documento que otra persona tiene que leer, editar o imprimir.

## Comparativa de funciones

::compare-facts{competitor="obsidian"}
::

## En qué es mejor Obsidian

- **Tus archivos, en tu dispositivo.** Obsidian guarda las notas como archivos Markdown de texto plano en una carpeta que es tuya. Puedes hacer copias de seguridad, guardarlas en Git o abrirlas en cualquier editor. markoto guarda los documentos en un servidor; para tener un archivo descargas el Markdown.
- **Sin conexión.** Obsidian funciona sin conexión en el escritorio y en el móvil. markoto la necesita; solo conserva las ediciones hechas durante un corte breve.
- **Canvas y plugins locales.** Obsidian ofrece Canvas para tableros libres y miles de plugins de la comunidad. markoto incluye `[[wikilinks]]` en espacios, retroenlaces y vista de grafo local y de espacio, pero no tiene Canvas ni sistema de plugins.
- **Plugins.** Miles de plugins y temas de la comunidad añaden tareas, calendarios, repetición espaciada, otros formatos de exportación y mucho más. markoto no tiene sistema de plugins; el aspecto de un documento se cambia con temas y CSS personalizado.
- **Sincronización cifrada de extremo a extremo.** Obsidian Sync cifra tu bóveda de extremo a extremo, y puedes elegir una región en Fráncfort. markoto cifra en tránsito y en reposo, pero sus servidores pueden leer los documentos.
- **Gratis para cualquier uso, pese a ser de código cerrado.** La aplicación de Obsidian no cuesta nada, tampoco si la usas para trabajar; la licencia comercial es opcional.

## En qué es mejor markoto

- **Coedición en directo.** Varias personas escriben a la vez en el mismo documento y ven los cursores de las demás. Las bóvedas compartidas de Obsidian sincronizan archivos entre un máximo de 20 personas y fusionan los cambios; Obsidian dice que la edición en directo de un mismo archivo todavía no está disponible.
- **Nada que instalar, y sin cuenta para unirse.** Un documento de markoto se abre en cualquier navegador. Cualquiera que tenga el enlace puede editarlo, sin registrarse, si el propietario lo permite.
- **Páginas y PDF.** markoto muestra páginas A4 o Letter mientras escribes, con temas de impresión, portada, encabezados, pies, números de página y una tabla de contenidos con números de página. La exportación a PDF integrada de Obsidian ajusta el tamaño de página y los márgenes; los encabezados, los pies y los números de página requieren plugins, y no exporta en el móvil.
- **Comentarios e historial para todos los que están en el documento.** Hilos anclados al texto, y cada edición con sus diferencias y restauración (hasta 30 días atrás en el plan gratuito de markoto.app, sin límite si lo autoalojas). Obsidian conserva versiones de los archivos con Sync (1 o 12 meses).
- **Asistente de IA.** El asistente de markoto edita el documento, responde en los comentarios y puede usar los archivos subidos a un espacio de trabajo. Funciona con tu propio proveedor de IA, o con una pequeña asignación mensual en markoto.app.
- **Autoalojamiento.** markoto tiene el código fuente disponible (*source-available*) y se instala en tu propio servidor con Docker Compose. Obsidian Sync y Publish son servicios alojados por Obsidian.

## Precios

En markoto.app el plan gratuito no cuesta nada, pero tiene límites (por ejemplo, 30 días de historial y 3 miembros por espacio de trabajo); Pro los amplía por 9 euros o francos suizos al mes (90 al año), y Team y Business cuestan 12 y 20 al mes por puesto para un espacio de trabajo ([precios](/es/pricing)). Las instancias autoalojadas no tienen límites de plan. La aplicación de Obsidian es gratuita; Sync cuesta 4 $ por usuario al mes con facturación anual (5 $ con facturación mensual), Sync Plus 8 $ (10 $ con facturación mensual), y Publish 8 $ por sitio al mes con facturación anual (10 $ con facturación mensual). Precios comprobados en la fecha que figura más abajo.

## Cuál elegir

Elige **Obsidian** para tus propias notas y tu base de conocimiento, sobre todo si quieres archivos locales, uso sin conexión, enlaces entre notas o plugins.

Elige **markoto** cuando varias personas escriben un mismo documento a la vez, cuando el resultado tiene que ser un PDF maquetado, o cuando la gente con la que trabajas no debería tener que instalar nada.

## Pasar de uno a otro

Los dos usan Markdown, así que una nota se pasa copiando y pegando, o con **Archivo › Importar** del archivo `.md` en markoto. Los encabezados, las listas, las tablas, las notas al pie, las fórmulas entre signos de dólar, los diagramas Mermaid y los `[[enlaces wiki]]` se conservan (los wikilinks enlazan documentos del mismo espacio y se imprimen como texto normal en PDF). Las incrustaciones propias de Obsidian (`![[nota]]`) aparecen como texto sin formato. Los bloques destacados como `> [!NOTE]` se muestran como avisos cuando no llevan un título propio. Para volver, descarga el documento como Markdown.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Pueden varias personas editar una nota de Obsidian al mismo tiempo?
    a: En directo, no. Obsidian Sync puede compartir una bóveda con hasta 20 personas y fusiona sus cambios, pero Obsidian indica que la coedición en directo de un mismo archivo todavía no está disponible. markoto está hecho para la coedición en directo.
  - q: ¿markoto sustituye a Obsidian?
    a: Para espacios colaborativos, sí: markoto ofrece `[[wikilinks]]`, retroenlaces y grafo local y de espacio junto con edición en directo y PDF listos para imprimir. Si necesitas archivos locales sin conexión, Canvas o plugins, Obsidian sigue siendo mejor opción para una bóveda personal.
  - q: ¿Puedo abrir mi bóveda de Obsidian en markoto?
    a: Como bóveda, no. Puedes importar archivos Markdown sueltos o pegar su texto en un documento.
  - q: ¿markoto es gratis?
    a: Sí. markoto.app tiene un plan gratuito, con la colaboración en directo y la exportación a PDF incluidas. Los planes de pago (Pro para una persona, Team y Business por puesto para un espacio de trabajo) amplían los límites. Autoalojarlo también es gratis.
  - q: ¿markoto es de código abierto?
    a: markoto tiene el código fuente disponible (source-available) bajo la Functional Source License (FSL-1.1). Cada versión pasa a Apache-2.0 dos años después de publicarse. Obsidian es software propietario.
---
::

::cta{title="Convierte una de tus notas en un documento compartido." secondary-label="Todas las comparativas" secondary-to="/es/compare"}
Pega el Markdown en un documento nuevo, envía el enlace y míralo en páginas. Sin registro.
::

<!-- Sources for our own periodic fact checks (content/compare/obsidian.yml), not shown on the page:
::compare-sources{competitor="obsidian"}
::
-->

::compare-note{competitor="obsidian"}
::
