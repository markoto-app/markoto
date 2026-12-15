<!-- Un documento de diseño o RFC: un único cambio propuesto, escrito de modo que los revisores puedan aceptarlo u objetar sección por sección. El bloque de título muestra el título, el equipo y el tipo de documento (subtítulo) y la fecha. La tabla de abajo es la cabecera del documento: deja Estado en la primera fila (Borrador, En revisión, Aceptado, Rechazado, Sustituido) y actualízalo a medida que avance la decisión. -->

| | |
|---|---|
| **Estado** | Borrador |
| **Autores** | Nombre |
| **Revisores** | Nombre (equipo) |
| **Creado** | AAAA-MM-DD |
| **Última actualización** | AAAA-MM-DD |
| **Incidencia de seguimiento** | - |
| **Fecha límite de decisión** | AAAA-MM-DD |

# Resumen

<!-- Un párrafo para quien no lea nada más: el problema en una frase, qué propones y cuánto cuesta. {{description}} -->

# Motivación

<!-- La situación actual y por qué no basta: qué falla, con qué frecuencia, a quién afecta y con qué pruebas (un incidente, una medición, la carga de soporte). Nombra las restricciones que cualquier solución debe respetar. Un H2 puede contar el incidente o el ejemplo que lo volvió urgente. Una nota al pie ([^1]) mantiene una fuente o una observación secundaria fuera del argumento. -->

# Objetivos

<!-- De tres a cinco resultados, cada uno comprobable tras el despliegue (una cifra, un tiempo, una propiedad). Evita los objetivos que en realidad son soluciones. -->

- Primer objetivo, con una meta medible.
- Segundo objetivo.

## Fuera del alcance

<!-- Lo que esta propuesta deja fuera a propósito, para que los revisores no lo discutan. Indica dónde podría tratarse más adelante. -->

- Primer punto fuera del alcance.

# Propuesta

## Visión general

<!-- El diseño en dos o tres párrafos y, si ayuda, un diagrama pequeño de los componentes y de cómo circulan entre ellos los datos o las peticiones. Sustituye el diagrama de ejemplo o bórralo. -->

```mermaid
flowchart LR
  A[Cliente] --> B[Servicio]
  B --> C[(Almacén)]
```

## Diseño detallado

<!-- Un H2 por parte del diseño (modelo de datos, API, migración, gestión de fallos). Muestra interfaces, esquemas o consultas en bloques de código. Di qué ocurre cuando falla cada parte. -->

# Alternativas consideradas

<!-- Todas las opciones serias, incluida la de no hacer nada, comparadas según los criterios que deciden. Deja vacía la celda superior izquierda para que la primera columna se lea como etiquetas de fila; marca en negrita la opción propuesta en su celda de cabecera. Después, un párrafo breve por cada opción descartada explicando por qué se descartó. -->

| | A: Opción | **B: Opción (propuesta)** | C: No hacer nada |
|---|---|---|---|
| Esfuerzo | | | |
| Riesgo | | | |
| Coste | | | |

# Decisiones

<!-- Las decisiones que este documento pide aceptar a los revisores, un párrafo cada una, empezando por una etiqueta en negrita (D1., D2. …) para que los comentarios puedan referirse a ellas. -->

**D1.** Primera decisión.

**D2.** Segunda decisión.

# Plan de despliegue

<!-- Las fases en orden, cada una con su alcance y el criterio que debe cumplirse antes de empezar la siguiente. Di cómo se revierte cada fase. -->

| Fase | Alcance | Criterio de salida |
|---|---|---|
| 1 | | |
| 2 | | |

# Riesgos

<!-- Qué podría salir mal una vez desplegado el cambio, con qué probabilidad y con qué gravedad, y qué lo reduce. -->

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| | Baja | Alto | |

# Preguntas abiertas

<!-- Preguntas que hay que responder antes de decidir, cada una con un responsable. Márcalas y escribe la respuesta en la misma línea cuando se resuelvan. -->

- [ ] ¿Primera pregunta? (Responsable: Nombre)
- [ ] ¿Segunda pregunta? (Responsable: Nombre)
