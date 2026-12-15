---
title: Modello di documento di design e RFC in Markdown
description: Modello di documento di design in Markdown con intestazione di stato, obiettivi, proposta con diagramma, alternative, decisioni e rilascio. Con commenti e PDF.
keywords:
  - modello documento di design
  - modello design doc
  - modello rfc markdown
  - modello documento di progettazione tecnica
  - design doc pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di documento di design"
updated: '2026-12-15'
reviewed: true
---

# Modello di documento di design e RFC in Markdown

Un documento di design propone una sola modifica e permette ai revisori di approvare o fare obiezioni sezione per sezione. Questo modello ha le sezioni che lo rendono possibile: un'intestazione di stato, la motivazione, gli obiettivi e i non-obiettivi, la proposta, le alternative considerate, le decisioni che chiedi, un piano di rilascio, i rischi e le questioni aperte.

Qui sotto trovi un breve documento di design per una modifica inventata. Il diagramma è un blocco Mermaid scritto nel sorgente.

::try-it{theme="design-doc" height="760"}
---
source: |
  # Invio delle email tramite coda

  | | |
  |---|---|
  | **Stato** | In revisione |
  | **Autori** | Chiara |
  | **Revisori** | Luca (piattaforma) |
  | **Scadenza per la decisione** | 02/12/2026 |

  # Sintesi

  Inviare le email all'interno della richiesta rallenta il checkout e fa perdere email quando il provider va in timeout. Proponiamo di mettere le email in una coda e di inviarle da un worker.

  # Obiettivi

  - Latenza del checkout sotto i 300 ms al 95º percentile.
  - Nessuna email persa durante un'interruzione del provider fino a un'ora.

  ## Non-obiettivi

  - Cambiare il provider di posta.

  # Proposta

  ```mermaid
  flowchart LR
    A[Checkout] --> B[(Coda)]
    B --> C[Worker delle email]
    C --> D[Provider]
  ```

  # Alternative considerate

  | | A: invio nella richiesta | **B: coda (proposta)** | C: non fare nulla |
  |---|---|---|---|
  | Impegno | Nessuno | 2 settimane | Nessuno |
  | Rischio | Email perse | Basso | Email perse |

  # Decisioni

  **D1.** Usare la coda di job esistente, non un nuovo servizio.

  # Questioni aperte

  - [ ] Riproviamo per 24 ore o per 72? (Responsabile: Luca)
---
::

::page-shots{caption="La prima pagina del modello di documento di design: blocco del titolo e intestazione di stato."}
---
pages:
  - src: /template-thumbs/design-doc.webp
    alt: Prima pagina del modello di documento di design con un blocco del titolo, una tabella di stato e la sezione di sintesi.
---
::

::cta{title="Inizia il tuo documento di design da questo modello." label="Usa questo modello" template="design-doc" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Documento di design / RFC selezionato: il testo e il tema Documento di design / RFC insieme. Ogni sezione inizia con una breve indicazione.
::

## Che cosa contiene

- **Intestazione di stato.** Una tabella con lo stato (Bozza, In revisione, Accettato, Rifiutato, Sostituito), gli autori, i revisori, le date, la issue di riferimento e la scadenza per la decisione.
- **Sintesi e motivazione.** Un paragrafo per chi non legge altro, poi lo stato attuale, i dati a supporto e i vincoli.
- **Obiettivi e non-obiettivi.** Risultati che puoi verificare dopo il rilascio, e ciò che lasci fuori di proposito.
- **Proposta.** Una panoramica con un diagramma, poi una sezione per ogni parte del design: modello dei dati, API, migrazione, gestione degli errori.
- **Alternative considerate.** Una tabella di confronto con l'opzione proposta in grassetto, compresa “non fare nulla”.
- **Decisioni.** Le decisioni che chiedi ai revisori di accettare, etichettate D1, D2, così i commenti possono farvi riferimento.
- **Rilascio, rischi e questioni aperte.** Fasi con criteri di uscita, una tabella dei rischi e un elenco di attività con le domande e i loro responsabili.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Rivedilo dove viene scritto

- **Commenti su un passaggio.** I revisori selezionano una frase e commentano, e tu rispondi o risolvi nello stesso punto. Le discussioni restano legate al testo mentre cambia.
- **Modifica in tempo reale.** Più autori scrivono nello stesso momento e vedono i cursori gli uni degli altri.
- **Cronologia.** Il registro delle attività mostra chi ha cambiato che cosa e quando, e qualsiasi stato precedente può essere ripristinato. Nel piano gratuito di markoto.app la cronologia risale a 30 giorni; un'istanza self-hosted non ha limiti.
- **Codice e diagrammi.** Blocchi di codice con evidenziazione della sintassi, e Mermaid per diagrammi di flusso, diagrammi di sequenza e altro, disegnati sulla pagina.
- **PDF.** Esporta un PDF impaginato per la riunione di revisione o per l'archivio.

## Domande

::faq{json-ld}
---
items:
  - q: I revisori possono commentare singole frasi?
    a: Sì. Chiunque abbia l'accesso in modifica può selezionare un passaggio e commentare, rispondere e risolvere le discussioni. I commenti restano legati al testo mentre il documento cambia.
  - q: Posso disegnare diagrammi?
    a: "Sì, con Mermaid in un blocco di codice delimitato: diagrammi di flusso, di sequenza, di stato, di Gantt e altri vengono disegnati sulla pagina, nell'anteprima e nel PDF."
  - q: Si sincronizza con Git o GitHub?
    a: No. Il documento vive in markoto. Puoi scaricarlo come file Markdown e farne il commit.
  - q: Posso tenere traccia delle decisioni?
    a: La sezione delle decisioni e l'intestazione di stato fanno parte del documento, e il registro delle attività annota ogni modifica. Imposta lo stato su Accettato quando la decisione è presa, e conserva il documento come traccia.
---
::

::cta{title="Proponi la modifica, in un documento che si può rivedere." label="Usa questo modello" template="design-doc"}
Gratis su markoto.app, senza registrazione.
::
