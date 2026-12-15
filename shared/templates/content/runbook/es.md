<!-- Un runbook de guardia para un servicio o una plataforma. El bloque de título muestra el título, los servicios cubiertos (subtítulo), el equipo responsable y la fecha; la fecha aparece en todas las páginas porque las copias impresas se quedan obsoletas. Los números de sección los pone el diseño, así que «mira el 3.2» funciona en una llamada. -->

# Cómo usar este runbook

<!-- Dos o tres frases: a quién va dirigido, qué servicios cubre y cómo está organizado un procedimiento (la alerta que te trae aquí y, después, los pasos en orden). Pide al lector que vaya anotando lo que hace en el canal del incidente. -->

> [!IMPORTANT]
> Si hay clientes afectados y no has encontrado la causa en 15 minutos, declara un incidente y avisa por el busca al responsable del incidente.

## Antes de tu guardia

<!-- Una lista que el ingeniero marca en el relevo: el acceso funciona, los tokens son válidos, el busca le llega y ha leído las notas de relevo. Pon entre comillas invertidas el comando que comprueba cada punto. -->

- [ ] Puedes acceder al entorno de producción: `comando para comprobar el acceso`.
- [ ] Tus credenciales son válidas durante toda la guardia.
- [ ] La aplicación del busca está instalada y te ha llegado un aviso de prueba.
- [ ] Has leído las notas de relevo.

# Niveles de gravedad

<!-- Una fila por nivel, del más grave al menos grave. La definición desde el punto de vista del cliente, un ejemplo concreto con un umbral y lo que exige el nivel (a quién avisar, cuándo se actualiza la página de estado). -->

| Nivel | Definición | Ejemplos | Respuesta |
|---|---|---|---|
| SEV-1 | | | |
| SEV-2 | | | |
| SEV-3 | | | |

# Procedimientos

<!-- Un H2 por alerta, con el mismo nombre exacto que tiene en el busca, para que el ingeniero pueda buscarla. Empieza con la línea «Alerta:» en negrita (condición y umbral) y sigue con pasos numerados en el orden en que hay que darlos: qué comprobar, el comando exacto, qué significa cada resultado y cuándo escalar. Pon los comandos de varias líneas en un bloque de código dentro del paso. Copia el bloque del procedimiento para cada alerta adicional. -->

## NombreDeLaAlerta

**Alerta:** Condición y umbral que la disparan.

1. Consulta el panel del componente afectado.
2. Mira el cambio más reciente:
   ```bash
   command --to-run
   ```
3. Si el cambio es la causa, reviértelo. Si no, ve al paso 4.
4. Confirma que la alerta se resuelve en unos minutos. Si no es así, escala.

<!-- Usa un aviso allí donde un paso pueda empeorar las cosas: > [!WARNING] para un comando arriesgado, > [!CAUTION] para algo que hace perder datos. -->

## NombreDeLaSegundaAlerta

**Alerta:** Condición y umbral que la disparan.

1. Primer paso.
2. Segundo paso.

> [!WARNING]
> Lo que no se debe hacer aquí, y por qué.

---

# Escalado

<!-- A quién llamar cuando el procedimiento no sirve: una fila por área, un primer y un segundo contacto (cargos, no solo nombres), el horario que cubren y cómo localizarlos (identificador en el busca, entrada en la agenda). -->

| Área | Primer contacto | Segundo contacto | Horario | Cómo |
|---|---|---|---|---|
| Responsable del incidente | | | 24/7 | |
| | | | | |

# Después del incidente

<!-- Lo que hay que hacer antes de cerrar el incidente. Limítalo a lo que la gente suele olvidar. -->

- [ ] El canal del incidente tiene una cronología con marcas de tiempo en UTC.
- [ ] Los cambios temporales están anotados con un responsable y una fecha de caducidad.
- [ ] Está programada una revisión posterior al incidente.
- [ ] La entrada de la página de estado está marcada como resuelta.

# Referencia rápida

<!-- Tablas de consulta para las tantas de la madrugada: dónde están los paneles y las páginas de estado, y los comandos más usados, con los parámetros variables entre corchetes angulares. -->

## Paneles y enlaces

| Qué | Dónde |
|---|---|
| Visión general del servicio | |
| Registros | |

## Comandos

| Tarea | Comando |
|---|---|
| Registros recientes | `command <service>` |
| Revertir | `command <service>` |
