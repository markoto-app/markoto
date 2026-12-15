---
title: Modello di report (relazione) in Markdown e PDF
description: "Modello di report in Markdown per relazioni trimestrali, annuali e di progetto: copertina, sommario, cifre chiave, grafici e note, in un PDF impaginato."
keywords:
  - modello relazione
  - modello report
  - modello di report markdown
  - modello relazione trimestrale
  - relazione di progetto markdown
  - markdown to pdf report
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di report"
updated: '2026-12-14'
reviewed: true
---

# Modello di report in Markdown, stampato in pagine

Un report, o una relazione, si legge su carta o in PDF, quindi il layout conta quanto il testo: una copertina, un sommario con i numeri di pagina, tabelle allineate, grafici e note in fondo alla pagina. In markoto scrivi tutto in Markdown e l'anteprima mostra le pagine man mano.

Queste pagine vengono da un report trimestrale di 12 pagine scritto in markoto per un'azienda di software inventata. Il testo è Markdown; il grafico è un diagramma Mermaid scritto nel sorgente; il tema aggiunge l'intestazione e i numeri di pagina.

::page-shots{caption="Tre pagine del report trimestrale di esempio: la sintesi con le note a piè di pagina, le tabelle delle cifre chiave e dei ricavi, e un grafico a barre disegnato dai numeri presenti nel sorgente."}
---
pages:
  - src: /tour/light/share/sharePdf-0-720.webp
    small: /tour/light/share/sharePdf-0-400.webp
    alt: Pagina del report con la sintesi, un elenco di punti salienti e due note in fondo alla pagina.
  - src: /tour/light/share/sharePdf-1-720.webp
    small: /tour/light/share/sharePdf-1-400.webp
    alt: Pagina del report con una tabella delle cifre chiave, un riquadro di nota e una tabella dei ricavi per segmento.
  - src: /tour/light/share/sharePdf-2-720.webp
    small: /tour/light/share/sharePdf-2-400.webp
    alt: Pagina del report con un grafico a barre e a linee dei ricavi trimestrali e una tabella dei ricavi per regione.
---
::

::cta{title="Inizia il tuo report da questo modello." label="Usa questo modello" template="report" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Report selezionato. Usa il tema Report aziendale, che ha una copertina. Il modello è la struttura del report qui sopra, con una breve indicazione in ogni sezione.
::

## Che cosa contiene

- **Copertina e sommario.** Il tema disegna la copertina a partire dal titolo del documento, da un sottotitolo, dalla data e dagli autori. `[[toc]]` elenca le sezioni con i numeri di pagina.
- **Sintesi.** Mezza pagina per i lettori che si fermano lì: che cosa è successo, i tre numeri che contano, che cosa vuoi che decidano.
- **Punti salienti.** Da quattro a sei punti elenco, ciascuno un'affermazione in grassetto con il numero che la sostiene.
- **Cifre chiave.** Una tabella con questo periodo, il periodo precedente, lo stesso periodo di un anno fa e la variazione.
- **Risultati.** Una sottosezione per area, ciascuna aperta dal suo numero.
- **Rischi e prospettive,** poi un'**appendice** per le definizioni e le tabelle complete, dopo un'interruzione di pagina.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Che cosa usa il report qui sopra

- **Tabelle con le cifre allineate a destra**, compresa una tabella larga con caratteri più piccoli.
- **Grafici**: Mermaid `xychart-beta` per barre e linee, più `pie` e `flowchart`, disegnati nei colori del tema.
- **Note a piè di pagina** stampate in fondo alla loro pagina.
- **Avvisi** (`> [!NOTE]`, `> [!WARNING]`) per le osservazioni che devono risaltare.
- **Un tema personalizzato**: IBM Plex Sans per il testo, Source Serif 4 per i titoli, un'intestazione, “pagina / pagine” nel piè di pagina e qualche riga di CSS personalizzato per le figure.

Il modello si apre invece con il tema incluso **Report aziendale**. Cambia font, colori, intestazione e piè di pagina nel tema del documento, e salva il risultato come tuo preset per riusarlo nel prossimo report.

## A chi serve

Ai team di finanza e operations che scrivono report trimestrali o per il consiglio di amministrazione, ai responsabili di progetto che scrivono relazioni sullo stato di avanzamento, a consulenti e analisti che consegnano un report in PDF. Più persone possono scrivere sezioni diverse nello stesso momento, commentare le cifre e ripristinare una versione precedente.

## Domande

::faq{json-ld}
---
items:
  - q: Il PDF è uguale all'anteprima?
    a: Sì. L'anteprima e il PDF usano lo stesso layout di pagina e lo stesso tema, quindi le interruzioni di pagina cadono negli stessi punti, copertina e sommario compresi.
  - q: Posso aggiungere grafici?
    a: Sì. Scrivi un diagramma Mermaid nel sorgente, per esempio un blocco xychart-beta con i tuoi numeri, e viene disegnato sulla pagina nei colori del tema.
  - q: Posso mettere il nostro logo in copertina e nell'intestazione?
    a: Sì, con un account, perché i loghi sono file caricati. Il tema ha un logo per la copertina e uno spazio per un'immagine nell'intestazione e nel piè di pagina.
  - q: Posso riusare il layout ogni trimestre?
    a: Sì. Salva il tema come tuo preset, oppure duplica il report del trimestre scorso e aggiorna i numeri. Per entrambe le cose serve un account.
---
::

::cta{title="Scrivi il report una volta, stampalo ogni trimestre." label="Usa questo modello" template="report"}
Gratis su markoto.app, senza registrazione.
::
