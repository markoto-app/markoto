---
title: 'markoto vs Obsidian: note o documento condiviso?'
description: markoto e Obsidian a confronto. File locali o browser, Sync e Publish, scrittura a più mani in tempo reale, PDF, plugin e prezzi. Dati verificati.
keywords:
  - markoto vs obsidian
  - alternativa a obsidian
  - obsidian alternativa
  - obsidian collaborazione
  - alternativa a obsidian publish
  - obsidian collaborazione in tempo reale
# The Italian hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Obsidian
navOrder: 50
updated: '2026-12-14'
reviewed: true
---

# markoto vs Obsidian

Con entrambi si scrive in Markdown, ma risolvono problemi diversi.

**Obsidian** è una base di conoscenza personale. Le tue note sono semplici file Markdown sul tuo dispositivo, collegati tra loro, e funzionano offline. Migliaia di plugin e temi della comunità ne cambiano quasi ogni aspetto. Obsidian Sync e Obsidian Publish sono componenti aggiuntivi a pagamento per sincronizzare tra dispositivi e mettere le note su un sito web.

**markoto** è per documenti che più persone scrivono insieme e che alla fine diventano pagine: report, articoli, proposte, dispense. Funziona nel browser, le persone modificano lo stesso testo nello stesso momento, e l'anteprima mostra le pagine stampate, che il PDF riproduce tali e quali.

Molti usano entrambi: Obsidian per le proprie note, markoto quando una nota diventa un documento che qualcun altro deve leggere, modificare o stampare.

## Confronto delle funzioni

::compare-facts{competitor="obsidian"}
::

## Dove Obsidian è migliore

- **I tuoi file, sul tuo dispositivo.** Obsidian conserva le note come semplici file Markdown in una cartella che è tua. Puoi farne il backup, metterle in Git o aprirle in qualsiasi editor. markoto conserva i documenti su un server; per avere un file scarichi il Markdown.
- **Offline.** Obsidian funziona senza connessione su desktop e su dispositivi mobili. markoto ne ha bisogno; conserva soltanto le modifiche fatte durante una breve interruzione.
- **Canvas e plugin locali.** Obsidian include Canvas per lavagne libere e migliaia di plugin della community. markoto offre `[[wikilink]]` nei workspace, backlink e vista a grafo locale e di workspace, ma non ha Canvas né un sistema di plugin.
- **Plugin.** Migliaia di plugin e temi della comunità aggiungono attività, calendari, ripetizione spaziata, altri formati di esportazione e molto altro. markoto non ha un sistema di plugin; cambi l'aspetto di un documento con i temi e il CSS personalizzato.
- **Sincronizzazione con crittografia end-to-end.** Obsidian Sync cifra il tuo vault end-to-end, e puoi scegliere una regione a Francoforte. In markoto i dati sono cifrati in transito e a riposo, ma i suoi server possono leggere i documenti.
- **Gratuito per qualsiasi uso, anche se non open source.** L'app Obsidian non costa nulla, nemmeno per lavoro; la licenza commerciale è facoltativa.

## Dove markoto è migliore

- **Scrittura a più mani in tempo reale.** Più persone scrivono contemporaneamente nello stesso documento e vedono i cursori degli altri. I vault condivisi di Obsidian sincronizzano i file tra un massimo di 20 persone e uniscono le modifiche; Obsidian afferma che la modifica in tempo reale dello stesso file non è ancora supportata.
- **Niente da installare, nessun account per partecipare.** Un documento markoto si apre in qualsiasi browser. Chiunque abbia il link può modificarlo, senza registrarsi, se il proprietario lo consente.
- **Pagine e PDF.** markoto mostra pagine A4 o Letter mentre scrivi, con temi di stampa, copertina, intestazioni, piè di pagina, numeri di pagina e un sommario con i numeri di pagina. L'esportazione in PDF integrata di Obsidian imposta formato pagina e margini; intestazioni, piè di pagina e numeri di pagina richiedono plugin, e sui dispositivi mobili non esporta.
- **Commenti e cronologia per chiunque sia nel documento.** Discussioni ancorate al testo, e ogni modifica con differenze e ripristino (fino a 30 giorni indietro nel piano gratuito di markoto.app, senza limiti con il self-hosting). Obsidian conserva le versioni dei file con Sync (1 o 12 mesi).
- **Assistente IA.** L'assistente di markoto modifica il documento, risponde nei commenti e può usare i file caricati in un'area di lavoro. Funziona con il tuo provider IA, oppure con una piccola quota mensile su markoto.app.
- **Self-hosting.** markoto ha il codice sorgente disponibile (source-available) e si installa sul tuo server con Docker Compose. Obsidian Sync e Publish sono servizi ospitati da Obsidian.

## Prezzi

Su markoto.app il piano gratuito non ha un prezzo ma ha dei limiti (per esempio 30 giorni di cronologia e 3 membri per area di lavoro); Pro alza questi limiti per 9 euro o franchi svizzeri al mese (90 all'anno), e Team e Business costano, per un'area di lavoro, 12 e 20 al mese per posto ([prezzi](/it/pricing)). Le istanze self-hosted non hanno limiti di piano. L'app di Obsidian è gratuita; Sync costa 4 $ per utente al mese con fatturazione annuale (5 $ con quella mensile), Sync Plus 8 $ (10 $ con quella mensile), e Publish 8 $ per sito al mese con fatturazione annuale (10 $ con quella mensile). Prezzi verificati alla data indicata sotto.

## Quale scegliere

Scegli **Obsidian** per le tue note e la tua base di conoscenza, soprattutto se vuoi file locali, uso offline, link tra le note o plugin.

Scegli **markoto** quando più persone scrivono un documento nello stesso momento, quando il risultato deve essere un PDF impaginato, o quando chi lavora con te non deve installare nulla.

## Passare dall'uno all'altro

Entrambi usano Markdown, quindi una nota si sposta con un copia e incolla, oppure con **File › Importa…** del file `.md` in markoto. Titoli, elenchi, tabelle, note a piè di pagina, formule tra simboli del dollaro, diagrammi Mermaid e `[[wiki link]]` passano senza modifiche (i wikilink collegano i documenti del workspace e nei PDF appaiono come testo normale). Le inclusioni specifiche di Obsidian (`![[nota]]`) vengono mostrate come testo semplice. I callout come `> [!NOTE]` diventano avvisi quando non hanno un titolo personalizzato. Per tornare indietro, scarica il documento come Markdown.

## Domande

::faq{json-ld}
---
items:
  - q: Più persone possono modificare una nota di Obsidian nello stesso momento?
    a: Non in tempo reale. Obsidian Sync può condividere un vault con un massimo di 20 persone e unisce le loro modifiche, ma Obsidian dichiara che la modifica simultanea in tempo reale dello stesso file non è ancora supportata. markoto è fatto per la scrittura a più mani in tempo reale.
  - q: markoto sostituisce Obsidian?
    a: Per i workspace collaborativi sì: markoto include `[[wikilink]]`, backlink e grafo locale e di workspace insieme a modifica in tempo reale e PDF pronti per la stampa. Se ti servono file locali offline, Canvas o plugin, Obsidian resta più adatto a un vault personale.
  - q: Posso aprire il mio vault di Obsidian in markoto?
    a: Non come vault. Puoi importare singoli file Markdown o incollarne il testo in un documento.
  - q: markoto è gratuito?
    a: Sì. markoto.app ha un piano gratuito, che comprende la collaborazione in tempo reale e l'esportazione in PDF. I piani a pagamento (Pro per una persona, Team e Business per un'area di lavoro, con prezzo per posto) alzano i limiti. Anche il self-hosting è gratuito.
  - q: markoto ha una licenza open source?
    a: No. markoto ha il codice sorgente disponibile (source-available) con la Functional Source License (FSL-1.1). Ogni versione passa ad Apache-2.0 due anni dopo la pubblicazione. Obsidian è proprietario.
---
::

::cta{title="Trasforma una delle tue note in un documento condiviso." secondary-label="Tutti i confronti" secondary-to="/it/compare"}
Incolla il Markdown in un nuovo documento, invia il link e guardalo in pagine. Senza registrazione.
::

<!-- Sources for our own periodic fact checks (content/compare/obsidian.yml), not shown on the page:
::compare-sources{competitor="obsidian"}
::
-->

::compare-note{competitor="obsidian"}
::
