---
title: Un server MCP per documenti collaborativi
description: Collega Claude Desktop, Cursor o i tuoi script a markoto via MCP. Il tuo agente legge e modifica documenti Markdown mentre gli altri lo vedono in diretta.
keywords:
  - server mcp per documenti
  - mcp server
  - server mcp markdown
  - claude desktop documenti collaborativi
  - cursor mcp markdown
  - modificare documenti con mcp
# Menu label once reviewed (group + order come from the English page).
navLabel: "Server MCP per agenti"
updated: '2026-12-15'
reviewed: true
---

# Un server MCP per documenti collaborativi

Il Model Context Protocol (MCP) è il modo in cui le app di IA come Claude Desktop, Cursor e Claude Code chiamano strumenti su altri servizi. markoto mette a disposizione un server MCP all'indirizzo `https://markoto.app/mcp`. Collega il tuo agente e potrà elencare, leggere e modificare i tuoi documenti Markdown, commentarli, cambiarne il tema ed esportarli in PDF, con gli stessi strumenti usati dall'assistente integrato di markoto.

La differenza rispetto a un server MCP basato su file: i documenti sono condivisi in tempo reale. Quando il tuo agente ne modifica uno, chiunque lo abbia aperto vede arrivare la modifica, come se un'altra persona stesse scrivendo, e la cronologia la registra come modifica del tuo agente.

## Collegati in tre passaggi

1. **Accedi** a markoto.app (per MCP serve un account) e apri il menu del tuo profilo › **Integrazioni (MCP)**.
2. **Crea un token.** Dagli un nome (“Claude Desktop sul portatile”) e premi **Genera**. Copia il token: inizia con `mkt_` e viene mostrato una sola volta.
3. **Aggiungi il server al tuo client** con l'URL e il token come intestazione Bearer. La pagina Integrazioni mostra questo frammento con il tuo token già inserito:

```json
{
  "mcpServers": {
    "markoto": {
      "url": "https://markoto.app/mcp",
      "headers": { "Authorization": "Bearer <your-token>" }
    }
  }
}
```

In Claude Code basta un comando:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Il punto in cui va inserita la configurazione cambia a seconda del client e della versione: controlla nella documentazione MCP del tuo client come si aggiunge un server remoto con un'intestazione. La [pagina della documentazione su MCP](/docs/ai/mcp) (in inglese) ha i dettagli.

## Che cosa può fare il tuo agente

markoto offre 49 strumenti. Quali vede un client dipende dagli ambiti (scope) del token; un nuovo token li riceve tutti e quattro.

| Ambito | Strumenti |
|---|---|
| `documents:read` | Elencare i tuoi documenti, le cartelle e quelli di un'area di lavoro; cercare tra i documenti; leggere un documento, una struttura o una sezione, con i numeri di riga; leggere i commenti, il tema, il contesto del progetto e il registro delle attività, e cercare nel registro delle attività; elencare i suggerimenti aperti di un documento; contare le pagine; guardare le pagine impaginate e le immagini; esportare in Markdown o PDF |
| `documents:write` | Creare, duplicare e spostare documenti e creare cartelle; modificare documenti (inserire, sostituire e modificare righe, sostituire tutto, e spostare, scambiare, eliminare o rinumerare sezioni), impostare il titolo, cambiare il tema, salvare un preset del tema; aggiungere commenti, rispondere, risolverli ed eliminarli; proporre modifiche come suggerimenti e accettare o rifiutare i suggerimenti; generare un'immagine in un documento |
| `knowledge:read` | Cercare e leggere i file di conoscenza delle aree di lavoro di cui fai parte |
| `web:fetch` | Cercare sul web e leggere una pagina web |

L'impaginazione è ciò che un semplice file Markdown non può dare a un agente: `view_pages` restituisce le immagini delle pagine stampate, così l'agente può controllare dove si spezza una tabella o se pagina 3 è troppo fitta, e `export_document_as_pdf` restituisce il file finito.

Per usare il server in un ciclo di revisione, in cui un agente scrive un piano e il tuo team lo commenta, vedi [rivedere i piani degli agenti IA](/it/review-ai-agent-plans).

## Modifiche che puoi vedere e annullare

Il tuo agente entra nel documento come un collaboratore a sé. La modifica compare in tempo reale in ogni editor aperto. Il [registro delle attività](/docs/import-export) (in inglese) la mostra come fatta dal tuo client MCP (“Claude Desktop”, “Cursor”) per tuo conto, con le differenze, e **Ripristina** riporta il documento a com'era prima.

::tour-clip{scene="history"}
::

## Limiti e sicurezza

- **Un token agisce come te, mai di più.** Non può aprire un documento che tu non puoi aprire né modificarne uno che puoi solo leggere. Gli strumenti fuori dagli ambiti del token non vengono nemmeno elencati, e ogni chiamata viene verificata di nuovo.
- **I token sono salvati come hash.** Revocane uno nella pagina Integrazioni e smette subito di funzionare. Puoi averne fino a 20.
- **Limiti di frequenza.** 120 chiamate di strumenti al minuto per account, 300 richieste al minuto per indirizzo di rete e 240 per token. Il rendering di pagine o PDF condivide la quota di PDF dell'editor (10 al minuto); la generazione di immagini è limitata a 20 all'ora. Fino a 20 connessioni aperte per account; aprirne un'altra chiude quella usata meno di recente, e il client si riconnette.
- **Piano gratuito su markoto.app.** Lì MCP è in sola lettura: l'agente può elencare, cercare e leggere i tuoi documenti ma non modificarli, e il piano gratuito consente 100 chiamate di strumenti al giorno. L'accesso in scrittura e gli strumenti che a noi costano a ogni chiamata (ricerca web, lettura di pagine web, rendering, generazione di immagini) richiedono un piano a pagamento (da Pro in su). Un'istanza self-hosted non ha questi limiti, a meno che il suo gestore non li imposti.
- **La ricerca web e la lettura di pagine web** (da Pro in su su markoto.app) condividono la quota dell'assistente integrato nell'app: per impostazione predefinita al massimo 30 chiamate all'ora e 100 al giorno per account, valori che un gestore può modificare. Nel piano gratuito di markoto.app l'assistente integrato ne ha 20 al giorno. I loro risultati vengono riassunti lato markoto dal tuo provider di chat (il tuo, oppure la quota mensile gratuita). La generazione di immagini richiede un provider di immagini nelle tue [impostazioni del provider IA](/docs/ai/provider) (in inglese).
- **Il modello del tuo agente.** Il ragionamento avviene nel tuo client MCP, con il suo modello e le sue impostazioni di conferma. markoto non ti chiede di confermare le chiamate di strumenti del client; lo fa il tuo client.

## Anche sulle istanze self-hosted

Il server MCP fa parte di ogni istanza di markoto. Su un'istanza [self-hosted](/it/self-hosted-markdown-editor), usa l'indirizzo della tua istanza al posto di `markoto.app`, per esempio `https://docs.example.com/mcp`. I token si creano allo stesso modo, nella pagina Integrazioni di quell'istanza.

## Che cosa non fa (ancora)

- **Solo token di accesso personali.** Non c'è un flusso di accesso OAuth per i client MCP; incolli un token.
- **Solo strumenti.** Il server risponde alle chiamate di strumenti. Non offre risorse né prompt MCP, e non avvisa il tuo agente quando qualcun altro modifica un documento.

## Domande

::faq{json-ld}
---
items:
  - q: Quali client MCP funzionano?
    a: Qualsiasi client che possa collegarsi a un server MCP remoto via HTTP e inviare un'intestazione Authorization, per esempio Claude Desktop, Claude Code e Cursor, oppure i tuoi script con un SDK MCP.
  - q: Il server MCP è gratuito?
    a: Sì. È incluso in un account gratuito su markoto.app (in sola lettura, fino a 100 chiamate di strumenti al giorno; l'accesso in scrittura è incluso da Pro in su) e, senza questi limiti, in ogni istanza self-hosted. Il ragionamento dell'agente gira sul modello del tuo client. Solo la ricerca web e la lettura di pagine web vengono riassunte lato markoto (dal tuo provider di chat o dalla quota mensile gratuita), e la generazione di immagini usa il provider di immagini delle tue impostazioni.
  - q: Le altre persone possono vedere che cosa fa il mio agente?
    a: Sì. Chiunque abbia il documento aperto vede arrivare in tempo reale le modifiche dell'agente, e il registro delle attività le indica come fatte dal tuo client MCP per tuo conto.
  - q: L'agente può leggere documenti a cui non ho accesso?
    a: No. Un token ha al massimo il tuo stesso accesso, limitato ulteriormente dai suoi ambiti.
  - q: Che cosa succede se un token finisce nelle mani sbagliate?
    a: Revocalo nella pagina Integrazioni; smette di funzionare immediatamente. markoto conserva solo un hash del token, quindi non può essere riletto nemmeno da parte nostra.
  - q: Mi serve un account?
    a: Sì. I token appartengono a un account, quindi il server MCP non è disponibile per i visitatori anonimi.
---
::

::cta{title="Dai al tuo agente un documento in cui scrivere." secondary-label="Leggi la documentazione su MCP" secondary-to="/docs/ai/mcp"}
Registrati gratis, crea un token in Integrazioni e collega il tuo client. Inizia da un tuo documento.
::
