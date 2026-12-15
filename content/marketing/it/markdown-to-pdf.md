---
title: "Markdown to PDF: convertire Markdown in PDF"
description: Incolla il tuo Markdown, guardalo in pagine A4 o Letter e scarica il PDF. Con intestazioni, piè di pagina, numeri di pagina, copertina, sommario e formule.
keywords:
  - markdown to pdf
  - md to pdf
  - convertire markdown in pdf
  - da markdown a pdf
  - convertire md in pdf online
  - markdown in pdf con numeri di pagina
# Menu label once reviewed (group + order come from the English page).
navLabel: "Markdown to PDF"
updated: '2026-12-15'
howTo:
  name: "Convertire Markdown in PDF con markoto"
  steps:
    - name: "Incolla il tuo Markdown"
      text: "Incolla il tuo Markdown nel riquadro di questa pagina. Per un file .md, crea un documento e scegli File › Importa…"
    - name: "Controlla le pagine"
      text: "L'anteprima impagina il testo come pagine stampate mentre scrivi, con un'intestazione e i numeri di pagina."
    - name: "Scarica il PDF"
      text: "Premi Scarica PDF. Il testo viene prima salvato come documento, e il PDF ha le stesse pagine dell'anteprima."
reviewed: true
---

# Markdown to PDF: convertire Markdown in PDF con pagine vere

Incolla il tuo Markdown nel riquadro qui sotto. L'anteprima lo impagina come pagine stampate mentre scrivi, con un'intestazione e i numeri di pagina. Quando il risultato ti convince, premi **Scarica PDF**: il file ha le stesse pagine dell'anteprima.

::try-it{theme="modern" height="600"}
---
source: |
  # Report di progetto

  [[toc]]

  ## Sintesi

  Incolla qui il tuo Markdown. L'anteprima lo mostra in pagine A4 e **Scarica PDF** ti dà le stesse pagine in un file.

  ## Risultati

  | Trimestre | Ordini | Variazione |
  |:----------|-------:|-----------:|
  | T1        |  1.240 |          – |
  | T2        |  1.610 |       +30% |

  Il tasso di crescita è $g = \frac{1610 - 1240}{1240} \approx 0{,}30$.[^1]

  > [!NOTE]
  > L'intestazione mostra il titolo, il piè di pagina mostra la pagina *n* di *totale*.

  <!-- pagebreak -->

  ## Prossimi passi

  - [x] Scrivere la bozza
  - [ ] Scegliere un tema
  - [ ] Inviare il PDF

  [^1]: Le note stanno in fondo alla pagina a cui appartengono.
---
::

Il PDF viene generato sul nostro server a partire da un documento salvato, quindi **Scarica PDF** salva prima il tuo testo come documento. Finché scrivi soltanto nel riquadro, non viene salvato nulla.

## Che cosa contiene il PDF

Un convertitore trasforma il Markdown in un'unica lunga pagina HTML e la stampa. markoto impagina prima il testo, così vedi e decidi dove finisce ogni cosa:

- **Formato pagina e margini.** A4, A5, Letter o Legal, in verticale o in orizzontale, con i margini che imposti tu.
- **Intestazioni e piè di pagina.** Tre zone (a sinistra, al centro e a destra) con il titolo del documento, il numero di pagina, il totale delle pagine e la data, più un logo facoltativo.
- **Una copertina.** Quattro layout con titolo, sottotitolo, autori, data e logo. La copertina non ha né intestazione né numero di pagina.
- **Un sommario con i numeri di pagina.** Scrivi `[[toc]]` nel punto in cui deve comparire.
- **Note a piè di pagina**, non raccolte in fondo al documento.
- **Interruzioni di pagina** dove metti `<!-- pagebreak -->` su una riga a sé.
- **Formule, diagrammi e codice.** Formule LaTeX (KaTeX), diagrammi Mermaid, blocchi di codice evidenziati, tabelle e avvisi in stile GitHub vengono resi sulla pagina.

::flow-strip{id="polished-pdf" frames="07" caption="Un PDF scaricato: la copertina e la prima pagina di contenuto, come apparivano nell'anteprima."}
::

## Cambia l'aspetto senza toccare il testo

Ogni documento ha un tema: font, colori, margini, colonne, tabelle, intestazione, piè di pagina e copertina. Tra i preset inclusi ci sono markoto, Moderno, Preprint arXiv, Articolo per conferenza IEEE (due colonne), Tesi, Documentazione tecnica, Report aziendale, Newsletter e Curriculum. Scegline uno, poi cambia qualsiasi dettaglio. L'anteprima e il PDF usano lo stesso tema. Se nessuna impostazione fa quello che ti serve, puoi aggiungere al documento il tuo [CSS](/docs/themes/custom-css).

::flow-strip{id="pick-a-theme" frames="05,14"}
---
captions:
  - Il preset Preprint arXiv compone il testo in Times, giustificato, con sezioni numerate e il titolo in un blocco in cima a pagina 1.
  - Il preset markoto con la sua copertina, che riporta il logo, il titolo e la data ma nessun numero di pagina.
---
::

Altro nella documentazione (in inglese): [scegliere un tema](/docs/themes/pick-a-theme), [modificare la copertina](/docs/themes/cover-page), [font, colori e layout di pagina](/docs/themes/customize).

## Hai già un file .md?

Crea un documento, poi scegli **File › Importa…** e seleziona il file. I file Markdown fino a 10 MB vengono caricati così come sono. I file Word (.docx), PDF, PowerPoint, Excel, HTML ed EPUB (fino a 10 MB nel piano gratuito di markoto.app, fino a 50 MB nei suoi piani a pagamento e con il self-hosting) vengono prima convertiti in Markdown. Poi esporta il PDF con **File › Esporta › PDF**.

::flow-strip{id="import-existing-document" frames="11" caption="Un file importato nell'editor, con accanto l'anteprima impaginata."}
::

## Limiti

- **Il PDF viene generato sul server.** Un nuovo PDF richiede qualche secondo; chiederlo di nuovo senza modifiche è immediato. Puoi esportare fino a 10 PDF al minuto da una stessa rete. `Cmd/Ctrl + P` stampa le stesse pagine dal tuo browser.
- **L'HTML grezzo non viene interpretato.** I tag HTML nel Markdown compaiono come testo. Usa la sintassi Markdown oppure il tema.
- **Quattro formati pagina.** A4, A5, Letter e Legal. Non ci sono formati personalizzati.
- **Per le immagini serve un account.** Senza account non puoi caricare immagini in un documento.
- **Un documento alla volta.** In questa pagina non c'è la conversione in blocco. Per esportare molti documenti da uno script, usa il [server MCP](/docs/ai/mcp) con un account.

Per gli articoli accademici, guarda il confronto tra markoto e [Overleaf](/it/compare/overleaf). Prezzi e limiti sono nella [pagina dei prezzi](/it/pricing).

## Domande

::faq{json-ld}
---
items:
  - q: Convertire Markdown in PDF è gratis?
    a: Sì. Su markoto.app puoi scrivere, vedere l'anteprima e scaricare PDF senza account e senza pagare.
  - q: Devo registrarmi?
    a: No. Senza account il PDF viene generato da un documento anonimo che chiunque abbia il link può modificare e che viene eliminato dopo 30 giorni senza modifiche. Con un account gratuito il documento è tuo e privato.
  - q: Il PDF può avere i numeri di pagina e un sommario?
    a: Sì. Il piè di pagina o l'intestazione possono mostrare il numero di pagina e il totale delle pagine, e il sommario scritto con [[toc]] indica il numero di pagina di ogni titolo.
  - q: Il PDF è uguale all'anteprima?
    a: Sì. L'anteprima e il PDF nascono dallo stesso layout di pagina e dallo stesso tema, quindi le interruzioni di pagina cadono negli stessi punti.
  - q: Quale Markdown è supportato?
    a: CommonMark e GitHub Markdown (tabelle, elenchi di attività, barrato, note a piè di pagina, avvisi), più formule LaTeX, diagrammi Mermaid e alcune estensioni come il testo evidenziato e gli elenchi di definizioni. Il Markdown cheat sheet le elenca tutte.
  - q: Posso usare il formato Letter invece dell'A4?
    a: Sì. Ogni tema definisce il formato pagina; sono disponibili A4, A5, Letter e Legal, in verticale o in orizzontale.
---
::

::cta{title="Trasforma il tuo Markdown in un PDF." secondary-label="Leggi la guida al PDF" secondary-to="/docs/import-export/polished-pdf"}
Crea un documento, incolla il tuo testo e scarica il PDF quando le pagine ti convincono. Senza registrazione.
::
