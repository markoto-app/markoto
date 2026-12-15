---
title: Modello di proposta commerciale in Markdown
description: Modello di proposta commerciale in Markdown con copertina, sintesi, approccio per fasi, tempistica, tabella dei prezzi, condizioni e firme, in PDF.
keywords:
  - modello proposta commerciale
  - modello di proposta per clienti
  - modello proposta di consulenza
  - modello preventivo pdf
  - proposta commerciale markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di proposta commerciale"
updated: '2026-12-14'
reviewed: true
---

# Modello di proposta commerciale in Markdown

Una proposta deve rispondere alle domande di un ufficio acquisti in un ordine preciso: a chi è rivolta, qual è il problema, che cosa farai, quando, a quale prezzo, a quali condizioni. Questo modello ha una sezione per ciascuna, una copertina, una tabella dei prezzi che somiglia a una fattura e un blocco per le firme da stampare o firmare.

Qui sotto trovi l'inizio di una proposta per un cliente inventato, con il tema **Proposta commerciale**.

::try-it{theme="proposal" height="760"}
---
source: |
  # Nuovo sito web per Portolano

  | | |
  |---|---|
  | **Preparata per** | Portolano S.p.A., Elena Conti |
  | **Preparata da** | Studio Faro, Davide Ferri |
  | **Data** | 19/11/2026 |
  | **Valida fino al** | 31/12/2026 |

  # Sintesi

  Il sito di Portolano perde visitatori sui telefoni e richiede una settimana per ogni aggiornamento. Proponiamo di rifarlo in **10 settimane** per **38.400 EUR**, così il vostro team potrà pubblicare le modifiche in giornata.

  # Il nostro approccio

  ## Fase 1: contenuti e struttura (settimane 1-3)

  - Inventario di ogni pagina e del suo traffico.
  - Nuova mappa del sito, concordata con voi.

  ## Fase 2: realizzazione (settimane 4-10)

  - Modelli di pagina, migrazione e messa online.

  # Investimento

  | Voce | Giorni | Tariffa | Importo |
  |---|---:|---:|---:|
  | Contenuti e struttura | 12 | 1.200 | 14.400 |
  | Realizzazione | 20 | 1.200 | 24.000 |
  | **Totale (EUR)** | | | **38.400** |

  # Accettazione

  Con la firma, entrambe le parti accettano questa proposta e le sue condizioni.

  | Portolano S.p.A. | Studio Faro |
  |---|---|
  | | |
  | Luogo, data | Luogo, data |
---
::

::page-shots{caption="La prima pagina del modello di proposta: la copertina con il titolo, il cliente e la tua azienda."}
---
pages:
  - src: /template-thumbs/proposal.webp
    alt: Copertina del modello di proposta commerciale con un titolo, il nome del cliente e l'azienda dell'autore.
---
::

::cta{title="Inizia la tua proposta da questo modello." label="Usa questo modello" template="proposal" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Proposta commerciale selezionato: il testo e il tema Proposta commerciale insieme. Ogni sezione inizia con una breve indicazione.
::

## Che cosa contiene

- **Copertina e dati essenziali.** In copertina il titolo, “Preparata per ...” e la tua azienda, e una tabella con cliente, autore, riferimento, data e validità.
- **Sintesi.** Mezza pagina per chi decide: il problema, la tua proposta, la durata e il prezzo.
- **La vostra situazione e gli obiettivi.** I problemi del cliente con le sue parole, poi da tre a cinque risultati che si possono verificare alla fine.
- **Approccio, tempistica e investimento.** Una sezione per fase con i suoi risultati da consegnare, una tabella con le date e una tabella dei prezzi con gli importi allineati a destra, un subtotale e un totale evidenziato da una linea. Le voci facoltative hanno una tabella a parte, così il prezzo principale resta confrontabile.
- **Condizioni e accettazione.** Clausole numerate e un blocco per le firme con una riga per ciascuna parte.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Dal modello alla proposta di un team

Scrivi una proposta una volta, poi riusala. Con un account puoi duplicare una proposta finita come base per la successiva. Per un team che vuole tutte le proposte con lo stesso aspetto, un'area di lavoro può conservare una proposta come modello che i membri copiano, e può bloccare il design dell'area di lavoro; vedi [proposte commerciali per consulenti e agenzie](/it/proposal-software-for-consultants).

## Che cosa non fa

markoto non ha né firma elettronica né pagamenti: il blocco per le firme serve per la stampa o per firmare su una copia. I prezzi si scrivono in una tabella, che non calcola i totali. Controlla gli importi prima di inviare.

## Domande

::faq{json-ld}
---
items:
  - q: La tabella dei prezzi calcola il totale?
    a: No. Le tabelle sono semplice Markdown, quindi gli importi e il totale li scrivi tu. Il tema li formatta come in una fattura, con una linea sopra il totale.
  - q: Il cliente può firmarla in markoto?
    a: No. markoto non ha la firma elettronica. Esporta il PDF e firmalo su carta o con uno strumento di firma che usi già.
  - q: Posso aggiungere il mio logo?
    a: Sì, con un account, perché un logo è un file caricato. La copertina e l'intestazione hanno uno spazio apposito.
  - q: Posso inviare al cliente un link invece di un PDF?
    a: Sì. Condividi il documento in sola lettura, oppure pubblicalo come pagina web. Un link può anche essere protetto da una password e, dove il tuo piano include le impostazioni del link, avere una data di scadenza.
---
::

::cta{title="Una proposta che sembra scritta dalla tua azienda." label="Usa questo modello" template="proposal"}
Gratis su markoto.app, senza registrazione.
::
