---
title: "Markdown cheat sheet: la sintassi in una pagina"
description: "La sintassi Markdown in una pagina, ogni esempio accanto al suo risultato: testo, elenchi, link, tabelle, codice, note a piè di pagina, formule e avvisi."
keywords:
  - markdown cheat sheet
  - sintassi markdown
  - tabella markdown
  - note a piè di pagina markdown
  - guida markdown
  - markdown viewer
# Menu label once reviewed (group + order come from the English page).
navLabel: "Markdown cheat sheet"
updated: '2026-12-14'
reviewed: true
---

# Markdown cheat sheet: la sintassi in una pagina

Il Markdown che userai davvero, dalle basi fino a tabelle, note a piè di pagina, formule e diagrammi. Ogni esempio mostra il sorgente accanto al suo risultato, reso dallo stesso codice dell'anteprima di markoto.

L'etichetta di ogni esempio dice da dove viene la sintassi:

- **CommonMark** è lo standard di Markdown. Quasi tutti gli editor Markdown lo supportano.
- **GitHub Markdown** è ciò che GitHub visualizza: GitHub Flavored Markdown (tabelle, elenchi di attività, barrato) più note a piè di pagina, avvisi, formule e diagrammi Mermaid. Molti editor ne supportano la maggior parte.
- **Estensione di markoto** è sintassi aggiuntiva che markoto interpreta. Altri editor possono mostrarla come testo semplice.

## Titoli

Un `#` per livello, da `#` (titolo) a `######`. Lascia uno spazio dopo i cancelletti.

::sample{kind="commonmark"}
---
source: |
  # Titolo
  ## Sezione
  ### Sottosezione
---
::

## Grassetto, corsivo e barrato

::sample{kind="commonmark"}
---
source: |
  **Grassetto**, *corsivo* e ***tutti e due***.
  Funzionano anche i trattini bassi: __grassetto__, _corsivo_.
---
::

::sample{kind="gfm"}
---
source: |
  ~~Barrato~~
---
::

Testo evidenziato, testo inserito, pedice e apice sono estensioni:

::sample{kind="markoto"}
---
source: |
  Testo ==evidenziato== e ++inserito++.
  H~2~O ed E = mc^2^
---
::

## Paragrafi e a capo

Una riga vuota inizia un nuovo paragrafo. In markoto un singolo a capo dentro un paragrafo resta un a capo, come in un messaggio di chat. Il CommonMark puro unisce le due righe in una sola: negli altri editor, per forzare l'a capo, termina la riga con due spazi o con una barra rovesciata.

::sample{kind="markoto"}
---
source: |
  Prima riga
  seconda riga, stesso paragrafo.

  Un nuovo paragrafo.
---
::

La tipografia è automatica: `--` diventa un trattino medio, `---` un trattino lungo, `...` i puntini di sospensione, e le virgolette dritte diventano virgolette curve.

## Elenchi

Gli elenchi puntati iniziano con `-`, `*` o `+`, le voci numerate con `1.`. Rientra di due spazi per annidare.

::sample{kind="commonmark"}
---
source: |
  - Mele
  - Pere
    - Williams
    - Abate

  1. Preriscalda il forno
  2. Prepara l'impasto
  3. Cuoci per 25 minuti
---
::

Gli elenchi di attività hanno le parentesi quadre dopo il trattino. Una `x` spunta la casella.

::sample{kind="gfm"}
---
source: |
  - [x] Scrivere la bozza
  - [ ] Chiedere un parere
  - [ ] Inviare il PDF
---
::

## Link e immagini

::sample{kind="commonmark"}
---
source: |
  [Guida di CommonMark](https://commonmark.org/help/)
  [Con una descrizione](https://commonmark.org "La specifica")
---
::

Gli indirizzi web ed email scritti per esteso diventano link senza alcuna sintassi:

::sample{kind="gfm"}
---
source: |
  Vedi https://commonmark.org per la specifica.
---
::

Un'immagine è un link con `!` davanti; il testo tra parentesi quadre è il testo alternativo. markoto lo mostra come didascalia. Le parentesi graffe dopo l'immagine ne impostano la dimensione; i numeri senza unità sono pixel.

::sample{kind="markoto"}
---
source: |
  ![Il sigillo di markoto](/markoto-logos/seal-master-light.svg){width=64}
---
::

In markoto, trascina un'immagine nell'editor o incollala per caricarla (PNG, JPEG, GIF o WebP, fino a 10 MB); il Markdown viene inserito per te.

## Citazioni e linee orizzontali

::sample{kind="commonmark"}
---
source: |
  > Markdown vuole essere il più possibile
  > facile da leggere e facile da scrivere.

  ***

  Testo dopo la linea.
---
::

Una linea orizzontale è fatta di tre o più `-`, `*` o `_` su una riga a sé. Subito sotto una riga di testo usa `***` o `___`: lì `---` trasforma la riga sopra in un titolo.

## Codice

Il codice in linea sta tra accenti gravi (backtick). Un blocco delimitato usa tre backtick; il nome del linguaggio dopo la riga di apertura attiva l'evidenziazione della sintassi (circa 190 linguaggi).

::sample{kind="commonmark"}
---
source: |
  Esegui prima `npm install`.

  ```python
  def saluta(nome):
      return f"Ciao, {nome}!"
  ```
---
::

## Tabelle

Le barre verticali separano le colonne; la seconda riga separa l'intestazione. I due punti in quella riga impostano l'allineamento: a sinistra, al centro o a destra. È tutto ciò che serve per una tabella Markdown.

::sample{kind="gfm"}
---
source: |
  | Articolo | Q.tà | Prezzo |
  |:---------|:----:|-------:|
  | Carta    |  2   |   4,50 |
  | Matite   | 12   |   9,00 |
---
::

Nel sorgente le colonne non devono essere allineate. Il menu **Inserisci** di markoto ha un selettore per la dimensione della tabella, quindi raramente scrivi a mano la riga di separazione.

## Note a piè di pagina

Un richiamo nel testo e la nota in un punto qualsiasi più sotto. La nota viene numerata automaticamente; nell'anteprima e nel PDF di markoto sta in fondo alla pagina.

::sample{kind="gfm"}
---
source: |
  Markdown è stato pubblicato nel 2004.[^1]

  [^1]: Da John Gruber, con Aaron Swartz.
---
::

## Avvisi

Una citazione la cui prima riga è esattamente `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` o `[!CAUTION]`. In markoto il testo dopo il marcatore, su quella prima riga, non è supportato.

::sample{kind="gfm"}
---
source: |
  > [!TIP]
  > Premi Cmd/Ctrl + P per stampare il documento.

  > [!WARNING]
  > Questa operazione elimina il file per tutti.
---
::

## Formule

LaTeX tra dollari singoli per le formule in linea, tra righe `$$` per un blocco. Scrivi `\$` per un simbolo del dollaro letterale. In markoto una formula errata compare in rosso invece di rovinare la pagina.

::sample{kind="gfm"}
---
source: |
  Einstein: $E = mc^2$

  $$
  \sum_{i=1}^{n} i = \frac{n(n+1)}{2}
  $$
---
::

## Diagrammi

Un blocco delimitato con il linguaggio `mermaid` diventa un diagramma: di flusso, di sequenza, delle classi, di stato, ER, di Gantt, a torta, mappa mentale, grafo Git o linea del tempo.

````markdown
```mermaid
pie title Dove va il tempo
  "Scrittura" : 45
  "Revisione" : 35
  "Formattazione" : 20
```
````

In markoto il diagramma compare nell'anteprima e nel PDF con i font e i colori del documento:

::flow-strip{id="rich-content" frames="20" caption="Un grafico a torta Mermaid in markoto: il sorgente a sinistra, la pagina resa a destra."}
::

## Elenchi di definizioni e abbreviazioni

Un termine su una riga e, sulla successiva, `: ` seguito dalla definizione. Una riga di abbreviazione dà una descrizione al passaggio del mouse a ogni occorrenza della parola.

::sample{kind="markoto"}
---
source: |
  Markdown
  : Un formato di testo semplice per scrivere documenti.

  CommonMark
  : La specifica seguita dalla maggior parte degli editor.

  *[PDF]: Portable Document Format

  Esporta il PDF dal menu File.
---
::

## Attributi

Le parentesi graffe dopo un elemento aggiungono un id, delle classi o uno stile. Per un paragrafo vanno sulla riga successiva. Restano solo gli attributi sicuri: `class`, `id`, `style`, `width`, `height`, `title`, `aria-*` e `role`.

::sample{kind="markoto"}
---
source: |
  ## Introduzione {#intro}

  Questo paragrafo è centrato.
  {style="text-align: center"}
---
::

## Sommario, interruzioni di pagina e note private

- `[[toc]]` su una riga a sé inserisce un sommario dei titoli da 1 a 4. Nel PDF ha i numeri di pagina.
- `<!-- pagebreak -->` su una riga a sé inizia una nuova pagina nell'anteprima e nel PDF.
- Tutto il resto tra `<!--` e `-->` è una nota privata: resta nel Markdown ma non compare nell'anteprima, nel PDF o in una vista condivisa.

::sample{kind="markoto"}
---
source: |
  [[toc]]

  ## Risultati
  I test sono passati. <!-- controllare i numeri con Marco -->

  ## Prossimi passi
  Via libera al rilascio.
---
::

## Che cosa non funziona in markoto

- **L'HTML grezzo** non viene interpretato: i tag compaiono come testo. Usa la sintassi qui sopra.
- **I contenitori `:::`** non sono supportati; usa un avviso.
- **Le dimensioni delle immagini nel testo alternativo**, come `![alt =50%](url)`, non funzionano; scrivi `![alt](url){width=50%}`.

Ogni dettaglio, comprese le didascalie delle immagini e le regole complete degli attributi, è nel [riferimento Markdown](/docs/writing/markdown-reference) (in inglese).

## Prova tu

Modifica il Markdown e le pagine si aggiornano mentre scrivi, rese come le rende markoto. Mentre scrivi non viene salvato nulla.

::try-it{theme="modern"}
---
source: |
  # Appunti sul campo

  Un breve report con la sintassi di questa pagina.

  ## Risultati

  - [x] Titoli, **grassetto** e *corsivo*
  - [x] Tabelle e note a piè di pagina[^1]
  - [ ] Il tuo testo

  | Settimana | Visite | Variazione |
  |:----------|-------:|-----------:|
  | 1         |  1.240 |          – |
  | 2         |  1.610 |       +30% |

  > [!TIP]
  > Aggiungi `<!-- pagebreak -->` su una riga a sé per iniziare una nuova pagina.

  L'area di un cerchio è $A = \pi r^2$.

  [^1]: Le note compaiono in fondo alla pagina.
---
::

::cta{title="Provalo con il tuo Markdown." secondary-label="Leggi la documentazione" secondary-to="/docs/writing/markdown-reference"}
markoto mostra ogni pagina mentre scrivi ed esporta un PDF identico. Gratis su markoto.app, senza registrazione.
::
