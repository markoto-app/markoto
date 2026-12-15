---
title: Plantilla de apuntes de clase en Markdown
description: Plantilla de apuntes de clase en Markdown con objetivos de aprendizaje, definiciones, teoremas, ejemplos resueltos y ejercicios, en PDF. Fórmulas en LaTeX.
keywords:
  - plantilla apuntes de clase
  - apuntes en markdown
  - plantilla apuntes universidad
  - apuntes de matemáticas pdf
  - plantilla material docente markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de apuntes de clase"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de apuntes de clase en Markdown

Los apuntes de clase se leen dos veces: durante el curso y otra vez antes del examen. Necesitan los objetivos de aprendizaje al principio, definiciones que se puedan volver a encontrar, ejemplos resueltos y ejercicios al final. Esta plantilla lo tiene todo, compuesto con el tema **Apuntes de clase**, con secciones numeradas y un bloque de título con la asignatura, el docente y la fecha.

Abajo tienes una clase breve escrita con ella. Edita el Markdown y la vista previa se actualiza al momento.

::try-it{theme="lecture-notes" height="760"}
---
source: |
  # Clase 3: Media y varianza

  # Objetivos de aprendizaje {.unnumbered}

  Después de esta clase sabrás:

  - calcular la media y la varianza de un conjunto de datos;
  - explicar por qué la varianza va al cuadrado;
  - decidir cuándo la mediana resume mejor los datos.

  # La media

  Media
  : La **media** de $n$ valores es su suma dividida entre $n$.

  > [!TIP]
  > Intuición: la media es el punto en el que queda en equilibrio una regla con pesos encima.

  **Ejemplo 3.1.** Los valores 2, 4 y 9 tienen la media

  $$
  \bar{x} = \frac{2 + 4 + 9}{3} = 5.
  $$

  # La varianza

  > [!IMPORTANT]
  > **Teorema 3.2.** La varianza es la media de los cuadrados de las desviaciones respecto a la media: $s^2 = \frac{1}{n}\sum_i (x_i - \bar{x})^2$.

  > [!WARNING]
  > Dividir entre $n - 1$ en lugar de $n$ da la varianza muestral. Comprueba cuál usa tu formulario.

  # Ejercicios

  1. Calcula la varianza de 2, 4 y 9.
  2. Dos conjuntos de datos tienen la misma media. ¿Pueden tener varianzas distintas?
  3. ★ Demuestra que sumar una constante a todos los valores no cambia la varianza.
---
::

::page-shots{caption="La primera página de la plantilla de apuntes de clase, con el bloque de título con la asignatura, el docente y la fecha."}
---
pages:
  - src: /template-thumbs/lecture-notes.webp
    alt: Primera página de la plantilla de apuntes de clase con un bloque de título, los objetivos de aprendizaje y el comienzo del primer tema.
---
::

::cta{title="Empieza tu próxima clase con esta plantilla." label="Usar esta plantilla" template="lecture-notes" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de apuntes de clase seleccionada: el texto y el tema Apuntes de clase a la vez.
::

## Qué incluye

- **Bloque de título.** La asignatura y el cuatrimestre como subtítulo, el título de la clase, el docente y la fecha.
- **Objetivos de aprendizaje.** De tres a cinco objetivos, cada uno encabezado por un verbo con el que el alumnado pueda autoevaluarse.
- **Temas con definiciones.** Una lista de definiciones para los términos, un recuadro de consejo para la intuición y un ejemplo resuelto numerado por clase (3.1, 3.2) para que se pueda citar.
- **El resultado principal.** Un teorema en un aviso, una demostración, una observación sobre cuándo se aplica y una advertencia sobre el error habitual.
- **Resumen y ejercicios.** Ejercicios, de los rutinarios a los difíciles (marca los difíciles con una estrella), con apartados (a), (b), (c) como lista anidada, y después lecturas recomendadas.

Las notas grises bajo cada encabezado son comentarios de Markdown: se ven en el editor y las ve el asistente de IA, pero nunca salen en el PDF.

## Lo que te aporta Markdown aquí

- **Fórmulas con sintaxis LaTeX**, en línea con `$...$` y en bloque con `$$...$$`, que KaTeX muestra en la vista previa y en el PDF.
- **Avisos** (`> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!NOTE]`) para la intuición, los teoremas y los tropiezos.
- **Diagramas** con Mermaid, y bloques de código con resaltado de sintaxis para clases de programación.
- **Secciones numeradas** por el tema, así que nunca escribes números que se quedan desfasados cuando mueves una sección.

## Reutilízala cada semana

Duplica la clase de la semana pasada (**Archivo › Duplicar**, con una cuenta) para conservar el bloque de título y la estructura. El alumnado puede abrir un enlace de solo lectura, o publicas los apuntes como página web: una instantánea en su propia dirección que cualquiera puede leer sin cuenta. La publicación está incluida en todos los planes.

## Lo que no hace

Los ejercicios son texto: markoto no tiene cuestionarios ni comprobación de respuestas, ni modo de diapositivas. Mira [markoto para docentes](/es/for-teachers) para ver lo que sí ofrece.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Puedo escribir fórmulas en los apuntes?
    a: Sí. Las fórmulas en línea y en bloque con sintaxis LaTeX se muestran con KaTeX en la vista previa y en el PDF.
  - q: ¿El alumnado puede leer los apuntes sin cuenta?
    a: Sí. Comparte el documento en modo de solo lectura o publícalo como página web. Cualquiera que tenga la dirección puede leerlo sin registrarse.
  - q: ¿Puedo numerar automáticamente los teoremas y los ejemplos?
    a: Los números de sección los pone el tema. Las definiciones, los teoremas y los ejemplos se numeran a mano (3.1, 3.2) en una etiqueta en negrita al inicio del párrafo, para que se puedan citar.
  - q: ¿Puedo imprimir los apuntes para repartirlos?
    a: Sí. Descarga el PDF con Archivo › Exportar › PDF. Tiene las mismas páginas que la vista previa.
---
::

::cta{title="Apuntes de clase que se imprimen como un buen manual." label="Usar esta plantilla" template="lecture-notes"}
Gratis en markoto.app, sin registro.
::
