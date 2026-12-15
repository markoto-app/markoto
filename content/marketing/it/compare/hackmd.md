---
title: "markoto vs HackMD: un'alternativa a HackMD"
description: markoto e HackMD a confronto. Limiti di collaborazione, modalità presentazione, GitHub, esportazione in PDF, self-hosting e dove sono conservati i tuoi dati.
keywords:
  - markoto vs hackmd
  - alternativa a hackmd
  - hackmd alternativa
  - hackmd confronto
  - editor markdown collaborativo
# The Italian hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs HackMD
navOrder: 10
updated: '2026-12-15'
reviewed: true
---

# markoto vs HackMD

HackMD e markoto sono entrambi editor Markdown collaborativi nel browser: più persone scrivono contemporaneamente nella stessa nota e vedono i cursori degli altri. La differenza sta in ciò a cui serve la nota.

**HackMD** è pensato per gli appunti di team e la documentazione: verbali di riunione, specifiche, README, presentazioni e libri composti da note collegate, con la sincronizzazione con GitHub per tenere le note accanto al codice.

**markoto** è pensato per documenti che alla fine diventano pagine: report, articoli, proposte, dispense. La sua anteprima mostra il documento in pagine stampate, e il PDF corrisponde a quell'anteprima. Si può installare sui tuoi server, e markoto.app conserva i tuoi dati nell'UE.

## Confronto delle funzioni

::compare-facts{competitor="hackmd"}
::

## Dove HackMD è migliore

- **Modalità presentazione e modalità libro.** HackMD trasforma una nota in una presentazione e collega più note in un libro. markoto non ha né l'una né l'altra.
- **Sincronizzazione con GitHub.** HackMD invia le note a un repository GitHub (20 push al mese nel piano Free). markoto non ha alcuna integrazione con Git o GitHub; scarichi il Markdown e fai tu il commit.
- **Più tipi di diagrammi.** HackMD disegna diagrammi Graphviz, PlantUML e Vega-Lite, notazione musicale e altro. markoto disegna solo diagrammi Mermaid.
- **Download in HTML.** HackMD permette di scaricare le note in HTML oltre che in Markdown.
- **Maturità e certificazione.** HackMD è il prodotto sul mercato da più tempo e dichiara la certificazione SOC 2. markoto è nuovo e non ha alcuna certificazione.

## Dove markoto è migliore

- **Anteprima in pagine e PDF in ogni piano.** markoto mostra pagine A4 o Letter mentre scrivi, con temi di stampa, copertina, intestazioni, piè di pagina e numeri di pagina. Il PDF viene generato sul server a partire dallo stesso layout. HackMD elenca l'esportazione in PDF tra le funzioni del piano Prime.
- **Nessun limite di collaboratori tramite link.** Chiunque abbia un link di modifica può entrare in un documento markoto, senza account e con qualsiasi piano. Un'area di lavoro nel piano gratuito di markoto.app ospita fino a 3 persone, come il piano gratuito di HackMD (fino a 3 membri del team e 3 invitati); i piani a pagamento ne consentono di più.
- **Modalità Suggerimento.** I collaboratori propongono modifiche che chi modifica il documento accetta o rifiuta, e un proprietario può richiedere i suggerimenti. La modalità “Suggest edit” di HackMD è in beta.
- **Cronologia modifica per modifica.** markoto registra ogni modifica, mostra che cosa è cambiato e ripristina qualsiasi stato precedente: fino a 30 giorni indietro nel piano gratuito di markoto.app, senza limiti con il self-hosting. Il piano gratuito di HackMD conserva le ultime 10 versioni.
- **Assistente di scrittura IA.** L'assistente di markoto modifica direttamente il documento, risponde nei commenti e può usare i file che carichi in un'area di lavoro. Funziona con il tuo provider IA, oppure con una piccola quota mensile gratuita su markoto.app.
- **Self-hosting per tutti.** markoto ha il codice sorgente disponibile (source-available) e si installa con un solo script e Docker Compose. HackMD offre l'installazione on-premise nel suo piano Enterprise.
- **Dati nell'UE.** markoto.app conserva i documenti presso OVHcloud in Francia e usa provider IA con sede nell'UE.
- **Importazione.** markoto converte DOCX, PDF, PPTX, XLSX, HTML ed EPUB in Markdown.

## Quale scegliere

Scegli **HackMD** se le tue note stanno accanto al codice su GitHub, se usi le note per fare presentazioni, o se ti servono tipi di diagramma oltre a Mermaid, come Graphviz o PlantUML.

Scegli **markoto** se il risultato deve essere un PDF ben impaginato, se più di tre persone devono modificare un documento tramite link senza pagare, o se i tuoi dati devono restare nell'UE o sul tuo server.

## Passare da HackMD a markoto

Scarica una nota da HackMD come Markdown e aprila in markoto con **File › Importa…**, oppure incolla il testo in un nuovo documento. Il Markdown standard, le tabelle, le note a piè di pagina, le formule compatibili con KaTeX e i diagrammi Mermaid passano senza modifiche. La sintassi specifica di HackMD, come i separatori delle slide o i contenuti incorporati, viene mostrata come testo semplice.

## Domande

::faq{json-ld}
---
items:
  - q: markoto è gratuito?
    a: Sì. markoto.app ha un piano gratuito, con l'esportazione in PDF inclusa e senza limite al numero di persone che modificano un documento tramite il suo link; un'area di lavoro gratuita ospita fino a 3 persone. I piani a pagamento (Pro per una persona, Team e Business per un'area di lavoro, con prezzo per posto) alzano i limiti. Anche il self-hosting è gratuito.
  - q: markoto ha una modalità presentazione come HackMD?
    a: No. markoto produce documenti in pagine e PDF, non presentazioni.
  - q: markoto si può sincronizzare con GitHub?
    a: No. Puoi scaricare qualsiasi documento come file Markdown e fare tu il commit, ma non c'è una sincronizzazione automatica.
  - q: markoto ha una licenza open source?
    a: No. markoto ha il codice sorgente disponibile (source-available) con la Functional Source License (FSL-1.1). Ogni versione passa ad Apache-2.0 due anni dopo la pubblicazione. Oggi non è una licenza open source approvata dall'OSI.
  - q: Mi serve un account?
    a: No. Puoi scrivere e condividere un documento senza accedere. Con un account i documenti sono tuoi e puoi usare le aree di lavoro e l'assistente IA.
---
::

::cta{title="Prova markoto con una delle tue note di HackMD." secondary-label="Tutti i confronti" secondary-to="/it/compare"}
Incolla il Markdown in un nuovo documento e guardalo in pagine. Gratis su markoto.app, senza registrazione.
::

<!-- Sources for our own periodic fact checks (content/compare/hackmd.yml), not shown on the page:
::compare-sources{competitor="hackmd"}
::
-->

::compare-note{competitor="hackmd"}
::
