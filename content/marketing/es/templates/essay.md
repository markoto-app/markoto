---
title: Plantilla de ensayo APA en Markdown, con PDF
description: Plantilla de trabajo de estudiante APA 7 en Markdown con portada, tesis, encabezados, citas en bloque y una lista de referencias a doble espacio, en PDF.
keywords:
  - plantilla ensayo apa
  - plantilla apa 7
  - plantilla trabajo apa 7 estudiante
  - portada apa plantilla
  - escribir un ensayo en markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Plantilla de ensayo APA"
updated: '2026-12-14'
reviewed: true
---

# Plantilla de ensayo APA en Markdown

Un ensayo para una asignatura a menudo tiene que seguir las normas APA 7: una portada con tu nombre, el departamento, la asignatura y el docente, texto a doble espacio, encabezados con un estilo fijado y una lista de referencias con sangría francesa. Esta plantilla lo deja todo preparado, para que dediques el tiempo al argumento.

Abajo tienes el comienzo de un ensayo escrito con el tema **Ensayo académico (APA)**. La portada sale del título del documento y de los campos de la portada; el texto empieza justo debajo.

::try-it{theme="essay" height="760"}
---
source: |
  # ¿Siguen enseñando mejor los libros impresos?

  Muchos estudios señalan que se comprende mejor el texto impreso que el texto en pantalla (Clinton, 2019). Pocos se preguntan si la diferencia se mantiene cuando los lectores ya están acostumbrados a las tabletas. Este ensayo sostiene que el soporte importa menos que los hábitos de lectura que lo acompañan.

  # Lo que dicen los experimentos

  Delgado et al. (2018) reunieron 54 estudios y encontraron una pequeña ventaja del papel que crecía con la longitud del texto.[^1] La ventaja desaparecía cuando los lectores podían tomar notas en pantalla.

  > Las pantallas no son peores por ser pantallas. Son peores porque en ellas leemos por encima.
  > (Autor hipotético, 2020, p. 12)

  # Contraargumentos

  La objeción más fuerte es que leer por encima no es un hábito, sino una respuesta a la interfaz. Si es así, una interfaz mejor debería cerrar la brecha.

  # Conclusión

  El soporte condiciona cómo leemos, pero los lectores pueden cambiar la forma en que lo usan.

  # Referencias

  Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, *42*(2), 288-325.

  Delgado, P., Vargas, C., Ackerman, R., & Salmeron, L. (2018). Don't throw away your printed books. *Educational Research Review*, *25*, 23-38.

  [^1]: El tamaño del efecto fue d = 0,21.
---
::

::page-shots{caption="La primera página de la plantilla de ensayo APA: la portada con el nombre, el departamento, la asignatura y el docente."}
---
pages:
  - src: /template-thumbs/essay.webp
    alt: Portada APA con el título del trabajo, el nombre de un autor, un departamento universitario, una asignatura y un docente.
---
::

::cta{title="Empieza tu ensayo con esta plantilla." label="Usar esta plantilla" template="essay" secondary-label="Todas las plantillas" secondary-to="/es/templates"}
Abre el diálogo de nuevo documento con la plantilla de ensayo APA seleccionada: el texto y el tema Ensayo académico (APA) a la vez. Cada sección empieza con una indicación breve.
::

## Qué incluye

- **Portada.** El título, tu nombre y, en el campo de afiliación, el departamento y la universidad, el código y el nombre de la asignatura y el docente, uno por línea. La fecha sale de la portada. El título se repite en lo alto de la página 2, así que la introducción no necesita encabezado.
- **Introducción con una tesis.** La indicación pide una sola frase que tome una postura con la que alguien pueda no estar de acuerdo.
- **Ideas principales.** Un encabezado por argumento: una afirmación, pruebas con citas, y cómo las pruebas apoyan la afirmación.
- **Contraargumentos.** La objeción más fuerte, expuesta con honestidad, y tu respuesta.
- **Conclusión y referencias.** La lista de referencias empieza en una página nueva, a doble espacio y con sangría francesa.

Las indicaciones bajo los encabezados son comentarios de Markdown: visibles en el editor y para el asistente de IA, nunca en la página ni en el PDF.

## Lo que te aporta Markdown aquí

- **Citas en bloque.** Una línea que empieza por `>` compone como bloque, sin comillas, una cita de 40 palabras o más.
- **Notas al pie** con `[^1]`, impresas al pie de la página.
- **Encabezados** en los niveles que usa APA 7, compuestos por el tema.

## Lo que no hace

La plantilla empieza con citas en el texto, como (Autor, Año), y una lista de referencias escritas a mano, a modo de ejemplo. markoto también puede darles formato: añade tus fuentes en el panel Referencias, cítalas como `[@key]` y elige APA ([citas, bibliografía y referencias cruzadas](/docs/writing/citations), en inglés). No comprueba por ti las normas APA. Pregunta a tu docente si algún detalle de maquetación del tema difiere de lo que exige la asignatura; puedes cambiar las fuentes, los márgenes y el encabezado en el tema del documento.

## Para quién es

Para estudiantes que escriben un ensayo de asignatura o un trabajo breve en APA 7, en español, inglés, alemán, francés o italiano (la plantilla existe en los cinco idiomas). Comparte el enlace para una revisión entre compañeros: cualquiera con acceso de edición puede comentar un pasaje.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Es el formato de trabajo de estudiante de APA 7?
    a: "Sigue la estructura de un trabajo de estudiante de APA 7: una portada con nombre, afiliación, asignatura y docente, texto a doble espacio, encabezados de nivel 1 y una lista de referencias con sangría francesa. Contrasta los detalles con lo que pida tu docente."
  - q: ¿markoto da formato a mis citas?
    a: Puede hacerlo. La plantilla empieza con una lista de referencias escrita a mano, a modo de ejemplo. Si añades tus fuentes en el panel Referencias y las citas como [@key], markoto da formato a las citas y a la lista de referencias en APA.
  - q: ¿Un compañero puede comentar mi borrador?
    a: Sí. Cualquiera con acceso de edición al documento puede comentar un pasaje. Comparte el enlace con acceso de edición y ve resolviendo los hilos a medida que los atiendes.
  - q: ¿Puedo escribir el ensayo en español?
    a: Sí. La plantilla existe en español, inglés, alemán, francés e italiano; elige el idioma del documento en el diálogo de nuevo documento.
---
::

::cta{title="Un ensayo APA, maquetado en páginas." label="Usar esta plantilla" template="essay"}
Gratis en markoto.app, sin registro.
::
