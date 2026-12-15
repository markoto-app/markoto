<!-- Un artículo de investigación como preprint de arXiv. El bloque de título, en lo alto de la página 1 (tema del documento › Portada), muestra el título, «A Preprint», los autores con sus afiliaciones y la fecha; edítalos allí, no en el texto. Los números de sección los pone el tema: no los escribas nunca. -->

# Resumen

<!-- De 150 a 250 palabras en un solo párrafo, sin citas. Una o dos frases de contexto, una sobre la laguna, una o dos sobre lo que hiciste, dos o tres sobre lo que encontraste (con la cifra principal) y una sobre por qué importa. Esta sección pasa al bloque de título. -->

***Palabras clave*** Primera palabra clave · Segunda palabra clave · Tercera palabra clave

# Introducción

<!-- Un embudo: del contexto amplio al problema concreto y de ahí a tu aportación. Cita solo los trabajos de referencia; el detalle va en Trabajos relacionados. Termina con un párrafo que empiece «En este artículo…» y, si ayuda, una lista numerada de dos a cuatro aportaciones. -->

# Trabajos relacionados

<!-- De dos a cuatro temas, un párrafo cada uno: qué se ha hecho, qué falta y dónde encaja tu trabajo. Sintetiza en lugar de enumerar («X hizo A. Y hizo B.»). Cita con [@key], [@key, p. 12] o [@a; @b], usando las claves de las fuentes que hayas añadido en el panel Referencias. -->

# Método

<!-- Con el detalle suficiente para que otra persona pueda reproducir el trabajo: datos, modelo o procedimiento, supuestos y herramientas utilizadas. A una ecuación a la que te refieras más adelante ponle una etiqueta como {#eq:model} después de su $$ de cierre; se numera sola, y @eq:model en el texto imprime su número. -->

$$
y = f(x; \theta)
$$ {#eq:model}

## Datos

<!-- De dónde proceden los datos, cuántos hay, cómo se dividieron o se muestrearon y qué se excluyó y por qué. -->

## Procedimiento

<!-- Los pasos del método, en orden. Las observaciones secundarias van en notas al pie, que se imprimen al pie de su página. -->

Primer paso.[^1]

# Experimentos

<!-- Cuenta lo que encontraste, no lo que significa. Las tablas y las figuras llevan los resultados; el texto remite a ellas. El título de una tabla va en una línea «Table:» justo encima de ella; con una etiqueta al final ({#tbl:name}) puedes escribir @tbl:name, que imprime «Tabla 1». Una figura es una imagen sola en su párrafo; su texto alternativo se convierte en el pie de figura. -->

## Configuración experimental

<!-- Métodos de referencia, métricas, hardware y los ajustes necesarios para repetir cada experimento. -->

## Resultados

En @tbl:results se compara nuestro método con el de referencia.

Table: Resultados principales. {#tbl:results}

| Método | Métrica A | Métrica B |
|---|--:|--:|
| Referencia | - | - |
| Propuesto | - | - |

# Discusión

<!-- Ahora sí, interpreta. Retoma el resultado principal, compáralo con los trabajos previos, di qué te sorprendió y nombra las limitaciones de forma explícita. -->

# Conclusiones

<!-- Uno o dos párrafos en lenguaje llano para quien solo lea el resumen y las conclusiones: la idea que debe quedar y qué viene después. -->

# Referencias {.unnumbered}

<!-- Se genera a partir de las fuentes que cites. Añádelas en el panel Referencias (icono del libro, encima de la barra lateral): por DOI, pegando BibTeX o importando un archivo .bib o CSL JSON exportado de Zotero. Elige allí el estilo de la revista o del congreso (APA, Chicago, Harvard, IEEE, Vancouver, DIN 1505-2). -->

[[bibliography]]

[^1]: Texto de la nota al pie.
