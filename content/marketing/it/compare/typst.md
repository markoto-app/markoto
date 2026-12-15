---
title: 'markoto vs Typst: Markdown o tipografia?'
description: markoto e Typst a confronto. Markdown o markup Typst, citazioni, controllo del layout, commenti, collaborazione, prezzi e dove sono conservati i dati.
keywords:
  - markoto vs typst
  - alternativa a typst
  - typst alternativa
  - typst vs markdown
  - typst markdown
  - alternativa alla web app di typst
# The Italian hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs Typst
navOrder: 70
updated: '2026-12-15'
reviewed: true
---

# markoto vs Typst

Entrambi trasformano del testo semplice in pagine PDF ben composte, ed entrambi hanno una web app in cui più persone modificano contemporaneamente. Ti chiedono cose diverse.

**Typst** è un linguaggio di composizione tipografica, un'alternativa moderna a LaTeX. Scrivi nel markup Typst, che ha una sintassi propria per titoli, formule e layout, più un vero linguaggio di scripting con funzioni, cicli e condizioni. I modelli controllano ogni dettaglio della pagina, e Typst gestisce bibliografie e citazioni. Il compilatore è open source (Apache-2.0); la web app su typst.app conserva i dati in Germania.

**markoto** è un editor Markdown. Scrivi il Markdown che probabilmente conosci già, scegli un tema di stampa e ottieni un risultato in pagine che corrisponde all'anteprima. Niente di nuovo da imparare, ma molto meno controllo sul layout di quanto ne dia un linguaggio di composizione tipografica.

## Confronto delle funzioni

::compare-facts{competitor="typst"}
::

## Dove Typst è migliore

- **Controllo del layout.** Typst è un linguaggio di programmazione per documenti: puoi definire funzioni, iterare sui dati, calcolare valori e costruire qualsiasi layout che l'autore di un modello riesca a immaginare. markoto ti dà i temi, un editor dei temi e il CSS personalizzato, ma non puoi programmare il documento.
- **Stili di citazione.** Typst legge i file `.bib` di BibLaTeX e i file Hayagriva e formatta le citazioni in qualsiasi stile CSL. Anche markoto legge BibTeX e CSL JSON, ma formatta le citazioni solo nei suoi sei stili inclusi (APA, Chicago autore-data, Harvard, IEEE, Vancouver, DIN 1505-2).
- **Modelli.** Typst Universe, la sua raccolta di pacchetti, ha modelli per articoli di riviste e conferenze, tesi, report, curriculum e poster. markoto ha una ventina di modelli di documento e diciotto temi di stampa.
- **Slide.** Typst ha modelli per presentazioni, e Pro aggiunge una modalità presentazione nella web app. markoto produce documenti, non presentazioni.
- **Offline e in locale.** Il compilatore di Typst funziona sul tuo computer dalla riga di comando, e il suo codice sorgente è aperto. markoto funziona solo nel browser e ha bisogno di una connessione.
- **Più formati di output.** PDF, PNG e SVG, e HTML in via sperimentale. markoto esporta PDF e Markdown.
- **Sincronizzazione con Git.** Typst Pro sincronizza i progetti con GitHub e GitLab (funzione indicata come sperimentale). markoto non ha alcuna integrazione con Git.
- **Più spazio nel piano gratuito.** 200 MB e fino a 100 file per progetto.

## Dove markoto è migliore

- **Niente da imparare.** Se conosci Markdown, puoi scrivere in markoto. Typst ha una sintassi propria, compresa una notazione matematica propria; le formule LaTeX non si possono incollare così come sono. markoto usa la sintassi matematica di LaTeX.
- **Il Markdown resta Markdown.** Il tuo testo funziona su GitHub, in altri editor e nei generatori di siti statici. Typst legge il Markdown solo tramite pacchetti come cmarker.
- **Commenti nel piano gratuito.** Discussioni ancorate al testo, per chiunque sia nel documento. Typst ha i commenti nel piano Pro.
- **Ogni modifica, con le differenze.** markoto registra ogni modifica, mostra che cosa è cambiato e ripristina qualsiasi stato precedente: fino a 30 giorni indietro nel piano gratuito su markoto.app, senza limiti con il self-hosting.
- **Diagrammi Mermaid integrati.** Un blocco di codice `mermaid` diventa un diagramma sulla pagina.
- **Si entra senza account.** Chiunque abbia il link può modificare un documento, se il proprietario lo consente.
- **Assistente IA.** L'assistente di markoto modifica il documento, risponde nei commenti e può usare i file caricati in un'area di lavoro.
- **Importazione.** markoto converte Word, PDF, PowerPoint, Excel, HTML ed EPUB in Markdown.
- **Self-hosting per chiunque.** markoto si installa sul tuo server con Docker Compose, gratis. La web app on-premise di Typst è offerta alle organizzazioni a partire da cinque membri.

## Prezzi

Su markoto.app il piano gratuito non ha un prezzo ma ha dei limiti (per esempio 30 giorni di cronologia e 3 membri per area di lavoro); Pro alza questi limiti per 9 euro o franchi svizzeri al mese (90 all'anno), e Team e Business costano, per un'area di lavoro, 12 e 20 al mese per posto ([prezzi](/it/pricing)). Le istanze self-hosted non hanno limiti di piano. La web app di Typst è gratuita con dei limiti; Pro costa 7,99 $ al mese, meno con la fatturazione annuale. Per il prezzo annuale aggiornato vedi la [pagina dei prezzi di Typst](https://typst.app/pricing/).

## Quale scegliere

Scegli **Typst** per articoli, tesi e libri in cui contano il controllo del layout e uno stile di citazione specifico, se ti va di imparare un nuovo linguaggio per farlo, o se stai lasciando LaTeX.

Scegli **markoto** se preferisci scrivere semplice Markdown, se un tema di stampa ti dà il layout che ti serve, o se ai tuoi coautori servono commenti e cronologia senza un piano a pagamento.

## Passare dall'uno all'altro

Non esiste un convertitore diretto. Typst e Markdown condividono alcune idee (titoli, enfasi, elenchi), ma la sintassi è diversa: in Typst un titolo è `= Titolo` e l'enfasi è `_testo_`. Per portare un documento Markdown in Typst, lo strumento open source Pandoc può convertirlo; per portare un testo Typst in markoto, riscrivi il markup in Markdown. Esporta un documento markoto come Markdown per portarlo ovunque.

## Domande

::faq{json-ld}
---
items:
  - q: Typst può leggere il Markdown?
    a: Non da solo. Pacchetti come cmarker convertono il Markdown all'interno di un documento Typst. markoto lavora direttamente con il Markdown.
  - q: markoto supporta le citazioni o BibTeX?
    a: Sì. Importa un file BibTeX o CSL JSON (per esempio un'esportazione di Zotero), aggiungi le opere tramite DOI, citale come [@chiave] e scegli APA, Chicago autore-data, Harvard, IEEE, Vancouver o DIN 1505-2. Altri stili CSL non sono disponibili.
  - q: markoto è più facile di Typst?
    a: Per chi conosce Markdown sì, perché non c'è niente di nuovo da imparare. Typst ti chiede di imparare il suo markup e in cambio ti dà molto più controllo sul layout.
  - q: Dove conservano i dati i due servizi?
    a: markoto.app conserva i dati presso OVHcloud in Francia. Typst dichiara che la sua web app conserva i dati in un data center in Germania.
  - q: markoto è gratuito?
    a: Sì. markoto.app ha un piano gratuito, che comprende commenti, cronologia, collaborazione ed esportazione in PDF. I piani a pagamento (Pro per una persona, Team e Business per un'area di lavoro, con prezzo per posto) alzano i limiti. Anche il self-hosting è gratuito.
---
::

::cta{title="Scrivi in Markdown, ottieni pagine." secondary-label="Tutti i confronti" secondary-to="/it/compare"}
Inizia un documento, scegli un tema di stampa e scarica il PDF. Senza registrazione.
::

<!-- Sources for our own periodic fact checks (content/compare/typst.yml), not shown on the page:
::compare-sources{competitor="typst"}
::
-->

::compare-note{competitor="typst"}
::
