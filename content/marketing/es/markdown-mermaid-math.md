---
title: Diagramas Mermaid y fórmulas LaTeX en Markdown
description: Escribe diagramas Mermaid y fórmulas LaTeX (KaTeX) en Markdown y velos en páginas impresas y en el PDF, con las fuentes y los colores de tu documento.
keywords:
  - markdown mermaid
  - diagrama mermaid en markdown
  - fórmulas latex en markdown
  - latex online
  - markdown katex
  - markdown con diagramas a pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Diagramas y fórmulas"
updated: '2026-12-14'
reviewed: true
---

# Diagramas Mermaid y fórmulas LaTeX en Markdown

En markoto, un diagrama es un bloque de código delimitado con el lenguaje `mermaid`, y una fórmula es LaTeX entre símbolos de dólar. Ambos se dibujan en la vista previa en directo mientras escribes, en las mismas páginas que el resto del documento, y el PDF los lleva exactamente donde los puso la vista previa. El texto sigue siendo Markdown sin más, que otras herramientas pueden leer.

Cambia el ejemplo de abajo y mira cómo se actualizan las páginas.

::try-it{theme="modern" height="620"}
---
source: |
  # Revisión de la versión

  ## Cómo se publica un cambio

  ```mermaid
  flowchart LR
    PR[Pull request] --> CI{"¿Pasan las pruebas?"}
    CI -->|sí| Review[Revisión]
    CI -->|no| PR
    Review --> Release[Publicación]
  ```

  ## Presupuesto de errores

  Con un objetivo de disponibilidad del $99{,}9\,\%$, un mes de 30 días permite

  $$
  (1 - 0{,}999) \times 30 \times 24 \times 60 \approx 43{,}2 \text{ minutos}
  $$

  de caída.

  ```mermaid
  pie title A qué se debieron las caídas
    "Despliegues" : 18
    "Base de datos" : 12
    "Red" : 6
  ```
---
::

## Diagramas con Mermaid

[Mermaid](https://mermaid.js.org/) convierte unas pocas líneas de texto en un diagrama. markoto admite diagramas de flujo, de secuencia, de clases, de estados y ER, diagramas de Gantt, gráficos circulares, mapas mentales, grafos de Git y líneas de tiempo. El menú **Insertar › Diagrama** añade un ejemplo de partida que funciona para los tipos más habituales, así que no tienes que recordar la sintaxis.

Un diagrama de flujo:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  flowchart TD
    A[Borrador] --> B{"¿Aprobado?"}
    B -->|sí| C[Publicar]
    B -->|no| D[Corregir]
    D --> A
  ```
---
::

Un diagrama de secuencia:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  sequenceDiagram
    Navegador->>Servidor: GET /informe
    Servidor->>BaseDeDatos: consulta
    BaseDeDatos-->>Servidor: filas
    Servidor-->>Navegador: 200 OK
  ```
---
::

Un diagrama de estados:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  stateDiagram-v2
    [*] --> Borrador
    Borrador --> EnRevision : enviar
    EnRevision --> Borrador : cambios pedidos
    EnRevision --> Publicado : aprobar
    Publicado --> [*]
  ```
---
::

### Diagramas que encajan en la página

En markoto, un diagrama forma parte de un documento impreso, así que sigue el tema del documento:

- **La fuente del documento.** Las etiquetas se componen en la fuente del texto y siguen siendo texto real en el PDF, así que se ven nítidas a cualquier ampliación y se pueden seleccionar y buscar.
- **Los colores del documento.** El estilo de diagrama predeterminado toma sus colores del tema (acento, encabezados, texto, papel). En el panel del tema puedes cambiar a uno de los estilos propios de Mermaid.
- **En una sola página.** Un diagrama nunca se parte en un salto de página. Los diagramas grandes se ajustan al ancho del texto y a menos de la mitad de la altura de la página; los gráficos circulares se dibujan más pequeños.

::flow-strip{id="rich-content" frames="20" caption="Un bloque de código, un aviso, una fórmula y un gráfico circular de Mermaid: el Markdown a la izquierda, la página a la derecha."}
::

## Fórmulas con KaTeX

Escribe fórmulas en LaTeX entre símbolos de dólar simples para una fórmula dentro de una frase, o entre líneas `$$` para una fórmula en su propia línea. markoto las dibuja con [KaTeX](https://katex.org/), que cubre las matemáticas de LaTeX que usa casi todo el mundo: fracciones, sumatorios e integrales, matrices, letras griegas, ecuaciones alineadas.

::sample{kind="gfm"}
---
source: |
  El área de un círculo es $A = \pi r^2$.

  $$
  \int_0^1 x^2 \, dx = \frac{1}{3}
  $$
---
::

Pasos alineados y matrices:

::sample{kind="gfm"}
---
source: |
  $$
  \begin{aligned}
  (a + b)^2 &= (a + b)(a + b) \\
            &= a^2 + 2ab + b^2
  \end{aligned}
  $$

  $$
  M = \begin{pmatrix}
    1 & 0 \\
    0 & 1
  \end{pmatrix}
  $$
---
::

Escribe `\$` cuando quieras un símbolo de dólar literal. Una fórmula con un error se muestra en rojo en lugar de romper el resto de la página.

## Además de los diagramas

Los mismos documentos suelen necesitar algo más que un diagrama. markoto también muestra:

- **Avisos**: los bloques `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` y `[!CAUTION]`, como en GitHub.
- **Notas al pie**, colocadas al pie de la página a la que pertenecen.
- **Bloques de código resaltados** para la mayoría de los lenguajes.
- **Una tabla de contenidos** con números de página, escrita como `[[toc]]`.
- **Saltos de página** donde pongas `<!-- pagebreak -->`.

La [chuleta de Markdown](/es/markdown-cheat-sheet) recoge toda la sintaxis con ejemplos.

## Dónde se queda corto

- **Solo Mermaid.** Graphviz, PlantUML, Vega-Lite y la notación musical no se interpretan; se muestran como bloques de código.
- **KaTeX, no LaTeX completo.** KaTeX dibuja las matemáticas de LaTeX, pero no hay paquetes de LaTeX, clases de documento ni archivos de macros. Para los artículos que los necesitan encajan mejor LaTeX o Typst; mira [markoto frente a Overleaf](/es/compare/overleaf) y [markoto frente a Typst](/es/compare/typst).
- **Sin herramienta de dibujo.** Los diagramas se escriben como texto. No hay un lienzo donde arrastrar cajas.
- **Seis estilos de cita.** Las citas a partir de BibTeX funcionan ([citas, bibliografía y referencias cruzadas](/docs/writing/citations), en inglés), pero solo en los estilos incluidos.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Cómo añado un diagrama Mermaid a un documento Markdown?
    a: Empieza un bloque de código delimitado con tres acentos graves y la palabra mermaid, escribe el diagrama y cierra el bloque. En markoto el diagrama aparece en la vista previa al momento. El menú Insertar añade un diagrama de partida si no conoces la sintaxis.
  - q: ¿Qué tipos de diagrama Mermaid funcionan?
    a: Diagramas de flujo, de secuencia, de clases, de estados y ER, diagramas de Gantt, gráficos circulares, mapas mentales, grafos de Git y líneas de tiempo.
  - q: ¿Los diagramas y las fórmulas aparecen en el PDF?
    a: Sí. El PDF se genera a partir de las mismas páginas que la vista previa, así que los diagramas y las fórmulas están donde los viste, con las etiquetas de los diagramas como texto real.
  - q: ¿La sintaxis de las fórmulas es LaTeX?
    a: Sí, la sintaxis matemática de LaTeX, dibujada con KaTeX. Las fórmulas en línea van entre símbolos de dólar simples; una fórmula en su propia línea, entre dobles.
  - q: ¿Mi Markdown seguirá funcionando en otros editores?
    a: En su mayor parte. GitHub y muchos editores entienden los bloques de código Mermaid y las fórmulas entre dólares. Donde no, se muestran como texto sin formato y no se pierde nada.
  - q: ¿Necesito una cuenta?
    a: No. Puedes escribir, previsualizar y descargar un PDF sin iniciar sesión.
---
::

::cta{title="Escribe un documento con diagramas y fórmulas." secondary-label="Leer la documentación" secondary-to="/docs/writing/rich-content"}
Crea un documento, añade un diagrama desde el menú Insertar y descarga el PDF cuando las páginas te convenzan. Sin registro.
::
