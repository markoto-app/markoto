---
title: Rivedi i piani degli agenti IA con i commenti
description: Fai scrivere a Claude Code, Cursor o a un altro agente MCP il suo piano in markoto. Il team lo legge e lo commenta sulla pagina, e l'agente legge i commenti.
keywords:
  - rivedere i piani degli agenti ia
  - revisione del piano di claude code
  - revisione del piano di cursor
  - revisione di documenti con mcp
  - rivedere specifiche ia con commenti
# Menu label once reviewed (group + order come from the English page).
navLabel: "Rivedere i piani degli agenti"
updated: '2026-12-14'
reviewed: true
---

# Rivedi piani e specifiche degli agenti IA con il tuo team

Un agente di programmazione scrive un piano, una specifica o un progetto in un file Markdown nel tuo repository. Lì non lo legge nessun altro. markoto dà al piano un posto in cui le persone possono leggerlo: l'agente lo scrive in un documento tramite MCP, il tuo team lo legge come pagina impaginata, commenta le frasi su cui non è d'accordo, e l'agente legge quei commenti e rivede il piano.

## Il ciclo

1. **L'agente scrive il piano.** Tramite il server MCP crea un documento, con il Markdown come corpo, e ti dà il link.
2. **Le persone leggono la pagina.** Il Markdown viene mostrato come una pagina con titoli, tabelle, elenchi di attività e diagrammi, non come sorgente. Si apre nel browser, senza installare nulla.
3. **Le persone commentano.** Seleziona una frase, commenta, menziona un collega. Più revisori lo fanno nello stesso momento; ogni commento è ancorato al passaggio a cui si riferisce.
4. **L'agente legge i commenti.** Dici all'agente di controllare il documento; legge ogni discussione con l'intervallo di righe a cui è legata, le risposte e se è risolta.
5. **L'agente rivede e risponde.** Riscrive le sezioni interessate, risponde nella discussione e risolve quelle di cui si è occupato. Vedi arrivare le sue modifiche nel documento aperto, attribuite al tuo client MCP, e puoi ripristinare la versione precedente.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un commento sul passaggio a cui si riferisce.
  - Una risposta sotto, mostrata non appena viene inviata. In questo ciclo la risposta può arrivare dal tuo agente.
---
::

## Quali strumenti usa l'agente

Il server MCP di markoto offre questi strumenti per il ciclo. Quali vede il tuo client dipende dagli ambiti (scope) del token.

| Passaggio | Strumento | Ambito |
|---|---|---|
| Scrivere il piano | `create_document` (con il Markdown come testo iniziale), `insert_markdown` | `documents:write` |
| Leggere un piano lungo | `outline`, `read_section`, `view_document` | `documents:read` |
| Leggere i riscontri | `read_comments`: id delle discussioni, intervallo di righe, stato di risoluzione, testi e risposte | `documents:read` |
| Rivedere | `replace_section`, `edit_lines`, `replace_text`, `move_section` | `documents:write` |
| Rispondere | `reply_to_comment`, `resolve_comment`, `create_comment` | `documents:write` |
| Controllare il layout | `view_pages` (immagini delle pagine stampate), `export_document_as_pdf` | `documents:read` |

`replace_section` tocca solo le parole cambiate, quindi i commenti sul testo che l'agente non ha toccato restano dove sono, e può rifiutare una modifica se la sezione è cambiata da quando l'agente l'ha letta.

## Collega il tuo agente

In Claude Code basta un comando, con un token di accesso personale preso dal menu del tuo profilo, in **Integrazioni (MCP)**:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Cursor e gli altri client usano lo stesso URL e la stessa intestazione. La [pagina del server MCP](/it/mcp-document-server) e la [documentazione su MCP](/docs/ai/mcp) (in inglese) hanno i dettagli. Un token agisce come te e mai di più: non può aprire un documento che tu non puoi aprire.

## Che cosa sapere prima

- **Per scrivere serve l'accesso in scrittura.** Nel piano gratuito di markoto.app il server MCP è in sola lettura (100 chiamate di strumenti al giorno): un agente può leggere un documento e i suoi commenti, ma non creare il piano né rispondere. L'accesso in scrittura tramite MCP sarà una funzione dei piani a pagamento quando saranno disponibili. Su un'istanza self-hosted l'intero ciclo funziona già oggi, senza limite giornaliero.
- **L'agente non riceve notifiche.** Il server MCP risponde alle chiamate di strumenti e non invia nulla di propria iniziativa. Di' all'agente di leggere i commenti quando la revisione è finita.
- **Per commentare, i revisori hanno bisogno dell'accesso in modifica.** Condividi il documento con un'area di lavoro, oppure con un link con accesso in modifica. Con un link in sola lettura si può leggere il piano ma non commentarlo.
- **Il modello dell'agente è il tuo.** Ragiona nel tuo client MCP, con le sue impostazioni di conferma. markoto non ti chiede di confermare ogni chiamata di strumento.
- **Tutto viene registrato.** La scheda Attività mostra che cosa ha cambiato il tuo client MCP, con le differenze e un pulsante Ripristina.

## Perché un documento e non un file

- **Una pagina che si può rivedere.** Tabelle, elenchi di attività, formule e diagrammi Mermaid vengono disegnati; la revisione avviene sulla pagina, non sul Markdown grezzo.
- **Commenti su una frase.** I revisori discutono di una riga precisa, e la discussione resta legata a quella riga quando l'agente riscrive ciò che sta intorno.
- **In tempo reale.** Vedi le modifiche dell'agente mentre arrivano, come quelle di un altro collaboratore.
- **Cronologia.** Ripristina il piano a com'era prima della revisione dell'agente.
- **Un PDF o una pagina web.** Esporta il piano finito in PDF, oppure pubblicalo come pagina web in sola lettura.

Per partire da una struttura, il modello **Documento di design / RFC** ha un'intestazione di stato, obiettivi, alternative, decisioni e rischi. Di' all'agente di creare il documento a partire da quello, con `create_document` e l'id del modello.

## Che cosa non fa

- **Nessuna sincronizzazione con Git.** Il piano vive in markoto. Scaricalo in Markdown e fanne il commit quando è definitivo.
- **Nessuna approvazione.** C'è una riga di stato che puoi impostare nel documento, ma non un flusso di approvazione.
- **Nessuna notifica all'agente.** Legge i commenti quando glielo chiedi.
- **Solo token di accesso personali.** Non c'è un accesso OAuth per i client MCP.

## Domande

::faq{json-ld}
---
items:
  - q: Il mio agente può leggere i commenti lasciati dal mio team?
    a: "Sì. Lo strumento read_comments restituisce ogni discussione di un documento con l'intervallo di righe a cui è ancorata, lo stato di risoluzione, i testi dei commenti e le risposte. Richiede l'ambito documents:read."
  - q: L'agente può rispondere a un commento e risolverlo?
    a: "Sì, con reply_to_comment e resolve_comment, che richiedono documents:write. Su markoto.app il piano gratuito ha MCP in sola lettura, quindi per scrivere servirà un piano a pagamento quando i piani saranno disponibili, oppure un'istanza self-hosted."
  - q: Quali agenti funzionano?
    a: Qualsiasi client MCP che possa collegarsi a un server remoto via HTTP con un'intestazione Authorization, per esempio Claude Code, Claude Desktop e Cursor, oppure i tuoi script.
  - q: L'agente viene avvisato quando qualcuno commenta?
    a: No. Il server risponde alle chiamate di strumenti e non invia notifiche. Chiedi all'agente di leggere i commenti quando la revisione è finita.
  - q: Le persone possono vedere che cosa ha cambiato l'agente?
    a: Sì. Le sue modifiche compaiono in tempo reale per chiunque abbia il documento aperto, e la scheda Attività le mostra come fatte dal tuo client MCP, con le differenze e un pulsante Ripristina.
  - q: Si sincronizza con un repository Git?
    a: No. markoto non ha un'integrazione con Git. Scarica il piano definitivo in Markdown e aggiungilo tu al tuo repository.
---
::

::cta{title="Un posto dove il tuo agente scrive e il tuo team rivede." secondary-label="Server MCP per documenti" secondary-to="/it/mcp-document-server"}
Registrati, crea un token in Integrazioni e collega il tuo client. Su un'istanza self-hosted l'intero ciclo funziona già oggi.
::
