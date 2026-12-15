<!-- Una guida di riferimento API: materiale di consultazione, consultato da sviluppatori che cercano un singolo endpoint. Il blocco del titolo riporta il titolo, la versione dell'API (sottotitolo) e la data. Struttura: prima le sezioni generali, poi un H1 per risorsa, un H2 per endpoint con metodo e percorso in un blocco ```http, gli H3 Parametri / Richiesta / Risposta e un H4 per codice di stato (“200 OK”). -->

[[toc]]

# Panoramica

<!-- Due o tre frasi su che cosa fa l'API e sulle sue convenzioni: formato di richieste e risposte, come si scrivono importi, timestamp e ID. Poi l'URL di base. {{description}} -->

```text
https://api.example.com/v1
```

# Autenticazione

<!-- Come ci si autentica (header e schema), dove si creano le chiavi e quali tipi di chiave esistono, con ciò che ciascuno può fare. Mostra una richiesta completa. Indica dove una chiave non deve mai finire. Aggiungi degli H2 per il versionamento e l'idempotenza, se l'API li prevede. -->

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY"
```

| Prefisso della chiave | Modalità | Uso tipico |
|---|---|---|
| `test_` | Test | Sviluppo, CI |
| `live_` | Live | Server di produzione |

> [!WARNING]
> Le chiavi segrete non devono mai arrivare a un browser o a un'app mobile.

# Errori

<!-- La struttura del corpo di un errore, poi una riga per codice di stato: il tipo di errore, i codici leggibili dalla macchina più comuni e se il client deve riprovare. -->

```json
{
  "error": {
    "type": "invalid_request",
    "code": "parameter_invalid",
    "message": "Spiegazione leggibile da una persona.",
    "request_id": "req_123"
  }
}
```

| Stato | `type` | Valori comuni di `code` | Riprovare? |
|---|---|---|---|
| 400 | `invalid_request` | | No |
| 401 | `authentication` | | No |
| 404 | `invalid_request` | | No |
| 429 | `rate_limit` | | Sì, dopo `Retry-After` |
| 500 | `api_error` | | Sì |

# Limiti di frequenza

<!-- I limiti per ambito, gli header che li comunicano e come un client deve rallentare quando ne raggiunge uno. -->

| Ambito | Limite | Finestra |
|---|---|---|
| Per account | | |

# Items

<!-- Un H1 per risorsa, con il nome al plurale come nel percorso. Apri con una o due frasi su che cosa rappresenta la risorsa e sul suo ciclo di vita. Copia questo blocco per ogni altra risorsa. -->

## Oggetto item

<!-- Tutti i campi dell'oggetto: nome tra backtick, tipo e significato, comprese le unità di misura, i valori ammessi e i casi in cui è null. -->

| Campo | Tipo | Descrizione |
|---|---|---|
| `id` | string | Identificatore univoco. |
| `created` | string | Momento in cui l'item è stato creato. |

## Creare un item

```http
POST /items
```

<!-- Una frase su che cosa fa l'endpoint e sugli eventuali effetti collaterali. -->

### Parametri

| Nome | Tipo | Obbligatorio | Descrizione |
|---|---|---|---|
| `name` | string | sì | |

### Richiesta

```bash
curl https://api.example.com/v1/items \
  -H "Authorization: Bearer $API_KEY" \
  -d name=example
```

### Risposta

#### 200 OK

```json
{
  "id": "item_123",
  "name": "example",
  "created": "YYYY-MM-DDThh:mm:ssZ"
}
```

#### 400 Bad Request

<!-- Quando si verifica questo stato per questo endpoint, con i codici di errore pertinenti. -->

## Recuperare un item

```http
GET /items/{id}
```

### Parametri

| Nome | In | Tipo | Descrizione |
|---|---|---|---|
| `id` | path | string | L'ID dell'item. |

### Risposta

#### 200 OK

Restituisce l'[oggetto item](#oggetto-item).

#### 404 Not Found

<!-- Quando si verifica questo stato, ad es. con un ID sconosciuto o appartenente a un altro account. -->
