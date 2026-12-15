---
title: Modello di newsletter in Markdown, con PDF
description: Modello di newsletter da stampare in Markdown con testata, due colonne, articolo di apertura, citazione in evidenza e date, in PDF per associazioni e scuole.
keywords:
  - modello newsletter
  - modello notiziario associazione
  - modello giornalino scolastico pdf
  - newsletter da stampare
  - newsletter markdown pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di newsletter"
updated: '2026-12-14'
reviewed: true
---

# Modello di newsletter in Markdown

La newsletter di un'associazione, di una scuola o di un quartiere viene spesso stampata o inviata in PDF. Questo modello compone un numero come un piccolo giornale: una testata con il nome della newsletter, una riga del numero, un articolo di apertura con una citazione in evidenza, una tabella di date e un elenco di notizie brevi, su due colonne.

Qui sotto trovi un numero scritto con il tema **Newsletter**. Modifica il testo e le colonne si ridistribuiscono.

::try-it{theme="newsletter" height="760"}
---
source: |
  # La Gazzetta di Valserena

  **Numero 4 · novembre 2026 · A cura della Pro Loco di Valserena**

  ---

  # Il forno apre a marzo

  Dopo due anni senza un fornaio, Valserena avrà di nuovo il pane. La settimana scorsa la cooperativa ha raggiunto l'obiettivo di 400 quote dei soci, e lunedì è stato firmato il contratto di affitto per il vecchio caseificio.

  > “Faremo il pane sei giorni alla settimana.”

  Si può ancora diventare soci fino alla fine dell'anno. Una quota costa 450 euro.

  # Date da segnare

  | Data | Ora | Evento | Luogo |
  |---|---|---|---|
  | Sab 14 nov | 10:00 | Spremitura delle mele | Piazza del paese |
  | Mer 18 nov | 19:30 | Assemblea della Pro Loco | Sala civica |

  > [!NOTE]
  > La sala civica è chiusa per lavori fino al 16 novembre; l'assemblea si sposta nella scuola.

  # In breve

  - **Rifiuti:** da dicembre la raccolta passa al martedì.
  - **Coro:** i nuovi membri sono i benvenuti il giovedì sera.

  ---

  *La Gazzetta di Valserena esce quattro volte all'anno. Contributi a gazzetta@example.org.*
---
::

::page-shots{caption="La prima pagina del modello di newsletter: testata, riga del numero e un articolo di apertura su due colonne."}
---
pages:
  - src: /template-thumbs/newsletter.webp
    alt: Prima pagina del modello di newsletter con una testata, una riga del numero e un articolo di apertura composto su due colonne.
---
::

::cta{title="Inizia il tuo prossimo numero da questo modello." label="Usa questo modello" template="newsletter" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Newsletter selezionato: il testo e il tema Newsletter insieme.
::

## Che cosa contiene

- **Testata e riga del numero.** Il titolo del documento diventa il nome della newsletter; la riga in grassetto sotto riporta il numero, il mese e chi la pubblica, e la linea sotto chiude la testata.
- **Articolo di apertura.** Da 250 a 400 parole, con una citazione in evidenza che ripete in grande una breve frase dell'articolo.
- **Secondo articolo.** Un pezzo più breve che si chiude dicendo ai lettori come partecipare.
- **Date da segnare.** Una tabella di eventi in ordine di data, e un riquadro di nota per un avviso pratico.
- **In breve.** Notizie brevi aperte da un'etichetta in grassetto.
- **Chiusura.** Chi scrive la newsletter, ogni quanto esce e dove inviare i contributi.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor, mai nel PDF.

## Che cosa ti dà Markdown qui

- **Foto.** Metti un'immagine subito sotto un titolo con `![Didascalia.](image){width=100%}`. Per caricare immagini serve un account.
- **Due colonne,** impostate dal tema, con il titolo di ogni articolo su entrambe.
- **Più persone che scrivono.** Il tesoriere aggiunge le date, il redattore l'articolo di apertura, tutti nello stesso documento e nello stesso momento.

## Come distribuirla

Scarica il PDF e stampalo o invialo per email. Oppure pubblica il numero come pagina web: un'istantanea a un indirizzo tutto suo che chiunque può leggere in un browser, anche su un telefono. markoto non invia email: prepara il numero, la distribuzione la fai tu.

## Domande

::faq{json-ld}
---
items:
  - q: markoto invia la newsletter per email?
    a: No. markoto prepara il numero come PDF o come pagina web. Il PDF o l'indirizzo della pagina li invii tu.
  - q: Più persone possono scrivere lo stesso numero?
    a: Sì. Chiunque abbia il link modifica lo stesso documento in tempo reale e vede i cursori degli altri. Sono compresi i commenti e la cronologia delle modifiche.
  - q: Posso aggiungere foto?
    a: Sì, con un account. Trascina un'immagine nel documento, oppure usa la sintassi Markdown per le immagini con una larghezza. Senza account non puoi caricare immagini.
  - q: Posso usare lo stesso layout per il prossimo numero?
    a: Sì. Con un account, duplica l'ultimo numero e sostituisci il testo, oppure conserva il layout del modello come tema salvato.
---
::

::cta{title="La newsletter della tua associazione, pronta per la stampa." label="Usa questo modello" template="newsletter"}
Gratis su markoto.app, senza registrazione.
::
