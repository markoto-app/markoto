---
title: 'markoto vs Overleaf: Markdown al posto di LaTeX'
description: Un'alternativa a Overleaf per chi scrive in Markdown? markoto e Overleaf a confronto su collaboratori, revisioni, citazioni, cronologia, PDF e hosting.
keywords:
  - alternativa a overleaf markdown
  - markoto vs overleaf
  - alternativa a overleaf senza latex
  - overleaf alternativa
  - overleaf markdown
# The Italian hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Overleaf
navOrder: 30
updated: '2026-12-15'
reviewed: true
---

# markoto vs Overleaf

Overleaf e markoto permettono entrambi a più persone di scrivere un documento nel browser e di ricavarne un PDF. La differenza è il linguaggio in cui scrivi.

**Overleaf** è un editor LaTeX. È molto usato per articoli scientifici, tesi e manoscritti da inviare alle riviste: LaTeX offre un controllo preciso sulla composizione tipografica, i modelli delle riviste e le bibliografie BibTeX. Puoi scrivere Markdown dentro un documento LaTeX con un pacchetto, ma il documento resta LaTeX.

**markoto** è un editor Markdown. Scrivi in semplice Markdown, l'anteprima lo mostra in pagine stampate, e un tema di stampa decide font, margini, colonne, intestazioni e piè di pagina. È adatto a report, dispense, proposte, tesi e articoli che non richiedono il modello LaTeX di una rivista; le citazioni e la bibliografia funzionano con BibTeX o con un'esportazione di Zotero.

## Confronto delle funzioni

::compare-facts{competitor="overleaf"}
::

## Dove Overleaf è migliore

- **LaTeX vero e proprio.** Controllo completo sulla composizione tipografica, qualsiasi pacchetto LaTeX, e modelli di riviste e università. markoto ha i temi di stampa e il CSS personalizzato, ma non LaTeX.
- **Citazioni.** Overleaf lavora con BibTeX, natbib e biblatex, con qualsiasi stile fornito da un pacchetto LaTeX, e nei piani a pagamento si collega in tempo reale a Zotero, Mendeley e ReadCube. markoto legge BibTeX e CSL JSON, cerca i DOI e formatta le citazioni in sei stili inclusi (APA, Chicago autore-data, Harvard, IEEE, Vancouver, DIN 1505-2), ma non ha altri stili né una sincronizzazione in tempo reale con un gestore di riferimenti: importi un file di esportazione.
- **Git e GitHub.** I piani a pagamento di Overleaf sincronizzano i progetti con Git e GitHub. markoto non ha alcuna integrazione con Git.
- **Edizione open source.** Overleaf Community Edition è open source con licenza AGPL-3.0. markoto ha il codice sorgente disponibile (source-available; FSL-1.1, Apache-2.0 due anni dopo ogni versione) e non è open source nel senso dell'OSI.
- **Affermato in ambito accademico.** Molte università offrono Overleaf ai propri membri, quindi spesso i coautori hanno già un account.

## Dove markoto è migliore

- **Nessun LaTeX da imparare.** Titoli, elenchi, tabelle, note a piè di pagina, formule in sintassi LaTeX (visualizzate con KaTeX) e diagrammi Mermaid, tutto in Markdown.
- **Collaboratori nel piano gratuito.** Un numero qualsiasi di persone può modificare un documento markoto tramite il suo link di modifica, senza un account, e un'area di lavoro gratuita su markoto.app ospita fino a 3 persone. Il piano gratuito di Overleaf consente 1 collaboratore per progetto.
- **Suggerimenti nel piano gratuito.** I collaboratori possono proporre modifiche che altri accettano o rifiutano, come con le revisioni (track changes). Overleaf offre le revisioni nei suoi piani a pagamento.
- **Cronologia modifica per modifica.** markoto registra ogni modifica e ripristina qualsiasi stato precedente: fino a 30 giorni indietro nel piano gratuito di markoto.app, senza limiti con il self-hosting. Il piano gratuito di Overleaf mostra le ultime 24 ore.
- **Anteprima in pagine in tempo reale.** Le pagine si aggiornano mentre scrivi; non c'è una fase di compilazione.
- **Hosting nell'UE.** markoto.app conserva i documenti presso OVHcloud in Francia. Overleaf indica i suoi fornitori di hosting (AWS, Google Cloud, Heroku, MongoDB Atlas) come situati negli Stati Uniti.
- **Assistente di scrittura IA.** Integrato, con il tuo provider IA oppure con una piccola quota mensile gratuita su markoto.app.
- **Importazione.** markoto converte DOCX, PDF, PPTX, XLSX, HTML ed EPUB in Markdown.

## Quale scegliere

Scegli **Overleaf** se invii articoli a riviste o conferenze con un modello LaTeX, se ti serve uno stile di citazione che markoto non ha, o se scrivi già in LaTeX.

Scegli **markoto** se preferisci scrivere in Markdown, se i tuoi coautori non conoscono LaTeX, se ti serve più di un collaboratore senza pagare, o se i tuoi dati devono restare nell'UE o sul tuo server.

## Passare dall'uno all'altro

I progetti di Overleaf sono in LaTeX, quindi non esiste un'importazione diretta in markoto. Overleaf può compilare il tuo progetto in PDF, e markoto può importare un PDF, ma il risultato è un punto di partenza da ripulire, non una copia fedele. Nell'altra direzione, un documento markoto si scarica come Markdown, che puoi includere in un progetto LaTeX con il pacchetto `markdown`.

## Domande

::faq{json-ld}
---
items:
  - q: markoto può sostituire Overleaf per una tesi?
    a: Spesso sì, se non ti serve il modello LaTeX di un'università. markoto ha le citazioni da un file BibTeX o da un'esportazione di Zotero in sei stili, figure, tabelle ed equazioni numerate con riferimenti incrociati, note a piè di pagina, formule e un sommario.
  - q: markoto supporta le formule LaTeX?
    a: Sì, all'interno del Markdown. Le formule in linea e in blocco in sintassi LaTeX vengono visualizzate con KaTeX nell'anteprima e nel PDF.
  - q: markoto ha le revisioni (track changes)?
    a: Sì, in ogni piano. In modalità Suggerimento le modifiche compaiono come proposte che le persone che modificano il documento accettano o rifiutano una per una, e un proprietario può richiedere i suggerimenti. Inoltre ogni modifica viene registrata, con le differenze e il ripristino. Overleaf offre le revisioni nei suoi piani a pagamento.
  - q: markoto è gratuito?
    a: Sì. markoto.app ha un piano gratuito, con l'esportazione in PDF inclusa e senza limite al numero di persone che modificano un documento tramite il suo link; un'area di lavoro gratuita ospita fino a 3 persone. I piani a pagamento (Pro per una persona, Team e Business per un'area di lavoro, con prezzo per posto) alzano i limiti.
---
::

::cta{title="Scrivi in Markdown, ottieni pagine." secondary-label="Tutti i confronti" secondary-to="/it/compare"}
Gratis su markoto.app, senza registrazione.
::

<!-- Sources for our own periodic fact checks (content/compare/overleaf.yml), not shown on the page:
::compare-sources{competitor="overleaf"}
::
-->

::compare-note{competitor="overleaf"}
::
