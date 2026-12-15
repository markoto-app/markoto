<!-- Une référence d'API : un document de consultation, lu par des développeurs qui cherchent un point d'accès précis. Le bloc de titre affiche le titre, la version de l'API (sous-titre) et la date. Structure : les sections générales d'abord, puis un H1 par ressource, un H2 par point d'accès avec sa méthode et son chemin dans un bloc ```http, des H3 Paramètres / Requête / Réponse, et un H4 par code de statut (« 200 OK »). -->

[[toc]]

# Vue d'ensemble

<!-- Deux ou trois phrases sur ce que fait l'API et sur ses conventions : format des requêtes et des réponses, écriture des montants, des horodatages et des identifiants. Puis l'URL de base. {{description}} -->

```text
https://api.example.com/v1
```

# Authentification

<!-- Comment s'authentifier (en-tête et schéma), où créer les clés, et les types de clés avec ce que chacun autorise. Montrez une requête complète. Signalez où une clé ne doit jamais se retrouver. Ajoutez des H2 pour la gestion des versions et l'idempotence si l'API les prévoit. -->

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY"
```

| Préfixe de clé | Mode | Usage typique |
|---|---|---|
| `test_` | Test | Développement, intégration continue |
| `live_` | Production | Serveurs de production |

> [!WARNING]
> Les clés secrètes ne doivent jamais parvenir à un navigateur ni à une application mobile.

# Erreurs

<!-- La forme d'un corps d'erreur, puis une ligne par code de statut : le type d'erreur, les codes lisibles par machine les plus courants, et si le client doit réessayer. -->

```json
{
  "error": {
    "type": "invalid_request",
    "code": "parameter_invalid",
    "message": "Explication lisible par un humain.",
    "request_id": "req_123"
  }
}
```

| Statut | `type` | Valeurs courantes de `code` | Réessayer ? |
|---|---|---|---|
| 400 | `invalid_request` | | Non |
| 401 | `authentication` | | Non |
| 404 | `invalid_request` | | Non |
| 429 | `rate_limit` | | Oui, après `Retry-After` |
| 500 | `api_error` | | Oui |

# Limites de débit

<!-- Les limites par périmètre, les en-têtes qui les indiquent, et la façon dont un client doit espacer ses requêtes lorsqu'il en atteint une. -->

| Périmètre | Limite | Fenêtre |
|---|---|---|
| Par compte | | |

# Items

<!-- Un H1 par ressource, nommée au pluriel comme dans le chemin. Commencez par une ou deux phrases sur ce que représente la ressource et sur son cycle de vie. Copiez ce bloc pour chaque ressource supplémentaire. -->

## Objet item

<!-- Tous les champs de l'objet : le nom entre accents graves, le type et la signification, y compris les unités, les valeurs autorisées et les cas où le champ vaut null. -->

| Champ | Type | Description |
|---|---|---|
| `id` | string | Identifiant unique. |
| `created` | string | Date de création de l'item. |

## Créer un item

```http
POST /items
```

<!-- Une phrase sur ce que fait le point d'accès et sur ses éventuels effets de bord. -->

### Paramètres

| Nom | Type | Obligatoire | Description |
|---|---|---|---|
| `name` | string | oui | |

### Requête

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY" \
  -d name=example
```

### Réponse

#### 200 OK

```json
{
  "id": "item_123",
  "name": "example",
  "created": "YYYY-MM-DDThh:mm:ssZ"
}
```

#### 400 Bad Request

<!-- Dans quels cas ce statut survient pour ce point d'accès, avec les codes d'erreur correspondants. -->

## Récupérer un item

```http
GET /items/{id}
```

### Paramètres

| Nom | Emplacement | Type | Description |
|---|---|---|---|
| `id` | path | string | L'identifiant de l'item. |

### Réponse

#### 200 OK

Renvoie l'[objet item](#objet-item).

#### 404 Not Found

<!-- Dans quels cas ce statut survient, par exemple un identifiant inconnu ou appartenant à un autre compte. -->
