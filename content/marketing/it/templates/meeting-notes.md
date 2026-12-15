---
title: Modello di verbale di riunione in Markdown
description: Verbale di riunione in Markdown con ordine del giorno, decisioni, azioni con responsabile e questioni aperte. Scrivilo insieme in tempo reale e scarica il PDF.
keywords:
  - modello verbale riunione
  - modello verbale di riunione
  - verbale di riunione markdown
  - modello appunti di riunione
  - modello azioni da svolgere
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di verbale di riunione"
updated: '2026-12-15'
reviewed: true
---

# Modello di verbale di riunione in Markdown

Un buon verbale risponde a tre domande una settimana dopo: che cosa è stato deciso, chi fa che cosa entro quando, e che cosa resta aperto. Questo modello ha una sezione per ciascuna, più l'ordine del giorno e un breve resoconto della discussione.

Eccolo compilato per una riunione settimanale inventata. Modificalo per vedere cambiare le pagine.

::try-it{theme="modern" height="640"}
---
source: |
  # Riunione settimanale di prodotto

  **Data:** 04/11/2026\
  **Presenti:** Chiara, Luca, Sara, Matteo\
  **Scopo:** Decidere se la funzione di esportazione esce questo mese

  ## Ordine del giorno

  - Funzione di esportazione: stato e decisione finale (15 min)
  - Ticket di assistenza della settimana scorsa (10 min)

  ## Discussione

  ### Funzione di esportazione

  L'esportazione in PDF supera tutti i test tranne quello delle tabelle lunghe, che si spezzano male in formato Letter. Luca ha una correzione in revisione. Sara ha chiesto se serve un'etichetta beta; nessuno lo ritiene necessario.

  ### Ticket di assistenza

  31 ticket, contro i 44 precedenti. La maggior parte riguardava le email di reimpostazione della password finite nello spam.

  ## Decisioni

  - La funzione di esportazione esce il 18 novembre, senza etichetta beta.
  - Le email di reimpostazione della password passano al nuovo dominio di invio questa settimana.

  ## Azioni da svolgere

  - [ ] Luca: integrare la correzione per le tabelle lunghe (7 nov)
  - [ ] Sara: scrivere la nota di rilascio (14 nov)
  - [ ] Matteo: cambiare il dominio di invio (8 nov)

  ## Questioni aperte

  - Annunciamo l'esportazione via email o solo nel changelog? (Chiara)
---
::

::cta{title="Inizia la tua prossima riunione da questo modello." label="Usa questo modello" template="meeting-notes" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Verbale di riunione selezionato. Parte dagli stessi titoli, con una nota in ogni sezione che dice che cosa va scritto lì.
::

## Che cosa contiene

- **Data, presenti e scopo.** Tre righe in alto. Lo scopo è una sola frase, per esempio “Decidere se pubblicare X entro Y”.
- **Ordine del giorno.** Gli argomenti in ordine, con un tempo assegnato se la riunione è serrata.
- **Discussione.** Un sottotitolo per ogni punto all'ordine del giorno: che cosa è stato sollevato e quali dubbi sono emersi, non una trascrizione.
- **Decisioni.** Un punto elenco per decisione. Un argomento rinviato si annota come rinviato.
- **Azioni da svolgere.** Un elenco di attività nella forma `- [ ] Responsabile: azione (scadenza)`. Ogni voce ha un responsabile.
- **Questioni aperte.** Che cosa richiede una risposta prima della prossima riunione, e chi se ne occupa.

Il modello in sé è la struttura vuota. Le note grigie sotto ogni titolo dicono che cosa va scritto lì e non compaiono mai nell'anteprima né nel PDF.

::flow-strip{id="start-from-a-template" frames="16" caption="Un nuovo documento dal modello di verbale di riunione: i titoli sono al loro posto, e le note grigie nell'editor dicono che cosa scrivere in ogni sezione."}
::

## A chi serve

Ai team che tengono il verbale in un documento condiviso durante la riunione. Chiunque abbia il link può scrivere nello stesso momento e vede i cursori degli altri. Dopo, condividi il link in sola lettura o invia il PDF a chi non c'era.

## Come usarlo

- **Scrivi insieme agli altri.** Apri il documento sullo schermo condiviso e lascia che ciascuno aggiunga le proprie azioni da svolgere.
- **Spunta le attività.** Cambia `[ ]` in `[x]` quando una voce è conclusa; l'anteprima la mostra spuntata.
- **Tieni una serie.** Con un account, duplica il verbale della settimana scorsa (**File › Duplica…**) per conservare i presenti e i punti fissi dell'ordine del giorno.
- **Guarda chi ha cambiato che cosa.** Il registro delle attività elenca ogni modifica, e qualsiasi stato precedente può essere ripristinato. Nel piano gratuito di markoto.app la cronologia risale a 30 giorni; un'istanza self-hosted non ha limiti.
- **Chiedi un riepilogo all'IA.** Con un account, l'assistente di scrittura può trasformare la discussione in un breve riepilogo per chi ha saltato la riunione.

## Domande

::faq{json-ld}
---
items:
  - q: Più persone possono scrivere il verbale nello stesso momento?
    a: Sì. Chiunque abbia il link modifica lo stesso documento in tempo reale, con il proprio cursore. Con un account puoi anche invitare le persone in un'area di lavoro.
  - q: Come invio il verbale a chi non c'era?
    a: Condividi il link in sola lettura, oppure scarica il PDF con File › Esporta › PDF e invia quello.
  - q: Le azioni da svolgere si sincronizzano con un gestore di attività?
    a: No. Sono un elenco di attività Markdown dentro il documento; non c'è integrazione con Jira, Asana o strumenti simili.
  - q: C'è un modello per le riunioni ricorrenti?
    a: Usa ogni volta lo stesso modello oppure, con un account, duplica il documento della riunione precedente, così i presenti e i punti fissi dell'ordine del giorno vengono riportati.
---
::

::cta{title="Un verbale che tutti scrivono insieme." label="Usa questo modello" template="meeting-notes"}
Gratis su markoto.app, senza registrazione.
::
