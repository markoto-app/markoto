---
title: "Scrittura accademica in Markdown: formule e PDF"
description: Scrivi tesi di laurea, articoli, saggi e appunti in Markdown con formule LaTeX, diagrammi e note. I coautori commentano dal vivo e il PDF ha pagine vere.
keywords:
  - scrittura accademica markdown
  - scrivere la tesi in markdown
  - latex online
  - alternativa a latex
  - articolo scientifico markdown
  - scrittura accademica collaborativa
# Menu label once reviewed (group + order come from the English page).
navLabel: "Scrittura accademica"
updated: '2026-12-14'
reviewed: true
---

# Scrittura accademica in Markdown

Studenti, ricercatori e docenti scrivono sempre gli stessi tipi di documento: una tesi di laurea, un articolo, un saggio, gli appunti di un corso. markoto è per chi preferisce scrivere Markdown piuttosto che imparare LaTeX, e ha comunque bisogno di formule, tabelle numerate, note a piè di pagina e un PDF con pagine vere. Coautori e relatori lavorano nello stesso documento, e vedi i loro commenti accanto alle frasi a cui si riferiscono.

::tour-clip{scene="collab"}
::

## Scegli il documento che stai scrivendo

::template-cards
---
items:
  - to: /it/templates/thesis
    title: Tesi di laurea
    image: /template-thumbs/thesis.webp
    text: Frontespizio, abstract, sommario, un capitolo per pagina, tabelle e figure numerate, bibliografia e appendice.
    link: Il modello di tesi
  - to: /it/templates/academic-paper
    title: Articolo (preprint arXiv)
    image: /template-thumbs/arxiv.webp
    text: Dall'abstract ai riferimenti, composto come un preprint arXiv con blocco del titolo, sezioni numerate e formule LaTeX.
    link: Il modello di articolo
  - to: /it/templates/lecture-notes
    title: Appunti di lezione
    image: /template-thumbs/lecture-notes.webp
    text: Obiettivi di apprendimento, definizioni, teoremi, esempi svolti ed esercizi in più punti.
    link: Il modello di appunti di lezione
  - to: /it/templates/essay
    title: Saggio APA
    image: /template-thumbs/essay.webp
    text: Un frontespizio APA 7, la tesi sostenuta, i punti principali, le obiezioni e un elenco dei riferimenti a interlinea doppia.
    link: Il modello di saggio APA
---
::

La finestra del nuovo documento ha anche un **Articolo per conferenza IEEE** su due colonne. Tutti i modelli sono in inglese, tedesco, francese, spagnolo e italiano.

## Formule, diagrammi e tabelle

- **Formule con la sintassi LaTeX.** In linea con `$...$` e in blocco con `$$...$$`, rese con KaTeX sulla pagina e nel PDF. Numera un'equazione a cui fai riferimento con `\tag{1}`. Se cerchi un editor LaTeX online solo per le formule, qui le scrivi direttamente nel browser.
- **Diagrammi.** Mermaid disegna diagrammi di flusso, di sequenza, delle classi, di stato ed ER, diagrammi di Gantt, mappe mentali e linee del tempo a partire da poche righe di testo, nei colori del tema. Vedi [diagrammi e formule](/it/markdown-mermaid-math).
- **Tabelle e figure con didascalia.** Una riga `Table:` sopra una tabella è la sua didascalia. Nel tema Tesi, tabelle e figure sono numerate all'interno del capitolo.
- **Note a piè di pagina** stampate in fondo alla pagina a cui appartengono.
- **Codice** con evidenziazione della sintassi, per i lavori computazionali.
- **Elenchi di definizioni e abbreviazioni** per i termini che definisci una volta e usi ovunque.

## Pagine, non una pagina web

L'anteprima mostra pagine A4 o Letter mentre scrivi, e il PDF ha esattamente quelle pagine. Un tema imposta font, margini, colonne, intestazione e piè di pagina. Sono inclusi un aspetto da preprint arXiv (Times, testo giustificato, sezioni numerate, blocco del titolo), un aspetto IEEE su due colonne, un aspetto da tesi con frontespizio e una pagina per capitolo, e un aspetto per gli appunti di lezione. Cambia qualsiasi dettaglio e salvalo come tuo preset.

::flow-strip{id="pick-a-theme" frames="05"}
---
captions:
  - "Il tema Preprint arXiv: testo giustificato in Times, sezioni numerate e il titolo in un blocco in cima a pagina 1."
---
::

## Scrivi con coautori e relatori

- **Più persone insieme**, ciascuna con il proprio cursore, nello stesso documento.
- **Commenti su una frase.** Seleziona un passaggio, commenta, rispondi e risolvi. Il commento resta sul suo passaggio mentre il testo cambia.
- **Cronologia di ogni modifica.** Vedi chi ha cambiato che cosa e ripristina uno stato precedente. Nel piano gratuito di markoto.app la cronologia risale a 30 giorni; su un'istanza self-hosted non ha limiti.
- **Condividi un link** in sola lettura, con una password se serve, oppure invita le persone in un'area di lavoro. Chiunque possa modificare può commentare; con un link in sola lettura si legge ma non si commenta.

::flow-strip{id="two-writers-one-document" frames="07"}
---
captions:
  - Il paragrafo di un coautore compare nel documento mentre lavori.
---
::

## L'IA dove aiuta, e dove no

La barra del prompt lavora sul tuo testo quando glielo chiedi. Seleziona un paragrafo e chiedi di renderlo più breve o più chiaro; menziona `@markoto` in un commento per fare una domanda su un passaggio; traduci un abstract o un capitolo in un'altra lingua, con una stima iniziale e la possibilità di annullare l'intera operazione. Carica gli articoli e gli appunti su cui lavori nella scheda **Conoscenza** di un'area di lavoro e fai domande su di essi: l'IA cerca nei tuoi file e risponde in base a ciò che trova. Ogni modifica dell'IA viene registrata, e puoi usare markoto senza alcuna IA. Controlla tutto ciò che l'IA scrive prima che entri nel tuo lavoro.

## Che cosa non fa

- **Sei stili di citazione, nessuna sincronizzazione in tempo reale con un gestore di riferimenti.** Citazioni e bibliografia arrivano da BibTeX, da un'esportazione di Zotero o da un DOI, in APA, Chicago autore-data, Harvard, IEEE, Vancouver o DIN 1505-2. Altri stili CSL non sono disponibili, e quando la tua libreria Zotero cambia devi esportarla di nuovo.
- **Nessun modello di riviste o università**, a parte i layout preprint arXiv, conferenza IEEE e tesi. Se la tua rivista o il tuo ateneo richiede il proprio modello LaTeX o Word, usa quello.
- **Niente LaTeX oltre le formule.** Se ti servono pacchetti, macro o un controllo tipografico fine, [Overleaf](/it/compare/overleaf) o [Typst](/it/compare/typst) sono strumenti migliori.

## Ospitato nell'UE, gestito da un'azienda svizzera

markoto.app conserva i documenti in Francia, usa provider con sede nell'UE per l'IA ed è gestito da un'azienda svizzera. Le bozze sono private finché non le condividi. Vedi la [pagina sull'hosting nell'UE](/it/eu-markdown-editor), oppure installa markoto sul tuo server.

## Domande

::faq{json-ld}
---
items:
  - q: Posso scrivere la tesi di laurea in Markdown?
    a: Sì. Il modello di tesi prepara un frontespizio, un abstract, un sommario, un capitolo per pagina, tabelle e figure numerate, note a piè di pagina e un'appendice. La bibliografia viene generata dalle fonti che citi, che aggiungi tramite DOI, da BibTeX o da un'esportazione di Zotero.
  - q: markoto supporta le formule LaTeX?
    a: Sì, all'interno del Markdown. Le formule in linea e in blocco con la sintassi LaTeX vengono rese con KaTeX nell'anteprima e nel PDF.
  - q: Posso scrivere un articolo con dei coautori?
    a: Sì. I coautori modificano lo stesso documento in tempo reale e commentano singoli passaggi. Ogni modifica viene registrata e può essere ripristinata.
  - q: Posso inviare il PDF a una rivista?
    a: Se la rivista accetta un PDF con qualsiasi layout, sì. Se richiede il proprio modello LaTeX o Word, ti serve quel modello.
  - q: Posso caricare degli articoli e fare domande su di essi?
    a: Sì, in un'area di lavoro. Carica PDF e altri file nella scheda Conoscenza e l'IA risponde in base a quelli quando fai una domanda. Il piano gratuito di markoto.app consente di caricare pochi file.
  - q: Sostituisce Overleaf?
    a: Per i documenti che non hanno bisogno di pacchetti LaTeX, modelli di riviste o un collegamento in tempo reale con un gestore di riferimenti, sì. Altrimenti usa uno strumento LaTeX; le pagine di confronto dicono dove ciascuno è migliore.
---
::

::cta{title="Scrivi l'articolo. Le pagine sono già pronte." secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Gratis su markoto.app, senza registrazione per iniziare.
::
