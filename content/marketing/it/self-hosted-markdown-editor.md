---
title: Editor Markdown collaborativo self-hosted
description: Installa markoto sul tuo server Linux con Docker Compose e un solo script. Componenti, RAM e disco, accesso OIDC, i tuoi modelli IA e i backup.
keywords:
  - editor markdown self-hosted
  - self-hosted markdown editor
  - markdown collaborativo self hosted
  - alternativa a hackmd self-hosted
  - editor markdown docker
  - sovranità digitale
updated: '2026-12-14'
reviewed: true
---

# Un editor Markdown self-hosted

markoto si installa sul tuo server Linux con Docker Compose. Un'istanza self-hosted esegue lo stesso codice e le stesse immagini di markoto.app: scrittura a più mani in tempo reale, anteprima in pagine ed esportazione in PDF, commenti e cronologia, aree di lavoro, base di conoscenza, server MCP e assistente IA sui provider che scegli tu. Un solo script lo installa.

```sh
git clone https://github.com/markoto-app/markoto.git markoto
cd markoto
./install.sh
```

Il programma di installazione chiede un dominio (HTTPS con Let's Encrypt) oppure una porta per il semplice HTTP, gli indirizzi email degli amministratori dell'istanza e, facoltativamente, le chiavi per l'accesso e per l'IA. Genera tutti i segreti, scrive la configurazione, avvia lo stack e attende che l'app risponda correttamente. Puoi eseguirlo di nuovo senza rischi: conserva i tuoi segreti.

## Che cosa ti serve

- Un server Linux con Docker Engine e il **plugin Compose 5.0 o successivo**. Le versioni precedenti di Compose rifiutano i file compose.
- **Circa 6 GB di RAM** per un'istanza piccola, e 15 GB di disco per le immagini più i tuoi dati.
- Per HTTPS: un dominio che punta al server e le porte 80 e 443 aperte. Senza dominio, markoto gira in semplice HTTP su una porta a tua scelta, per una rete locale o dietro il tuo reverse proxy.

## Che cosa viene eseguito

markoto è più pesante di un editor in un solo container. Lo stack ha un container per ogni compito:

- **app**: l'applicazione web e l'API
- **sync**: la collaborazione in tempo reale via WebSocket
- **renderer**: un Chromium headless che genera i PDF
- **markitdown**: converte i file Word, PDF, PowerPoint, Excel, HTML ed EPUB importati
- **postgres** e **valkey**: dati, cronologia dei documenti, limiti di frequenza e lock
- **seaweedfs**: spazio di archiviazione compatibile con S3 per immagini e backup
- **litellm**: il gateway verso i tuoi provider IA
- **traefik** con un proxy in sola lettura per il socket Docker: l'unica porta pubblicata
- **backup**: un dump cifrato giornaliero del database, più due container di configurazione che vengono eseguiti una sola volta

Ogni container gira senza capability Linux, e la maggior parte come utente non root su un filesystem in sola lettura. L'anteprima e l'esportazione in PDF non hanno bisogno di accesso a internet: script, stili e font sono serviti dall'istanza stessa, quindi funziona anche su una rete isolata.

## Accesso

Gli utenti accedono tramite **il tuo provider OpenID Connect**, come Authentik, Keycloak, Authelia, Pocket ID, Zitadel o Dex, e/o tramite GitHub e Google. Senza nessuno di questi l'istanza funziona solo in modalità anonima: le persone possono creare, condividere ed esportare documenti, ma nessuno possiede documenti né usa le aree di lavoro o l'IA.

## L'IA alle tue condizioni

Tutta l'IA è facoltativa. Ogni utente può collegare il proprio provider compatibile con OpenAI per la chat, le immagini e l'input vocale. Come gestore puoi impostare i valori predefiniti dell'istanza, compreso un modello locale tramite Ollama. Nulla viene inviato a un provider IA se nessuno usa una funzione IA. La base di conoscenza ha bisogno di un provider di embedding (Mistral per impostazione predefinita, oppure qualsiasi altro, anche locale).

::tour-clip{scene="yours"}
::

## Backup e aggiornamenti

Il container di backup esegue un dump del database una volta al giorno, lo cifra e conserva le 14 copie più recenti. Per impostazione predefinita stanno nello spazio di archiviazione dell'istanza, sullo stesso disco dei dati: copiale altrove oppure indirizzale a un altro bucket S3. `./install.sh upgrade` scarica la nuova versione e riavvia lo stack; le migrazioni del database vengono eseguite all'avvio e non sono reversibili, quindi fai prima un backup.

## La licenza

markoto ha il **codice sorgente disponibile** (source-available) con la Functional Source License (FSL-1.1-ALv2). Puoi usarlo, modificarlo e ridistribuirlo per qualsiasi scopo, tranne un prodotto o un servizio commerciale concorrente. La licenza indica come consentiti l'uso interno nella tua organizzazione, la didattica non commerciale e la ricerca non commerciale. Ogni versione passa alla licenza Apache-2.0 due anni dopo la pubblicazione. La FSL non è una licenza open source approvata dall'OSI.

## Che cosa non ottieni

- **Non è un'installazione leggera.** Se vuoi un piccolo server per gli appunti su una macchina modesta, un editor più leggero come HedgeDoc può essere più adatto. Vedi [markoto e HedgeDoc a confronto](/it/compare/hedgedoc).
- **Una sola macchina.** La configurazione supportata è Docker Compose su un singolo host. Non c'è un chart per Kubernetes.
- **Il gestore sei tu.** Backup, aggiornamenti e pagine legali della tua istanza sono compito tuo.

## Domande

::faq{json-ld}
---
items:
  - q: Il self-hosting è gratuito?
    a: Sì, per qualsiasi uso diverso da un servizio commerciale concorrente. Su un'istanza self-hosted non ci sono piani né pagamenti; i limiti li imposti tu.
  - q: markoto ha una licenza open source?
    a: "No. Il codice sorgente è disponibile (source-available) con la Functional Source License e ogni versione passa ad Apache-2.0 dopo due anni, ma la FSL non è una licenza open source approvata dall'OSI."
  - q: Quanta RAM serve?
    a: Circa 6 GB per un'istanza piccola, più 15 GB di disco per le immagini e i tuoi dati.
  - q: Quale versione di Docker Compose serve?
    a: Il plugin Compose 5.0 o successivo. Le versioni precedenti rifiutano i file compose.
  - q: Posso usare il Single Sign-On della mia azienda?
    a: Sì, tramite OpenID Connect, per esempio con Keycloak, Authentik, Authelia o Zitadel. È supportato anche l'accesso con GitHub e Google.
  - q: Può funzionare senza accesso a internet?
    a: La scrittura, la collaborazione, l'anteprima e l'esportazione in PDF funzionano su una rete isolata. Solo l'accesso con GitHub o Google, i provider IA esterni e le email richiedono l'accesso all'esterno.
---
::

::cta{title="Installa markoto sul tuo server." label="Leggi la guida all'installazione" to="/docs/self-hosting" secondary-label="Vedi i prezzi" secondary-to="/it/pricing"}
La guida spiega requisiti, configurazione, backup, aggiornamenti e risoluzione dei problemi.
::
