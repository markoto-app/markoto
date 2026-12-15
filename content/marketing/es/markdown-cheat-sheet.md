---
title: "Markdown cheat sheet: chuleta de sintaxis"
description: "La sintaxis de Markdown en una página, cada ejemplo junto a su resultado: texto, listas, enlaces, tablas, código, notas al pie, fórmulas y avisos."
keywords:
  - markdown cheat sheet
  - chuleta markdown
  - sintaxis markdown
  - tabla markdown
  - notas al pie markdown
  - guía de markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Chuleta de Markdown"
updated: '2026-12-14'
reviewed: true
---

# Markdown cheat sheet: la chuleta de sintaxis

El Markdown que vas a usar de verdad, desde lo básico hasta tablas, notas al pie, fórmulas y diagramas. Cada ejemplo muestra el código fuente junto a su resultado, generado con el mismo código que la vista previa de markoto.

La etiqueta de cada ejemplo indica de dónde viene la sintaxis:

- **CommonMark** es el estándar de Markdown. Casi todos los editores Markdown lo admiten.
- **GitHub Markdown** es lo que muestra GitHub: GitHub Flavored Markdown (tablas, listas de tareas, tachado) más notas al pie, avisos, fórmulas y diagramas Mermaid. Muchos editores admiten la mayor parte.
- **Extensión de markoto** es sintaxis adicional que markoto interpreta. Otros editores pueden mostrarla como texto sin formato.

## Encabezados

Una `#` por nivel, de `#` (título) a `######`. Deja un espacio después de las almohadillas.

::sample{kind="commonmark"}
---
source: |
  # Título
  ## Sección
  ### Subsección
---
::

## Negrita, cursiva y tachado

::sample{kind="commonmark"}
---
source: |
  **Negrita**, *cursiva* y ***las dos***.
  También con guiones bajos: __negrita__, _cursiva_.
---
::

::sample{kind="gfm"}
---
source: |
  ~~Tachado~~
---
::

El resaltado, el texto insertado, los subíndices y los superíndices son extensiones:

::sample{kind="markoto"}
---
source: |
  Texto ==resaltado== e ++insertado++.
  H~2~O y E = mc^2^
---
::

## Párrafos y saltos de línea

Una línea en blanco empieza un párrafo nuevo. En markoto, un salto de línea simple dentro de un párrafo se conserva, como en un mensaje de chat. CommonMark a secas une las dos líneas en una, así que en otros editores hay que terminar la línea con dos espacios o una barra invertida para forzar el salto.

::sample{kind="markoto"}
---
source: |
  Primera línea
  segunda línea, mismo párrafo.

  Un párrafo nuevo.
---
::

La tipografía es automática: `--` se convierte en una raya corta, `---` en una raya larga, `...` en puntos suspensivos, y las comillas rectas pasan a ser tipográficas.

## Listas

Las viñetas empiezan con `-`, `*` o `+`; los elementos numerados, con `1.`. Sangra dos espacios para anidar.

::sample{kind="commonmark"}
---
source: |
  - Manzanas
  - Peras
    - Conferencia
    - Blanquilla

  1. Precalienta el horno
  2. Mezcla la masa
  3. Hornea 25 minutos
---
::

Las listas de tareas llevan corchetes después del guion. Una `x` marca la casilla.

::sample{kind="gfm"}
---
source: |
  - [x] Escribir el borrador
  - [ ] Pedir opiniones
  - [ ] Enviar el PDF
---
::

## Enlaces e imágenes

::sample{kind="commonmark"}
---
source: |
  [Ayuda de CommonMark](https://commonmark.org/help/)
  [Con texto emergente](https://commonmark.org "La especificación")
---
::

Las direcciones web y de correo sueltas se convierten en enlaces sin ninguna sintaxis:

::sample{kind="gfm"}
---
source: |
  Consulta la especificación en https://commonmark.org.
---
::

Una imagen es un enlace con `!` delante; el texto entre corchetes es el texto alternativo. markoto lo muestra como pie de imagen. Las llaves después de la imagen fijan su tamaño; los números sin unidad son píxeles.

::sample{kind="markoto"}
---
source: |
  ![El sello de markoto](/markoto-logos/seal-master-light.svg){width=64}
---
::

En markoto, arrastra una imagen al editor o pégala para subirla (PNG, JPEG, GIF o WebP, hasta 10 MB); el Markdown se inserta solo.

## Citas y líneas horizontales

::sample{kind="commonmark"}
---
source: |
  > Markdown pretende ser tan fácil de leer
  > y de escribir como sea posible.

  ***

  Texto después de la línea.
---
::

Una línea horizontal son tres o más `-`, `*` o `_` en una línea aparte. Usa `***` o `___` justo debajo de una línea de texto: ahí, `---` convierte la línea de arriba en un encabezado.

## Código

El código en línea va entre acentos graves. Un bloque delimitado usa tres acentos graves; el nombre del lenguaje tras la apertura activa el resaltado de sintaxis (unos 190 lenguajes).

::sample{kind="commonmark"}
---
source: |
  Ejecuta primero `npm install`.

  ```python
  def saluda(nombre):
      return f"¡Hola, {nombre}!"
  ```
---
::

## Tablas

Una tabla Markdown se escribe con barras verticales, que separan las columnas; la segunda fila separa la cabecera. Los dos puntos de esa fila fijan la alineación: izquierda, centro o derecha.

::sample{kind="gfm"}
---
source: |
  | Artículo | Uds. | Precio |
  |:---------|:----:|-------:|
  | Papel    |  2   |   4,50 |
  | Lápices  | 12   |   9,00 |
---
::

No hace falta que las columnas queden alineadas en el código fuente. El menú **Insertar** de markoto tiene un selector de tamaño de tabla, así que rara vez escribirás tú la fila separadora.

## Notas al pie

Una marca en el texto y la nota en cualquier punto más abajo. La nota se numera sola; en la vista previa y el PDF de markoto va al pie de la página.

::sample{kind="gfm"}
---
source: |
  Markdown se publicó en 2004.[^1]

  [^1]: Lo creó John Gruber, con Aaron Swartz.
---
::

## Avisos

Una cita cuya primera línea es exactamente `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` o `[!CAUTION]`. markoto no admite texto después de la marca en esa primera línea.

::sample{kind="gfm"}
---
source: |
  > [!TIP]
  > Pulsa Cmd/Ctrl + P para imprimir el documento.

  > [!WARNING]
  > Esto borra el archivo para todo el mundo.
---
::

## Fórmulas

LaTeX entre símbolos de dólar simples para una fórmula en línea, o entre dos líneas `$$` para una fórmula en bloque. Escribe `\$` para un símbolo de dólar literal. En markoto, una fórmula con errores se muestra en rojo en lugar de romper la página.

::sample{kind="gfm"}
---
source: |
  Einstein: $E = mc^2$

  $$
  \sum_{i=1}^{n} i = \frac{n(n+1)}{2}
  $$
---
::

## Diagramas

Un bloque delimitado con el lenguaje `mermaid` se convierte en un diagrama: de flujo, de secuencia, de clases, de estados, ER, Gantt, circular, mapa mental, grafo de Git o línea de tiempo.

````markdown
```mermaid
pie title En qué se va el tiempo
  "Escribir" : 45
  "Corregir" : 35
  "Dar formato" : 20
```
````

En markoto, el diagrama aparece en la vista previa y en el PDF con las fuentes y los colores del documento:

::flow-strip{id="rich-content" frames="20" caption="Un gráfico circular de Mermaid en markoto: el código fuente a la izquierda, la página a la derecha."}
::

## Listas de definiciones y abreviaturas

Un término en una línea y `: ` más la definición en la siguiente. Una línea de abreviatura añade un texto emergente a cada aparición de la palabra.

::sample{kind="markoto"}
---
source: |
  Markdown
  : Un formato de texto plano para escribir documentos.

  CommonMark
  : La especificación que siguen la mayoría de los editores.

  *[PDF]: Portable Document Format

  Exporta el PDF desde el menú Archivo.
---
::

## Atributos

Las llaves después de un elemento añaden un id, clases o un estilo. Un párrafo los recibe en la línea siguiente. Solo se conserva un conjunto seguro: `class`, `id`, `style`, `width`, `height`, `title`, `aria-*` y `role`.

::sample{kind="markoto"}
---
source: |
  ## Introducción {#intro}

  Este párrafo está centrado.
  {style="text-align: center"}
---
::

## Tabla de contenidos, saltos de página y notas privadas

- `[[toc]]` en una línea aparte inserta una tabla de contenidos con los encabezados de nivel 1 a 4. En el PDF lleva números de página.
- `<!-- pagebreak -->` en una línea aparte empieza una página nueva en la vista previa y en el PDF.
- Cualquier otra cosa entre `<!--` y `-->` es una nota privada: se queda en el Markdown, pero no aparece en la vista previa, en el PDF ni en una vista compartida.

::sample{kind="markoto"}
---
source: |
  [[toc]]

  ## Resultados
  Las pruebas han pasado. <!-- repasar las cifras con Javier -->

  ## Próximos pasos
  A publicar.
---
::

## Lo que no funciona en markoto

- **El HTML en bruto** no se interpreta: las etiquetas se muestran como texto. Usa la sintaxis de arriba.
- **Los contenedores `:::`** no se admiten; usa un aviso.
- **Los tamaños de imagen en el texto alternativo**, como `![alt =50%](url)`, no funcionan; escribe `![alt](url){width=50%}`.

Todos los detalles, incluidos los pies de imagen y las reglas completas de los atributos, están en la [referencia de Markdown](/docs/writing/markdown-reference) (en inglés).

## Pruébalo

Edita el Markdown y las páginas se actualizan mientras escribes, maquetadas igual que en markoto. No se guarda nada mientras escribes.

::try-it{theme="modern"}
---
source: |
  # Cuaderno de campo

  Un informe breve con la sintaxis de esta página.

  ## Resultados

  - [x] Encabezados, **negrita** y *cursiva*
  - [x] Tablas y notas al pie[^1]
  - [ ] Tu propio texto

  | Semana | Visitas | Variación |
  |:-------|--------:|----------:|
  | 1      |    1240 |         – |
  | 2      |    1610 |     +30 % |

  > [!TIP]
  > Añade `<!-- pagebreak -->` en una línea aparte para empezar una página nueva.

  El área de un círculo es $A = \pi r^2$.

  [^1]: Las notas aparecen al pie de la página.
---
::

::cta{title="Pruébalo con tu propio Markdown." secondary-label="Leer la documentación" secondary-to="/docs/writing/markdown-reference"}
markoto muestra cada página mientras escribes y exporta un PDF idéntico. Gratis en markoto.app, sin registro.
::
