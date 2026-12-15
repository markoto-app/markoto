---
title: Modello di articolo accademico in Markdown
description: Modello di articolo accademico in Markdown con abstract, formule LaTeX, note a piè di pagina e citazioni da BibTeX o Zotero, composto come un preprint arXiv.
keywords:
  - modello articolo accademico
  - modello articolo scientifico markdown
  - paper in markdown
  - latex online
  - formule latex in markdown
  - articolo markdown in pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di articolo accademico"
updated: '2026-12-14'
reviewed: true
---

# Modello di articolo accademico in Markdown

Questo modello segue la struttura consueta di un articolo di ricerca: abstract, introduzione, lavori correlati, metodi, risultati, discussione, conclusioni e riferimenti. Tu scrivi Markdown, con formule nella sintassi LaTeX e note a piè di pagina, e il tema **Preprint arXiv** lo compone come un preprint LaTeX: Times, testo giustificato, sezioni numerate, e titolo e abstract in un blocco in cima a pagina 1.

Qui sotto trovi un breve articolo scritto con il modello. La sua prima riga, `# Velocità di lettura su carta e su schermo`, è il titolo: il tema la mette nel blocco del titolo, tra due linee.

::try-it{theme="arxiv" height="760"}
---
source: |
  # Velocità di lettura su carta e su schermo

  ## Abstract

  Abbiamo confrontato la velocità di lettura e il ricordo in 120 studenti che hanno letto gli stessi testi su carta e su tablet. La velocità di lettura non è risultata diversa, ma il ricordo dei dettagli è stato inferiore del 9% su schermo. Il divario è stato massimo per i testi più lunghi di 2.000 parole.

  ## Introduzione

  Molti studi riportano che le persone comprendono meglio un testo stampato che un testo su schermo.[^1] Pochi separano la velocità dal ricordo. In questo articolo misuriamo entrambi in un unico disegno sperimentale.

  ## Metodi

  Ogni partecipante ha letto quattro testi, due per supporto, in ordine casuale. Il ricordo è stato misurato come quota di risposte corrette, e riportiamo la dimensione dell'effetto come

  $$
  d = \frac{\bar{x}_{\text{carta}} - \bar{x}_{\text{schermo}}}{s_{\text{pooled}}}
  $$

  dove $s_{\text{pooled}}$ è la deviazione standard aggregata.

  ## Risultati

  | Misura | Carta | Schermo | $d$ |
  |---|--:|--:|--:|
  | Parole al minuto | 238 | 241 | 0,03 |
  | Ricordo (%) | 71 | 62 | 0,41 |

  ## Discussione

  Il supporto ha cambiato ciò che i lettori ricordavano, non la velocità con cui leggevano. Un limite è che tutti i testi erano espositivi; i testi narrativi potrebbero comportarsi diversamente.[^2]

  ## Riferimenti {.unnumbered}

  1. Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, 42(2), 288–325.
  2. Delgado, P. et al. (2018). Don't throw away your printed books. *Educational Research Review*, 25, 23–38.

  [^1]: Vedi le meta-analisi di Clinton (2019) e Delgado et al. (2018).
  [^2]: I testi narrativi sono stati esclusi per mantenere il tempo di lettura sotto un'ora.
---
::

::cta{title="Scrivi il tuo articolo a partire da questo modello." label="Usa questo modello" template="arxiv" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Preprint arXiv selezionato: il testo e il tema Preprint arXiv insieme. Parte dagli stessi titoli, con una breve indicazione in ogni sezione.
::

## Che cosa contiene

- **Titolo, autori e affiliazioni.** Il blocco del titolo parte con autori e affiliazioni segnaposto. Sostituiscili in **Copertina**, nel tema del documento: vengono composti uno accanto all'altro sotto il titolo.
- **Abstract.** Un'indicazione per 150-250 parole: contesto, lacuna, che cosa hai fatto, che cosa hai trovato, perché conta.
- **Introduzione, lavori correlati, metodi, risultati, discussione, conclusioni.** Ogni sezione ha una nota su che cosa va scritto lì, per esempio “riporta ciò che hai trovato, non ciò che significa” sotto Risultati.
- **Una tabella, un'equazione e una nota a piè di pagina.** Una di ciascuna, per mostrare la sintassi: una riga di didascalia `Table:`, un'equazione in blocco numerata, una nota.
- **Riferimenti.** Generati dalle fonti che citi, nello stile richiesto dalla rivista o dalla conferenza.

Le note sono commenti Markdown: si vedono nell'editor e le vede l'assistente IA, mai sulla pagina né nel PDF.

## Che cosa ti dà Markdown qui

- **Formule.** In linea con `$...$` e in blocco con `$$...$$`, nella sintassi LaTeX, rese con KaTeX nell'anteprima e nel PDF. Se cerchi un editor LaTeX online solo per le formule, qui le scrivi direttamente nel browser.
- **Note a piè di pagina.** `[^1]` nel testo e la nota più sotto; viene stampata in fondo alla pagina in cui è richiamata.
- **Sommario.** `[[toc]]` elenca i titoli con i loro numeri di pagina.
- **Tabelle, figure e diagrammi.** Tabelle Markdown, immagini con didascalia (con un account) e diagrammi Mermaid.
- **Una o due colonne.** Il tema Preprint arXiv usa una colonna; il tema Articolo per conferenza IEEE ne usa due. Qualsiasi tema può passare all'una o all'altra.

## Che cosa non fa

Le citazioni arrivano dalla bibliografia del documento: importa un file BibTeX o CSL JSON (va bene un'esportazione di Zotero), oppure aggiungi un'opera tramite il suo DOI, e citala come `[@chiave]`. markoto le formatta in **sei stili inclusi** (APA, Chicago autore-data, Harvard, IEEE, Vancouver, DIN 1505-2); altri stili CSL e gli stili di citazione in nota non sono disponibili, e non c'è sincronizzazione in tempo reale con Zotero. A parte i layout Preprint arXiv e Articolo per conferenza IEEE non ci sono modelli di riviste o università, e niente LaTeX oltre le formule. Se ti servono, [Overleaf](/it/compare/overleaf) o [Typst](/it/compare/typst) sono strumenti migliori.

## A chi serve

Agli studenti che scrivono una tesina o una tesi breve, ai ricercatori che preparano un working paper o un report con dei coautori, e a chiunque pubblichi dove si accetta un PDF senza un modello prescritto. I coautori possono modificare lo stesso documento nello stesso momento, lasciare commenti e ripristinare versioni precedenti.

Per tesi, saggi e appunti di lezione, e per tutto ciò che markoto offre a chi fa ricerca, vedi [scrittura accademica in Markdown](/it/academic-writing).

## Domande

::faq{json-ld}
---
items:
  - q: Posso scrivere formule LaTeX in Markdown?
    a: Sì. Le formule in linea vanno tra dollari singoli e quelle in blocco tra dollari doppi, nella sintassi LaTeX. KaTeX le rende nell'anteprima e nel PDF.
  - q: Il modello supporta BibTeX o Zotero?
    a: Sì. Importa un file .bib o CSL JSON nel pannello Riferimenti (esportalo da Zotero) oppure aggiungi le opere tramite DOI, citale come [@chiave], e l'elenco dei riferimenti viene generato nello stile che scegli.
  - q: Posso comporre l'articolo su due colonne?
    a: Sì. Scegli il tema Articolo per conferenza IEEE, oppure imposta il layout su due colonne nel tema del documento.
  - q: Posso inviare il PDF a una rivista?
    a: Se la rivista accetta un PDF con qualsiasi layout, sì. Se richiede il proprio modello LaTeX o Word, usa quel modello.
---
::

::cta{title="Markdown in ingresso, un articolo impaginato in uscita." label="Usa questo modello" template="arxiv"}
Gratis su markoto.app, senza registrazione.
::
