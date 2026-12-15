---
title: Modello di curriculum in Markdown di una pagina
description: Modello di curriculum (CV) in Markdown di una pagina, con layout di stampa. Modificalo nel browser, controlla la pagina nell'anteprima e scarica il PDF.
keywords:
  - modello curriculum markdown
  - modello cv markdown
  - curriculum in markdown
  - curriculum markdown in pdf
  - modello curriculum una pagina
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di curriculum"
updated: '2026-12-14'
reviewed: true
---

# Un modello di curriculum in Markdown di una pagina

Un curriculum scritto in Markdown è testo semplice che puoi tenere in una cartella, incollare in un'email o mettere sotto controllo di versione. Quello che di solito gli manca è l'impaginazione. In markoto l'anteprima mostra il curriculum come una pagina A4 mentre scrivi, così vedi quando il testo non ci sta più, e il PDF ha esattamente quella pagina.

Questo è il modello così come si apre. Cambia il testo a sinistra; la pagina a destra si aggiorna.

::try-it{theme="resume" height="760"}
---
source: |
  # Alex Morgan

  **Product designer** · Amburgo, Germania · alex.morgan@example.com · +49 40 1234 5678 · linkedin.com/in/alexmorgan

  <!-- Un curriculum di esempio per una persona inventata: sostituisci ogni riga con i tuoi dati. Non superare una pagina; l'anteprima mostra dove finisce. -->

  ## Profilo

  <!-- Due o tre frasi: che cosa fai, per chi e che cosa cerchi adesso. -->
  Product designer con otto anni di esperienza nel software aziendale per la logistica e il commercio al dettaglio. Trasformo processi complicati in strumenti che le persone usano ogni giorno e lavoro a stretto contatto con lo sviluppo e l'assistenza. Cerco un ruolo di responsabilità in un piccolo team di prodotto.

  ## Esperienza professionale

  <!-- Prima l'esperienza più recente. Ruolo e azienda, poi luogo e date, poi da due a quattro risultati, con le cifre quando le hai. -->

  **Senior product designer · Harbourline Software**\
  Amburgo · 2022 – oggi

  - Ho guidato la riprogettazione dell'app di prenotazione usata da 9.000 camionisti; gli errori di prenotazione sono diminuiti di un terzo.
  - Ho creato il design system condiviso da quattro team di prodotto: 120 componenti, documentati in Markdown.
  - Conduco 40 interviste all'anno con il personale di magazzino e ogni trimestre le riassumo in un rapporto di ricerca.

  **Product designer · Northwind Retail**\
  Berlino · 2019 – 2022

  - Ho progettato il flusso della cassa automatica per 140 punti vendita; il tempo medio alla cassa è sceso da 3:10 a 2:05 minuti.
  - Ho introdotto i test di usabilità prima di ogni rilascio e ho formato tre designer per condurli.

  **UX designer · Studio Kranich**\
  Lipsia · 2017 – 2019

  - Ho realizzato siti web e app per 12 clienti, dal trasporto pubblico a una banca regionale.

  ## Formazione

  - **Laurea magistrale in Interaction Design**, HAW Amburgo, 2017. Tesi sui messaggi di errore nei software di magazzino.
  - **Laurea triennale in Design della comunicazione**, Università di Lipsia, 2015.

  ## Competenze

  - **Design:** Figma, prototipazione, design system, accessibilità (WCAG 2.2)
  - **Ricerca:** interviste, test di usabilità, questionari, journey map
  - **Lavoro con lo sviluppo:** HTML e CSS, Git, specifiche in Markdown

  ## Lingue

  Tedesco (madrelingua) · Inglese (fluente, C2) · Francese (buono, B1)
---
::

::cta{title="Inizia il tuo curriculum da questa pagina." label="Usa questo modello" template="resume" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Curriculum selezionato. Usa il tema Curriculum.
::

## Che cosa contiene

- **Nome e riga dei contatti.** Il tuo nome come titolo, poi ruolo, città, email, telefono e un link, tutto su una sola riga.
- **Profilo.** Due o tre frasi su che cosa fai e che cosa cerchi.
- **Esperienza.** Un blocco per ogni lavoro, dal più recente: ruolo e azienda, luogo e date, poi da due a quattro risultati con i numeri.
- **Formazione, competenze e lingue.** Elenchi brevi, così sulla pagina resta spazio per l'esperienza.

Ogni sezione ha nel sorgente una nota grigia che dice che cosa va scritto lì. Le note non compaiono mai sulla pagina né nel PDF. La persona del modello è inventata; sostituisci ogni riga.

## A chi serve

A chi preferisce scrivere il proprio CV come testo invece di lottare con il layout di un programma di videoscrittura: designer, ingegneri, ricercatori, chiunque si candidi in un settore in cui ci si aspetta un curriculum pulito di una pagina. È adatto anche a tenere più versioni, una per candidatura, come documenti separati.

## Come farlo stare in una pagina

Il modello usa il tema **Curriculum**: Inter a 10 pt, titoli piccoli con una linea sotto, margini di 16 mm su A4, e nessuna intestazione, numero di pagina o copertina. Così l'esempio riempie quasi tutta la pagina e lascia spazio per qualche altra riga.

- **Tieni d'occhio il numero di pagine.** L'anteprima mostra quante pagine ha il documento. Se dice 2, taglia una riga o due.
- **Rimpicciolisci un po' il testo.** Nel tema del documento, imposta il corpo del testo a 9,5 pt, oppure il margine a 12 mm.
- **Letter invece di A4.** Cambia il formato pagina nel tema. Il Letter è più corto dell'A4, quindi ricontrolla il numero di pagine.
- **Una pagina per ogni annuncio.** Duplica il documento (con un account) e accorcia ogni copia per il posto a cui ti candidi.

## Domande

::faq{json-ld}
---
items:
  - q: Posso scaricare il curriculum in PDF?
    a: Sì. File › Esporta › PDF genera il PDF sul server, con la stessa pagina dell'anteprima. Puoi anche scaricare il file Markdown.
  - q: Mi serve un account?
    a: No. Senza account il curriculum è un documento anonimo che chiunque abbia il link può modificare, e viene eliminato dopo 30 giorni senza modifiche. Con un account gratuito è tuo e privato.
  - q: Posso aggiungere una foto?
    a: Solo con un account, perché le immagini vanno caricate. Inserisci l'immagine dove deve stare, poi impostane la dimensione con la sintassi per le dimensioni delle immagini, per esempio una larghezza di 120 pixel.
  - q: Posso fare un curriculum su due colonne?
    a: Il tema può comporre l'intero documento su due colonne, ma non esiste un layout con una barra laterale accanto alla colonna principale. Il modello è volutamente su una colonna; si legge bene su carta e nei sistemi di selezione dei candidati (ATS).
  - q: Il modello è disponibile in altre lingue?
    a: Sì. Scegli la lingua del documento nella finestra del nuovo documento. Il modello di curriculum esiste in inglese, tedesco, francese, spagnolo, italiano, giapponese e cinese.
---
::

::cta{title="Scrivi il tuo curriculum come testo, stampalo come pagina." label="Usa questo modello" template="resume"}
Gratis su markoto.app, senza registrazione.
::
