---
title: Editor Markdown online con anteprima in pagine
description: Scrivi Markdown nel browser e guardalo in pagine stampate mentre scrivi. Senza registrazione. Condividi un link, modifica con altri, scarica .md o PDF.
keywords:
  - editor markdown online
  - editor markdown
  - markdown editor
  - markdown viewer
  - editor markdown online gratis
  - editor di testo online
  - markdown con anteprima
# Menu label once reviewed (group + order come from the English page).
navLabel: "Editor Markdown online"
updated: '2026-12-14'
reviewed: true
---

# Un editor Markdown online con anteprima in pagine

Scrivi Markdown e l'anteprima accanto mostra il testo in pagine, così come verrà stampato. È un editor e, insieme, un visualizzatore Markdown (*Markdown viewer*). Funziona nel tuo browser e non richiede un account. Provalo qui:

::try-it{theme="modern"}
---
source: |
  # Verbale di riunione

  **Data:** 4 novembre · **Con:** Giulia, Marco

  ## Decisioni

  1. Pubblichiamo la beta ==lunedì==.
  2. Teniamo la vecchia esportazione per un'altra versione.

  ## Azioni da svolgere

  - [ ] Giulia: scrivere le note di rilascio
  - [ ] Marco: controllare il PDF in formato Letter
  - [x] Prenotare la sala

  | Argomento | Responsabile | Scadenza |
  |:----------|:-------------|:---------|
  | Beta      | Giulia       | lunedì   |
  | Prezzi    | Marco        | venerdì  |
---
::

Quando vuoi conservare il testo, **Apri come documento** lo trasforma in un vero documento con un link tutto suo. L'editor completo aggiunge una barra di formattazione, menu, temi, commenti e cronologia.

## Che cosa puoi fare senza account

Su markoto.app puoi iniziare a scrivere subito. Senza account puoi:

- creare documenti e modificarli con l'editor completo,
- condividere il link: chiunque lo abbia può leggere e modificare, in tempo reale,
- importare file e scaricare il Markdown o un PDF.

Un documento creato senza account viene eliminato dopo 30 giorni senza modifiche. La prima volta markoto ti chiede di accettare i termini ed esegue nel tuo browser un breve controllo anti-bot.

Un account gratuito aggiunge documenti che ti appartengono e restano privati finché non li condividi, link in sola visualizzazione e protetti da password, aree di lavoro per un team, il caricamento di immagini e l'assistente IA. La [pagina dei prezzi](/it/pricing) elenca i limiti.

## L'anteprima mostra le pagine

La maggior parte degli editor Markdown online mostra un'unica lunga pagina web. markoto mostra pagine A4 o Letter con margini, intestazioni, piè di pagina e numeri di pagina, così vedi dove si spezza una tabella o dove finisce un titolo prima di stampare. Il PDF usa lo stesso layout.

::tour-clip{scene="write"}
::

## Più del Markdown di base

Oltre a CommonMark e GitHub Markdown (tabelle, elenchi di attività, note a piè di pagina, avvisi), l'editor rende formule LaTeX, diagrammi Mermaid, codice evidenziato, un sommario e le interruzioni di pagina. Se non ricordi la sintassi, il menu **Inserisci** li aggiunge per te. Il [Markdown cheat sheet](/it/markdown-cheat-sheet) mostra ogni esempio accanto al suo risultato.

::flow-strip{id="rich-content" frames="20" caption="Un blocco di codice, un avviso, una formula e un diagramma Mermaid, resi mentre scrivi."}
::

## Condividi un link

Ogni documento ha un link tutto suo. Copialo dalla finestra di condivisione e invialo: chi lo apre vede le tue modifiche mentre scrivi. I proprietari possono rendere il link di sola lettura o proteggerlo con una password, e la finestra mostra il link anche come codice QR. I dettagli sono nella [documentazione sulla condivisione](/docs/sharing) (in inglese).

::flow-strip{id="quick-share" frames="13" caption="La finestra di condivisione, con il link del documento in alto e sotto la modalità di accesso."}
::

## Il tuo testo resta Markdown

Il documento è semplice Markdown, e **File › Esporta › Markdown** lo scarica come file `.md`. Il tema e le impostazioni del documento finiscono in un breve blocco frontmatter all'inizio, che gli altri strumenti ignorano e che markoto rilegge quando importi il file. **File › Importa…** apre i file `.md` e converte in Markdown i file Word, PDF, PowerPoint, Excel, HTML ed EPUB.

## Limiti

- **Nessuna modalità offline.** All'editor serve una connessione per aprire un documento. Una breve interruzione mentre scrivi non è un problema: le modifiche si sincronizzano quando torni online.
- **Modifichi il sorgente.** Il lato sinistro è testo Markdown con una barra degli strumenti, non la vista di un programma di videoscrittura. L'anteprima è di sola lettura.
- **Nessuna app desktop.** markoto funziona nel browser, su un computer o su un telefono.

Stai confrontando più editor? Guarda markoto accanto a [HackMD](/it/compare/hackmd) e [HedgeDoc](/it/compare/hedgedoc).

## Domande

::faq{json-ld}
---
items:
  - q: L'editor Markdown online è gratis?
    a: Sì. Scrivere, condividere ed esportare è gratuito su markoto.app, con o senza account.
  - q: Devo registrarmi?
    a: No. Puoi creare e condividere documenti senza account. Vengono eliminati dopo 30 giorni senza modifiche. Con un account gratuito i tuoi documenti vengono conservati e restano privati finché non li condividi.
  - q: Il mio testo viene salvato?
    a: L'esempio in questa pagina non viene salvato. Un documento viene salvato sul server mentre scrivi, e ogni modifica resta nella sua cronologia.
  - q: Più persone possono modificare contemporaneamente?
    a: Sì. Chiunque apra il link vede in tempo reale i cursori e le modifiche degli altri, senza account.
  - q: Posso scaricare il mio documento?
    a: Sì, come file Markdown o come PDF, dal menu File.
  - q: Funziona su un telefono?
    a: Sì. Su un telefono l'editor passa dalla scrittura all'anteprima in pagine e viceversa.
---
::

::cta{title="Inizia a scrivere nel tuo browser." secondary-label="Leggi la documentazione" secondary-to="/docs/getting-started/quick-share"}
Un nuovo documento si apre in pochi secondi. Senza registrazione.
::
