---
title: Modello di business plan in Markdown
description: Modello di business plan in Markdown con sintesi, mercato, modello di business, roadmap, dati finanziari e rischi. Scrivilo con i soci ed esporta il PDF.
keywords:
  - modello business plan
  - business plan modello
  - business plan markdown
  - modello business plan pdf
  - business plan per startup
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di business plan"
updated: '2026-12-14'
reviewed: true
---

# Modello di business plan in Markdown

Un business plan lo leggono persone che devono decidere se darti denaro, tempo o un prestito. Cercano le stesse cose nello stesso ordine: che cosa vendi, a chi, perché adesso, come guadagni e che cosa potrebbe andare storto. Questo modello ha una sezione per ciascuna, con una breve indicazione sotto ogni titolo.

Qui sotto trovi l'inizio di un piano per un'azienda inventata, con il tema **Report aziendale**. La prima pagina è la copertina; scorri l'anteprima per vedere il testo.

::try-it{theme="business-report" height="760"}
---
source: |
  # Cooperativa Forno di Valserena

  [[toc]]

  ## Sintesi

  Forno di Valserena è un panificio cooperativo per i quattro paesi intorno a Valserena, che nel 2025 hanno perso l'ultimo forno. Faremo pane e dolci sei giorni alla settimana e consegneremo a due negozi di paese e a 300 abbonati. Ci servono 180.000 EUR: il 60% da 400 quote dei soci, il 40% da un prestito bancario.

  ## Il problema

  Il panificio più vicino è a 14 km. Da un'indagine su 520 famiglie risulta che il 61% comprerebbe il pane in paese almeno tre volte alla settimana.

  ## Modello di business

  | Fonte di ricavo | Anno 1 | Anno 2 | Anno 3 |
  |---|--:|--:|--:|
  | Abbonamenti al pane | 96.000 | 118.000 | 131.000 |
  | Negozi di paese | 54.000 | 61.000 | 66.000 |
  | Caffetteria del sabato | 18.000 | 24.000 | 27.000 |
  | **Totale (EUR)** | **168.000** | **203.000** | **224.000** |

  ## Rischi e contromisure

  > [!WARNING]
  > L'energia è il costo più alto dopo gli stipendi. Un aumento del 30% dei prezzi dell'energia ridurrebbe il margine dell'anno 2 dal 6% al 2%.

  - **Troppo pochi abbonati.** Iniziamo a panificare solo quando si saranno iscritte 250 famiglie.
  - **Dipendenza da persone chiave.** Due panettieri condividono ogni ricetta e ogni piano dei turni.
---
::

::cta{title="Scrivi il tuo piano a partire da questo modello." label="Usa questo modello" template="business-plan" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Business plan selezionato. Usa il tema Report aziendale. Parte dagli stessi titoli, con una breve indicazione in ogni sezione.
::

## Che cosa contiene

- **Sommario** con i numeri di pagina, generato dai titoli.
- **Sintesi.** Due o tre frasi: l'attività, a chi si rivolge, il problema che risolve e il valore in una riga.
- **Il problema e la nostra soluzione.** Il punto dolente, quantificato, e come lo affronti.
- **Mercato e concorrenza.** La dimensione del mercato, se conta, e i tre principali concorrenti in una tabella.
- **Modello di business e strategia di ingresso sul mercato.** Prezzi, canali, unit economics e i primi tre modi in cui troverai clienti.
- **Roadmap, team, dati finanziari.** Tappe a 6, 12 e 18 mesi, una riga per persona, una proiezione a tre anni.
- **Rischi e contromisure.** I tre-cinque rischi maggiori e che cosa farai per ciascuno.

Le indicazioni sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## A chi serve

A chi fonda un'impresa e scrive un piano per una banca, un investitore, un bando o un'assemblea di cooperativa, e ai team che scrivono un piano interno per una nuova linea di prodotto. I soci possono lavorare nello stesso documento nello stesso momento, commentare i numeri gli uni degli altri e ripristinare una versione precedente quando una stesura prende la strada sbagliata.

## Come renderlo leggibile

- **Copertina.** Il tema Report aziendale inizia con una copertina: titolo, sottotitolo, data e autori. Il modello inserisce un sottotitolo e un nome di azienda segnaposto; cambiali in **Copertina**, nel tema del documento.
- **Tabelle per i numeri.** Allinea a destra le colonne numeriche con `--:` nella seconda riga della tabella, come nell'esempio.
- **Grafici.** Un blocco Mermaid `xychart-beta` disegna un grafico a barre o a linee dai numeri che scrivi nel sorgente.
- **Metti in evidenza un rischio.** Un avviso (`> [!WARNING]`) risalta sulla pagina senza altra formattazione.

markoto non ha un foglio di calcolo: scrivi i dati finanziari come tabelle, oppure importa un file Excel, che viene convertito in tabelle Markdown.

## Domande

::faq{json-ld}
---
items:
  - q: Posso scaricare il business plan in PDF?
    a: Sì. File › Esporta › PDF ti dà le stesse pagine dell'anteprima, con la copertina, il sommario e i numeri di pagina.
  - q: Posso tenere privato il piano?
    a: Sì, con un account gratuito. I documenti che crei dopo aver effettuato l'accesso sono tuoi e si aprono solo per le persone con cui li condividi. Senza account un documento è anonimo, e chiunque abbia il link può modificarlo.
  - q: L'IA può aiutarmi a scrivere il piano?
    a: Con un account, l'assistente di scrittura può abbozzare o asciugare una sezione. Segue l'indicazione sotto ogni titolo.
  - q: markoto calcola i dati finanziari?
    a: No. Le tabelle contengono numeri ma non li calcolano. Elabora le cifre in un foglio di calcolo e incolla o importa il risultato.
---
::

::cta{title="Il tuo piano, in un documento che si legge volentieri." label="Usa questo modello" template="business-plan"}
Gratis su markoto.app, senza registrazione.
::
