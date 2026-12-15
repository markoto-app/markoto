---
title: Editor Markdown collaborativo per i team
description: "Scrivi in Markdown con altri in tempo reale: cursori dal vivo, discussioni nei commenti, ogni modifica con differenze e ripristino, aree di lavoro con ruoli."
keywords:
  - editor markdown collaborativo
  - collaborative markdown editor
  - markdown in tempo reale
  - editor markdown per team
  - editor di testo online condiviso
# Menu label once reviewed (group + order come from the English page).
navLabel: "Scrittura collaborativa"
updated: '2026-12-15'
reviewed: true
---

# Un editor Markdown collaborativo

Invia il link di un documento e chiunque lo apra modifica lo stesso testo nello stesso momento. Vedi i cursori e i nomi degli altri, le modifiche arrivano mentre vengono scritte, e non ci sono né un pulsante per salvare né conflitti da risolvere. Sono compresi i commenti, una cronologia completa e le aree di lavoro con ruoli.

::tour-clip{scene="collab"}
::

## Scrivi insieme, nello stesso momento

Due persone possono scrivere nello stesso paragrafo senza sovrascriversi: markoto unisce le modifiche man mano che avvengono. La barra in alto mostra chi è nel documento, e ogni persona ha un cursore del proprio colore. Funziona anche senza account: un documento anonimo può essere modificato da chiunque abbia il link.

::flow-strip{id="two-writers-one-document" frames="07,10"}
---
captions:
  - Un paragrafo scritto da una seconda persona compare nell'editor della prima. Gli avatar in alto mostrano chi è nel documento.
  - Un commento della seconda persona arriva nella barra laterale, ancorato alla riga a cui si riferisce.
---
::

## Discuti nei commenti

Seleziona un passaggio e aggiungi un commento. La discussione è ancorata a quelle parole e le segue quando il testo intorno cambia. Gli altri rispondono sotto, in un'area di lavoro puoi menzionare i membri con `@`, e una discussione risolta si fa da parte ma resta leggibile. Se l'assistente IA è configurato, `@markoto` in un commento gli chiede di rispondere o di fare la modifica.

::flow-strip{id="have-a-discussion" frames="11,15"}
---
captions:
  - Una risposta compare sotto il commento non appena viene inviata.
  - Le discussioni risolte passano in una sezione a parte, dove si possono ancora leggere.
---
::

## Ogni modifica, con le differenze

La scheda Attività elenca ogni modifica con chi l'ha fatta, quando e quante righe sono cambiate. Apri una voce per vedere le differenze. Nello stesso elenco ci sono i commenti, le modifiche al titolo e al tema e le modifiche dell'IA. **Ripristina** riporta il documento a com'era subito prima di una modifica, per tutti, e anche il ripristino compare nell'elenco, quindi si può annullare a sua volta. Nel piano gratuito di markoto.app la scheda Attività risale a 30 giorni; i piani a pagamento e le istanze self-hosted non hanno limiti.

::flow-strip{id="see-what-changed-in-past-edits" frames="05" caption="Una voce della scheda Attività, aperta per mostrarne le differenze: in verde le righe aggiunte, in rosso quelle rimosse."}
::

::flow-strip{id="restore-an-earlier-version" frames="09" caption="Dopo un ripristino: il testo è tornato, e il ripristino compare nella scheda Attività come qualsiasi altra modifica."}
::

Altro nella documentazione (in inglese): [vedere che cosa è cambiato](/docs/import-export/see-changes) e [ripristinare una versione precedente](/docs/import-export/restore).

## Aree di lavoro e ruoli

Un'area di lavoro contiene i documenti di un team. Inviti le persone via email, ed entrano quando accettano l'invito. I ruoli sono tre: gli **amministratori** gestiscono i membri e l'area di lavoro, gli **editor** scrivono e commentano, i **visualizzatori** leggono. Un'area di lavoro conserva sempre almeno un amministratore.

::flow-strip{id="roles-inside-a-workspace" frames="08" caption="Il pannello dei membri: ogni persona ha un ruolo, e un amministratore lo cambia dall'etichetta accanto al nome."}
::

I documenti fuori da un'area di lavoro si condividono tramite link. Il proprietario sceglie una di quattro modalità: privato, chiunque abbia il link può modificare, chiunque abbia il link può visualizzare, oppure protetto da password. Vedi la [documentazione sulla condivisione](/docs/sharing) e quella sulle [aree di lavoro](/docs/workspaces) (in inglese).

## Suggerire invece di modificare

Passa da **Modifica** a **Suggerimento** e le tue modifiche compaiono come proposte: le aggiunte sottolineate, le eliminazioni barrate. Chi modifica il documento accetta o rifiuta ciascuna proposta, e ogni suggerimento può avere una breve discussione di risposte. Il proprietario può richiedere i suggerimenti a tutti, per esempio quando un cliente o un relatore rivede una bozza. Vedi [suggerire e rivedere le modifiche](/docs/collaborate/suggestions) (in inglese).

## L'IA è un collaboratore che puoi vedere

Quando l'assistente IA modifica un documento, entra come un'altra persona: il suo cursore e le sue modifiche compaiono in tempo reale per tutti, nel rosso di markoto, e le sue modifiche sono nella cronologia come quelle di chiunque altro. Puoi ripristinare ciò che ha cambiato. Per l'IA serve un account; su markoto.app funziona con una piccola quota mensile oppure con il [tuo provider IA](/docs/ai/provider) (in inglese).

## Che cosa non fa

- **Nessuna modalità offline.** Per aprire un documento serve una connessione. Una breve interruzione mentre scrivi non è un problema: le modifiche si sincronizzano quando torni online.
- **Markdown, non un programma di videoscrittura.** Tutti modificano il sorgente Markdown; l'anteprima in pagine sta lì accanto.

## Installalo per il tuo team

Puoi installare markoto sul tuo server, con l'accesso tramite il provider di identità della tua azienda. Vedi [markoto in self-hosting](/it/self-hosted-markdown-editor).

Stai scegliendo tra più strumenti, o cerchi un'alternativa a Google Docs o a CryptPad? Guarda markoto accanto a [HackMD](/it/compare/hackmd), [HedgeDoc](/it/compare/hedgedoc) e [Google Docs](/it/compare/google-docs). I limiti del piano gratuito sono nella [pagina dei prezzi](/it/pricing).

## Domande

::faq{json-ld}
---
items:
  - q: La collaborazione in tempo reale è gratis?
    a: Sì. La scrittura a più mani dal vivo, i commenti e la cronologia fanno parte del piano gratuito di markoto.app, e i documenti anonimi si possono modificare insieme senza account.
  - q: Quante persone possono modificare un documento contemporaneamente?
    a: Non c'è un limite di collaboratori per documento. Può partecipare chiunque abbia un link di modifica o il ruolo di editor nell'area di lavoro. Nel piano gratuito di markoto.app un'area di lavoro ospita fino a 3 persone (membri più inviti in sospeso); i piani a pagamento ne consentono di più, e un'istanza self-hosted non ha questo limite.
  - q: I collaboratori devono avere un account?
    a: No, per un documento condiviso con un link di modifica o di visualizzazione. Per entrare in un'area di lavoro serve un account con l'indirizzo email invitato.
  - q: Posso vedere chi ha cambiato che cosa?
    a: Sì. La scheda Attività elenca ogni modifica con autore e ora, mostra le differenze e può ripristinare il documento a com'era prima di qualsiasi modifica (fino a 30 giorni indietro nel piano gratuito di markoto.app).
  - q: C'è una modalità per suggerire o tenere traccia delle modifiche?
    a: Sì. In modalità Suggerimento le tue modifiche compaiono come proposte, e chi può modificare il documento accetta o rifiuta ciascuna proposta. Il proprietario può anche richiedere che tutti suggeriscano invece di modificare. La cronologia conserva inoltre ogni versione, così ogni modifica si può rivedere e annullare in seguito.
  - q: Possiamo installarlo sui nostri server?
    a: Sì. markoto si installa su un server Linux con Docker Compose e un solo script, con l'accesso tramite il tuo provider OpenID Connect.
---
::

::cta{title="Scrivi insieme agli altri, da subito." secondary-label="Leggi la documentazione sulla collaborazione" secondary-to="/docs/collaborate/live-collab"}
Crea un documento e invia il link. Chi collabora con te non ha bisogno di un account.
::
