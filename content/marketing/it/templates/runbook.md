---
title: Modello di runbook di reperibilità in Markdown
description: Modello di runbook in Markdown con livelli di gravità, una procedura per ogni allarme, contatti per l'escalation e riferimento rapido. Sezioni numerate e PDF.
keywords:
  - modello runbook
  - runbook di reperibilità modello
  - runbook per incidenti markdown
  - modello runbook operations pdf
  - modello procedura per allarmi
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di runbook"
updated: '2026-12-14'
reviewed: true
---

# Modello di runbook di reperibilità in Markdown

Un runbook viene letto alle tre di notte da qualcuno che non l'ha scritto. Questo modello è pensato per quel lettore: prima i livelli di gravità, poi una procedura per ogni allarme, con lo stesso nome che ha nel sistema di reperibilità, con i comandi in blocchi di codice, poi i contatti per l'escalation e un riferimento rapido di dashboard e comandi.

Qui sotto trovi un breve runbook per un servizio inventato. Il tema numera le sezioni, quindi “vedi 3.1” funziona durante una chiamata.

::try-it{theme="runbook" height="760"}
---
source: |
  # Runbook del servizio di checkout

  # Come usare questo runbook

  Per chi è di reperibilità sul servizio di checkout. Cerca in Procedure l'allarme che ha fatto scattare la chiamata e segui i passaggi nell'ordine.

  > [!IMPORTANT]
  > Se i clienti sono coinvolti e non hai trovato la causa entro 15 minuti, dichiara un incidente e chiama l'incident commander.

  # Livelli di gravità

  | Livello | Definizione | Risposta |
  |---|---|---|
  | SEV-1 | I clienti non riescono a pagare | Chiama l'incident commander |
  | SEV-2 | Pagamenti lenti o in parte falliti | Risolvi entro un'ora |

  # Procedure

  ## CheckoutErrorRateHigh

  **Allarme:** più del 2% delle richieste di checkout fallisce per 5 minuti.

  1. Controlla nella dashboard quale componente sta fallendo.
  2. Guarda il rilascio più recente:
     ```bash
     kubectl rollout history deployment/checkout
     ```
  3. Se la causa è il rilascio, fai il rollback.
  4. Verifica che l'allarme rientri entro pochi minuti. Altrimenti, passa all'escalation.

  > [!WARNING]
  > Non riavviare i worker dei pagamenti mentre ci sono ordini in corso.

  # Escalation

  | Area | Primo contatto | Orario |
  |---|---|---|
  | Incident commander | Manager di reperibilità | 24/7 |
  | Pagamenti | Responsabile del team pagamenti | 08:00-18:00 |
---
::

::page-shots{caption="La prima pagina del modello di runbook: il blocco del titolo con servizi, team e data, poi la prima sezione."}
---
pages:
  - src: /template-thumbs/runbook.webp
    alt: Prima pagina del modello di runbook con un blocco del titolo che elenca i servizi coperti e una prima sezione numerata.
---
::

::cta{title="Inizia il tuo runbook da questo modello." label="Usa questo modello" template="runbook" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Runbook di reperibilità selezionato: il testo e il tema Runbook di reperibilità insieme. Ogni sezione inizia con una breve indicazione.
::

## Che cosa contiene

- **Blocco del titolo.** Il titolo, i servizi coperti, il team responsabile e la data. La data è su ogni pagina, perché le stampe diventano obsolete.
- **Come usare questo runbook.** A chi è destinato e com'è strutturata una procedura, con un riquadro di avvertenza su quando dichiarare un incidente.
- **Prima del turno.** Una lista di controllo per il passaggio di consegne: gli accessi funzionano, le credenziali sono valide, le chiamate di reperibilità ti arrivano.
- **Livelli di gravità.** Una riga per livello con la definizione dal punto di vista del cliente, un esempio e la risposta.
- **Procedure.** Una sezione per allarme, con esattamente lo stesso nome dell'allarme nel sistema di reperibilità, con la condizione dell'allarme, passaggi numerati, comandi in blocchi di codice e riquadri di avvertenza dove un passaggio può peggiorare le cose.
- **Escalation, dopo l'incidente e riferimento rapido.** Chi chiamare, che cosa fare prima di chiudere l'incidente, e tabelle di dashboard e comandi.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Perché funziona per un runbook

- **Numeri di sezione dal tema.** Le sezioni sono numerate dal tema, quindi durante una chiamata fai riferimento alla “sezione 3.2”, e i numeri restano giusti quando sposti una sezione.
- **Blocchi di codice** con evidenziazione della sintassi, per i comandi che le persone copiano.
- **Elenchi di attività** che i lettori spuntano nell'anteprima.
- **Un PDF per chi è di turno.** Esporta un PDF impaginato con titolo e data su ogni pagina, e stampalo o allegalo al passaggio di consegne.
- **Più responsabili.** Ogni team modifica le proprie procedure nello stesso documento. Il registro delle attività mostra chi ha cambiato un passaggio e quando, e uno stato precedente può essere ripristinato.

## Domande

::faq{json-ld}
---
items:
  - q: Le sezioni sono numerate?
    a: Sì. Il tema Runbook di reperibilità numera le sezioni, così durante una chiamata si può dire “vedi 3.2”. I numeri non li scrivi mai tu.
  - q: Posso inserire comandi nel runbook?
    a: Sì. Usa blocchi di codice delimitati, se vuoi con un linguaggio per l'evidenziazione della sintassi. I comandi su più righe restano insieme.
  - q: Si collega al nostro sistema di reperibilità o di monitoraggio?
    a: No. markoto non ha integrazioni con strumenti di reperibilità o di monitoraggio. Dai a ogni procedura esattamente il nome dell'allarme, così le persone possono cercarla.
  - q: Più team possono modificare lo stesso runbook?
    a: Sì. Chiunque abbia l'accesso in modifica scrive nello stesso momento e commenta un passaggio, e il registro delle attività annota chi ha cambiato che cosa.
---
::

::cta{title="Un runbook che si riesce a seguire alle 3 di notte." label="Usa questo modello" template="runbook"}
Gratis su markoto.app, senza registrazione.
::
