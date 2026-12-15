---
title: Diagrammi Mermaid e formule LaTeX in Markdown
description: Scrivi diagrammi Mermaid e formule LaTeX (KaTeX) in Markdown e ritrovali sulle pagine stampate e nel PDF, con i font e i colori del tuo documento.
keywords:
  - markdown mermaid
  - diagramma mermaid in markdown
  - formule latex in markdown
  - latex online
  - markdown katex
  - markdown con diagrammi in pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Diagrammi e formule"
updated: '2026-12-14'
reviewed: true
---

# Diagrammi Mermaid e formule LaTeX in Markdown

In markoto un diagramma è un blocco di codice delimitato con il linguaggio `mermaid`, e una formula è LaTeX tra simboli del dollaro. Entrambi vengono disegnati nell'anteprima mentre scrivi, sulle stesse pagine del resto del documento, e il PDF li riporta esattamente dove li ha messi l'anteprima. Il testo resta semplice Markdown, leggibile da altri strumenti.

Modifica l'esempio qui sotto e guarda le pagine aggiornarsi.

::try-it{theme="modern" height="620"}
---
source: |
  # Revisione del rilascio

  ## Come viene pubblicata una modifica

  ```mermaid
  flowchart LR
    PR[Pull request] --> CI{Controlli superati?}
    CI -->|sì| Review[Revisione]
    CI -->|no| PR
    Review --> Release[Rilascio]
  ```

  ## Error budget

  Con un obiettivo di disponibilità del $99{,}9\%$, un mese di 30 giorni consente

  $$
  (1 - 0{,}999) \times 30 \times 24 \times 60 \approx 43{,}2 \text{ minuti}
  $$

  di inattività.

  ```mermaid
  pie title Da dove viene l'inattività
    "Deploy" : 18
    "Database" : 12
    "Rete" : 6
  ```
---
::

## Diagrammi con Mermaid

[Mermaid](https://mermaid.js.org/) trasforma poche righe di testo in un diagramma. markoto supporta diagrammi di flusso, di sequenza, delle classi, di stato ed ER, diagrammi di Gantt, grafici a torta, mappe mentali, grafi Git e linee del tempo. Il menu **Inserisci › Diagramma** aggiunge un esempio funzionante dei tipi più comuni, così non devi ricordare la sintassi.

Un diagramma di flusso:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  flowchart TD
    A[Bozza] --> B{Approvata?}
    B -->|sì| C[Pubblica]
    B -->|no| D[Rivedi]
    D --> A
  ```
---
::

Un diagramma di sequenza:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  sequenceDiagram
    Browser->>Server: GET /report
    Server->>Database: query
    Database-->>Server: righe
    Server-->>Browser: 200 OK
  ```
---
::

Un diagramma di stato:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  stateDiagram-v2
    [*] --> Bozza
    Bozza --> InRevisione : invia
    InRevisione --> Bozza : modifiche richieste
    InRevisione --> Pubblicato : approva
    Pubblicato --> [*]
  ```
---
::

### Diagrammi che stanno nella pagina

In markoto un diagramma fa parte di un documento stampato, quindi segue il tema del documento:

- **Il font del documento.** Le etichette sono composte nel font del corpo del testo e nel PDF restano vero testo: sono nitide a qualsiasi zoom e si possono selezionare e cercare.
- **I colori del documento.** Lo stile predefinito dei diagrammi prende i colori dal tema (colore di accento, titoli, testo, carta). Nel pannello del tema puoi passare a uno degli stili propri di Mermaid.
- **Sempre su una sola pagina.** Un diagramma non viene mai spezzato da un'interruzione di pagina. I diagrammi grandi vengono ridimensionati alla larghezza del testo e a meno di metà dell'altezza della pagina; i grafici a torta vengono disegnati più piccoli.

::flow-strip{id="rich-content" frames="20" caption="Un blocco di codice, un avviso, una formula e un grafico a torta Mermaid: il Markdown a sinistra, la pagina a destra."}
::

## Formule con KaTeX

Scrivi la formula in LaTeX tra dollari singoli se sta dentro una frase, oppure tra righe `$$` se sta su una riga a sé. markoto la disegna con [KaTeX](https://katex.org/), che copre la matematica LaTeX usata dalla maggior parte delle persone: frazioni, sommatorie e integrali, matrici, lettere greche, equazioni allineate. Se cerchi un editor LaTeX online solo per le formule, qui usi la stessa sintassi direttamente nel browser.

::sample{kind="gfm"}
---
source: |
  L'area di un cerchio è $A = \pi r^2$.

  $$
  \int_0^1 x^2 \, dx = \frac{1}{3}
  $$
---
::

Passaggi allineati e matrici:

::sample{kind="gfm"}
---
source: |
  $$
  \begin{aligned}
  (a + b)^2 &= (a + b)(a + b) \\
            &= a^2 + 2ab + b^2
  \end{aligned}
  $$

  $$
  M = \begin{pmatrix}
    1 & 0 \\
    0 & 1
  \end{pmatrix}
  $$
---
::

Scrivi `\$` quando intendi un simbolo del dollaro letterale. Una formula con un errore viene mostrata in rosso invece di rovinare il resto della pagina.

## Intorno ai diagrammi

Agli stessi documenti di solito serve più di un diagramma. markoto rende anche:

- **Avvisi**: i riquadri `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` e `[!CAUTION]`, come su GitHub.
- **Note a piè di pagina**, collocate in fondo alla pagina a cui appartengono.
- **Blocchi di codice evidenziati** per la maggior parte dei linguaggi.
- **Un sommario** con i numeri di pagina, scritto come `[[toc]]`.
- **Interruzioni di pagina** dove metti `<!-- pagebreak -->`.

Il [Markdown cheat sheet](/it/markdown-cheat-sheet) elenca tutta la sintassi con esempi.

## Dove non arriva

- **Solo Mermaid.** Graphviz, PlantUML, Vega-Lite e la notazione musicale non vengono resi; compaiono come blocchi di codice.
- **KaTeX, non LaTeX completo.** KaTeX disegna la matematica di LaTeX, ma non ci sono pacchetti LaTeX, classi di documento né file di macro. Per gli articoli che ne hanno bisogno sono più adatti LaTeX o Typst; vedi [markoto e Overleaf a confronto](/it/compare/overleaf) e [markoto e Typst a confronto](/it/compare/typst).
- **Nessuno strumento di disegno.** I diagrammi si scrivono come testo. Non c'è una tela su cui trascinare i riquadri.
- **Sei stili di citazione.** Le citazioni da BibTeX funzionano ([citazioni, bibliografia e riferimenti incrociati](/docs/writing/citations), in inglese), ma solo negli stili inclusi.

## Domande

::faq{json-ld}
---
items:
  - q: Come aggiungo un diagramma Mermaid in Markdown?
    a: Apri un blocco di codice delimitato con tre backtick e la parola mermaid, scrivi il diagramma e chiudi il blocco. In markoto il diagramma compare subito nell'anteprima. Se non conosci la sintassi, il menu Inserisci aggiunge un diagramma di partenza.
  - q: Quali tipi di diagrammi Mermaid funzionano?
    a: Diagrammi di flusso, di sequenza, delle classi, di stato ed ER, diagrammi di Gantt, grafici a torta, mappe mentali, grafi Git e linee del tempo.
  - q: I diagrammi e le formule compaiono nel PDF?
    a: Sì. Il PDF nasce dalle stesse pagine dell'anteprima, quindi diagrammi e formule sono dove li hai visti, con le etichette dei diagrammi come vero testo.
  - q: La sintassi delle formule è LaTeX?
    a: Sì, la sintassi matematica di LaTeX, disegnata con KaTeX. Le formule in linea vanno tra dollari singoli, una formula su una riga a sé tra dollari doppi.
  - q: Il mio Markdown funzionerà ancora in altri editor?
    a: In gran parte sì. I blocchi di codice Mermaid e le formule tra dollari sono riconosciuti da GitHub e da molti editor. Dove non lo sono compaiono come testo semplice, e non si perde nulla.
  - q: Mi serve un account?
    a: No. Puoi scrivere, vedere l'anteprima e scaricare un PDF senza accedere.
---
::

::cta{title="Scrivi un documento con diagrammi e formule." secondary-label="Leggi la documentazione" secondary-to="/docs/writing/rich-content"}
Crea un documento, aggiungi un diagramma dal menu Inserisci e scarica il PDF quando le pagine ti convincono. Senza registrazione.
::
