<!-- Una referencia de API: material de consulta para desarrolladores que buscan un endpoint concreto. El bloque de título muestra el título, la versión de la API (subtítulo) y la fecha. Estructura: primero las secciones generales, después un H1 por recurso, un H2 por endpoint con su método y su ruta en un bloque ```http, H3 Parámetros / Petición / Respuesta y un H4 por código de estado («200 OK»). -->

[[toc]]

# Descripción general

<!-- Dos o tres frases sobre qué hace la API y sus convenciones: formato de peticiones y respuestas, cómo se escriben los importes, las marcas de tiempo y los identificadores. Después, la URL base. {{description}} -->

```text
https://api.example.com/v1
```

# Autenticación

<!-- Cómo autenticarse (cabecera y esquema), dónde se crean las claves y qué tipos de clave hay, con lo que permite cada uno. Muestra una petición completa. Advierte dónde no debe acabar nunca una clave. Añade H2 para el versionado y la idempotencia si la API los tiene. -->

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY"
```

| Prefijo de la clave | Modo | Uso habitual |
|---|---|---|
| `test_` | Pruebas | Desarrollo, CI |
| `live_` | Real | Servidores de producción |

> [!WARNING]
> Las claves secretas no deben llegar nunca a un navegador ni a una aplicación móvil.

# Errores

<!-- La forma del cuerpo de un error y, después, una fila por código de estado: el tipo de error, los códigos más habituales legibles por máquina y si el cliente debe reintentar. -->

```json
{
  "error": {
    "type": "invalid_request",
    "code": "parameter_invalid",
    "message": "Explicación legible para personas.",
    "request_id": "req_123"
  }
}
```

| Estado | `type` | Valores habituales de `code` | ¿Reintentar? |
|---|---|---|---|
| 400 | `invalid_request` | | No |
| 401 | `authentication` | | No |
| 404 | `invalid_request` | | No |
| 429 | `rate_limit` | | Sí, tras `Retry-After` |
| 500 | `api_error` | | Sí |

# Límites de peticiones

<!-- Los límites por ámbito, las cabeceras que los comunican y cómo debe espaciar el cliente sus reintentos cuando alcanza uno. -->

| Ámbito | Límite | Ventana |
|---|---|---|
| Por cuenta | | |

# Items

<!-- Un H1 por recurso, con el nombre en plural, igual que en la ruta. Empieza con una o dos frases sobre qué representa el recurso y su ciclo de vida. Copia este bloque para cada recurso adicional. -->

## El objeto item

<!-- Todos los campos del objeto: nombre entre comillas invertidas, tipo y significado, incluidas las unidades, los valores permitidos y cuándo es null. -->

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | string | Identificador único. |
| `created` | string | Cuándo se creó el item. |

## Crear un item

```http
POST /items
```

<!-- Una frase sobre qué hace el endpoint y sus posibles efectos secundarios. -->

### Parámetros

| Nombre | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `name` | string | sí | |

### Petición

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY" \
  -d name=example
```

### Respuesta

#### 200 OK

```json
{
  "id": "item_123",
  "name": "example",
  "created": "AAAA-MM-DDThh:mm:ssZ"
}
```

#### 400 Bad Request

<!-- Cuándo se produce este estado en este endpoint, con los códigos de error correspondientes. -->

## Obtener un item

```http
GET /items/{id}
```

### Parámetros

| Nombre | En | Tipo | Descripción |
|---|---|---|---|
| `id` | path | string | El identificador del item. |

### Respuesta

#### 200 OK

Devuelve el [objeto item](#el-objeto-item).

#### 404 Not Found

<!-- Cuándo se produce este estado; p. ej., un identificador desconocido o uno que pertenece a otra cuenta. -->
