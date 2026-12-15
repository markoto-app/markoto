---
title: 'markoto vs HedgeDoc: funzioni, hosting, licenza'
description: markoto e HedgeDoc a confronto su licenza, self-hosting, servizio ospitato, modalità presentazione, esportazione in PDF e cronologia. Dati verificati.
keywords:
  - markoto vs hedgedoc
  - alternativa a hedgedoc
  - hedgedoc alternativa
  - editor markdown self-hosted
  - hedgedoc esportazione pdf
# The Italian hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HedgeDoc
navOrder: 20
updated: '2026-12-14'
reviewed: true
---

# markoto vs HedgeDoc

HedgeDoc e markoto sono entrambi editor Markdown collaborativi in tempo reale che puoi installare sul tuo server.

**HedgeDoc** è un progetto open source con licenza AGPL-3.0, portato avanti dalla sua comunità. È una scelta diffusa per note condivise e presentazioni sul proprio server. Non esiste un servizio ospitato ufficiale, solo un'istanza dimostrativa. La versione 1.x è stabile e in manutenzione; la versione 2 è una riscrittura in fase di sviluppo.

**markoto** ha il codice sorgente disponibile (source-available) e funziona anche come servizio ospitato, markoto.app, con i dati conservati nell'UE. È pensato per i documenti che vengono stampati o inviati in PDF: la sua anteprima mostra il documento in pagine, e il PDF corrisponde all'anteprima.

## Confronto delle funzioni

::compare-facts{competitor="hedgedoc"}
::

## Dove HedgeDoc è migliore

- **Licenza open source.** HedgeDoc è distribuito con la AGPL-3.0, una licenza open source approvata dall'OSI. markoto usa la Functional Source License (FSL-1.1): puoi leggerlo, modificarlo e installarlo sui tuoi server, ma non offrirlo come servizio concorrente. Ogni versione passa ad Apache-2.0 due anni dopo la pubblicazione.
- **Modalità presentazione.** HedgeDoc presenta una nota come slide con reveal.js. markoto non ha una modalità presentazione.
- **Più tipi di diagrammi.** Oltre a Mermaid, HedgeDoc disegna diagrammi Graphviz, diagrammi di flusso, diagrammi di sequenza e notazione musicale ABC. markoto disegna solo diagrammi Mermaid.
- **Download in HTML.** HedgeDoc salva le note in HTML oltre che in Markdown.
- **Progetto della comunità.** HedgeDoc è sviluppato apertamente da una comunità. markoto è un prodotto nuovo sviluppato da una sola azienda.
- **Installazione più leggera.** La configurazione Docker di esempio di HedgeDoc è composta dall'app e da un database Postgres. markoto è composto da diversi servizi (app, server di sincronizzazione, Postgres, Valkey, spazio di archiviazione S3, un gateway IA, un renderer PDF e un convertitore di documenti) e ha bisogno di circa 6 GB di RAM. Se ti servono solo note condivise, HedgeDoc è meno impegnativo da gestire.

## Dove markoto è migliore

- **Esportazione in PDF.** markoto genera sul server un PDF in pagine, con temi di stampa, copertina, intestazioni, piè di pagina e numeri di pagina. HedgeDoc ha rimosso la sua esportazione in PDF per motivi di sicurezza e suggerisce la funzione di stampa del browser; le sue FAQ indicano HedgeDoc 2.1 come la prima versione che potrà reintrodurla.
- **Anteprima in pagine e temi.** markoto mostra pagine A4 o Letter mentre scrivi. I temi impostano font, colori, margini e colonne, e si possono salvare e condividere in un'area di lavoro.
- **Un'opzione ospitata.** Se non vuoi gestire un server, markoto.app ha un piano gratuito e conserva i tuoi dati nell'UE (OVHcloud, Francia).
- **Aree di lavoro e commenti.** I team condividono i documenti in aree di lavoro con i ruoli di amministratore, editor e visualizzatore, e discutono i singoli passaggi nelle discussioni dei commenti.
- **Assistente di scrittura IA.** L'assistente di markoto modifica il documento, risponde nei commenti e può usare i file caricati in un'area di lavoro. Chi fa self-hosting sceglie il provider IA, compresi i modelli locali.
- **Importazione.** markoto converte DOCX, PDF, PPTX, XLSX, HTML ed EPUB in Markdown.

## Quale scegliere

Scegli **HedgeDoc** se ti serve una licenza open source approvata dall'OSI, se vuoi ricavare slide dalle tue note, o se vuoi il server più leggero possibile per le note condivise.

Scegli **markoto** se i tuoi documenti devono diventare PDF dall'aspetto curato, se vuoi un'opzione ospitata accanto al self-hosting, o se vuoi aree di lavoro e un assistente IA nello stesso strumento.

## Passare da HedgeDoc a markoto

Scarica una nota come Markdown da HedgeDoc e importala con **File › Importa…**, oppure incollala in un nuovo documento. Il Markdown standard, le tabelle, le note a piè di pagina, le formule LaTeX e i diagrammi Mermaid passano senza modifiche. La sintassi specifica di HedgeDoc, come i separatori delle slide o i contenuti incorporati, viene mostrata come testo semplice.

## Domande

::faq{json-ld}
---
items:
  - q: markoto ha una licenza open source come HedgeDoc?
    a: No. markoto ha il codice sorgente disponibile (source-available) con la Functional Source License (FSL-1.1), che passa ad Apache-2.0 due anni dopo ogni versione. HedgeDoc è open source con licenza AGPL-3.0.
  - q: Posso installare markoto sul mio server?
    a: Sì, gratis. Un solo script di installazione lo configura con Docker Compose su un server Linux con circa 6 GB di RAM.
  - q: markoto esporta in PDF?
    a: Sì. Il PDF viene generato sul server a partire dallo stesso layout in pagine che vedi nell'anteprima.
  - q: markoto ha una modalità presentazione?
    a: No. markoto produce documenti in pagine, non presentazioni.
---
::

::cta{title="Guarda le tue note di HedgeDoc in pagine." label="Leggi la guida al self-hosting" to="/docs/self-hosting" secondary-label="Tutti i confronti" secondary-to="/it/compare"}
Oppure prova prima markoto.app: gratis, senza registrazione.
::

<!-- Sources for our own periodic fact checks (content/compare/hedgedoc.yml), not shown on the page:
::compare-sources{competitor="hedgedoc"}
::
-->

::compare-note{competitor="hedgedoc"}
::
