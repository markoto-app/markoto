---
title: Programma per scrivere un libro, nel browser
description: Scrivi il tuo romanzo in Markdown nel browser. Capitoli su una nuova pagina, commenti dei lettori, PDF uguale all'anteprima e IA solo quando la chiedi.
keywords:
  - programma per scrivere un libro
  - programma per scrivere romanzi
  - scrivere un romanzo online
  - software per scrittori
  - programma per manoscritti
  - condividere un manoscritto con i beta reader
# Menu label once reviewed (group + order come from the English page).
navLabel: "Scrivere un romanzo"
updated: '2026-12-14'
reviewed: true
---

# Un programma per scrivere un libro che funziona nel browser

Scrivi il libro come testo semplice, in Markdown. markoto lo impagina come un manoscritto mentre scrivi, permette ai lettori di commentare i passaggi a cui si riferiscono e ti dà un PDF uguale all'anteprima. Se vuoi un aiuto, un assistente IA può asciugare un paragrafo o rispondere a una domanda sui tuoi appunti. Lo fa quando glielo chiedi, e ogni modifica che fa può essere annullata.

::tour-clip{scene="write"}
::

## Un manoscritto, non una pagina web

Il modello **Manoscritto di romanzo** compone il libro come si compone un manoscritto: un frontespizio con il titolo e il tuo nome, un'epigrafe facoltativa da sola sulla sua pagina, e capitoli che iniziano ciascuno su una nuova pagina, numerati dal layout. Un capitolo è un titolo, quindi non c'è nulla da rinumerare quando ne sposti uno. Uno stacco di scena è una riga con `* * *`; il layout lo compone come tre asterischi spaziati e fa iniziare il paragrafo successivo senza rientro.

::page-shots{caption="Il frontespizio del modello di manoscritto."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Frontespizio del modello di manoscritto con il titolo del libro, il sottotitolo A novel e il nome di un autore.
---
::

La barra di stato mostra il conteggio delle parole mentre scrivi e, nell'anteprima, il numero di pagine. Font, margini e intestazione si impostano nel tema del documento, se vuoi un aspetto diverso. I dettagli: il [modello di manoscritto di romanzo](/it/templates/manuscript).

::cta{title="Inizia un manoscritto." label="Usa questo modello" template="manuscript" secondary-label="Leggi la documentazione" secondary-to="/docs/getting-started/templates"}
Apre la finestra del nuovo documento con il modello Manoscritto di romanzo selezionato. Gratis su markoto.app, senza registrazione.
::

## Condividi i capitoli e raccogli i commenti

Invia il link e i tuoi lettori vedono il documento nel browser: niente da installare, nessun account per leggere. I lettori commentano un passaggio, tu rispondi, e quando la questione è chiusa risolvi la discussione. I commenti restano legati alle loro parole mentre riscrivi ciò che sta intorno.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un commento arriva sul passaggio a cui si riferisce, con una sottolineatura gialla.
  - Una risposta compare sotto non appena viene inviata.
---
::

Alcune cose da sapere prima di inviare il link:

- **Per commentare serve l'accesso in modifica.** Un link in sola lettura permette di leggere ma non di commentare. Un link con accesso in modifica permette di commentare e anche di cambiare il testo; la cronologia ti fa vedere ogni modifica e ripristinare uno stato precedente.
- **Una password** può proteggere il link, così solo le persone a cui la dai possono aprire il documento.
- **Per leggere non serve un account.** Anche i lettori che vogliono commentare aprono semplicemente il link nel browser.

## Un PDF uguale all'anteprima

**File › Esporta › PDF** scarica le pagine che hai visto nell'anteprima, con il frontespizio, i capitoli su nuove pagine e l'intestazione. Invialo a un lettore che preferisce la carta, oppure stampalo. Il PDF viene generato sul nostro server dal documento salvato, quindi la prima volta richiede qualche secondo.

::flow-strip{id="polished-pdf" frames="07" caption="Un PDF scaricato: la copertina e la prima pagina di testo, come apparivano nell'anteprima."}
::

## L'IA come editor, non come ghostwriter

L'assistente sta in una barra del prompt in fondo al documento. Lavora sul tuo testo quando glielo chiedi, nei punti che gli indichi.

- **Riscrivere un passaggio.** Seleziona un paragrafo e di' che cosa vuoi: più breve, più pacato, con meno ripetizioni. La selezione viene sostituita sul posto, e i paragrafi intorno non vengono toccati.
- **Chiedere un parere su un passaggio in un commento.** Menziona `@markoto` in un commento su una frase e risponde nella discussione: questo paragrafo suona come il personaggio del capitolo 2? Che cosa dà per scontato questa frase?
- **Cambiare molti capitoli in una volta.** Traduci i capitoli da 2 a 5, oppure cambia il registro in tutto il testo. Prova la modifica su un campione, ti dice quante sezioni toccherà e quanto tempo serve, poi le elabora una dopo l'altra mentre tu continui a scrivere. Puoi interrompere, e annullare l'intera operazione.
- **Controllare ogni modifica.** Ogni modifica dell'IA compare nella scheda Attività con le differenze e un pulsante Ripristina.

::flow-strip{id="rewrite-a-selection-with-the-ai" frames="07" caption="Il paragrafo prolisso ora è una sola frase breve, sul posto."}
::

L'IA non scrive da sola un libro partendo da un prompt e non modifica mai nulla se non glielo chiedi. Usala poco o tanto, come preferisci; la chat può anche funzionare con il tuo provider IA (Impostazioni › Provider IA), e senza alcuna IA l'editor funziona allo stesso modo.

## Un aiuto per la ricerca

Appunti, interviste, una fonte storica: caricali nella scheda **Conoscenza** di un'area di lavoro (PDF, Word, presentazioni, fogli di calcolo, HTML, Markdown e testo semplice). markoto li legge e li indicizza per significato e per parole esatte. Quando fai all'IA una domanda su di essi, cerca prima nei tuoi file e risponde in base a ciò che trova, invece di partire dal nulla.

::flow-strip{id="knowledge-grounded-ai" frames="20" caption="L'IA risponde a partire da un file caricato e cita i fatti che solo quel file contiene."}
::

Può anche cercare sul web e leggere una pagina che le indichi con un link, e dice da dove viene la risposta. Lo spazio per i file di conoscenza nel piano gratuito di markoto.app è piccolo, una manciata di file; su un'istanza self-hosted è grande quanto lo imposta il gestore.

## Conserva ogni stesura

Ogni modifica viene registrata, chiunque l'abbia fatta. Riporta il libro a com'era ieri, oppure guarda che cosa ha cambiato un lettore. Nel piano gratuito di markoto.app la cronologia risale a 30 giorni; un'istanza self-hosted non ha limiti. Il testo è un file Markdown che puoi scaricare in qualsiasi momento, e puoi importare un manoscritto che hai già in Word (File › Importa…).

## Dove si ferma

- **Un manoscritto è un solo documento.** I capitoli sono i suoi titoli. Puoi tenere le stesure dei capitoli come documenti separati in una cartella, ma markoto non li riunisce in un unico libro.
- **Niente bacheca, raccoglitore o obiettivi di scrittura.** Non ci sono schede, né una cartella di ricerca accanto alla stesura, né un obiettivo giornaliero di parole. La barra di stato conta le parole.
- **Il risultato è un PDF, un file Markdown o una pagina web pubblicata.** Per un libro impaginato per la stampa ti servirà uno strumento di impaginazione, una volta finita la scrittura.
- **Per le immagini serve un account.** Senza account non puoi caricare immagini in un documento.

Vedi [markoto e Scrivener a confronto](/it/compare/scrivener) per un confronto più ampio.

## Privato per impostazione predefinita, ospitato nell'UE

Con un account, i tuoi documenti sono privati finché non li condividi. markoto.app è ospitato nell'UE e gestito da un'azienda svizzera; i documenti sono conservati in Francia. L'IA usa provider con sede nell'UE e non invia loro nulla se non usi una funzione IA. I dettagli sono nella [pagina sull'hosting nell'UE](/it/eu-markdown-editor).

## Domande

::faq{json-ld}
---
items:
  - q: Posso scrivere un intero romanzo in markoto?
    a: Sì. Un manoscritto è un unico documento Markdown con i capitoli come titoli, impaginato come un manoscritto, con un frontespizio e capitoli che iniziano su nuove pagine. Ogni modifica resta nella cronologia.
  - q: I beta reader possono commentare i miei capitoli?
    a: Sì. Chiunque abbia l'accesso in modifica al documento può commentare un passaggio, rispondere e risolvere le discussioni. Un link in sola lettura non permette di commentare. Poiché l'accesso in modifica permette anche di cambiare il testo, la cronologia ti fa vedere e annullare ciò che è stato cambiato.
  - q: L'IA scriverà il mio libro?
    a: "Solo se le chiedi di scrivere qualcosa. Lavora sul tuo testo quando le dai un prompt o la menzioni in un commento: riscrivere un paragrafo, rispondere a una domanda su un passaggio, tradurre dei capitoli. Ogni modifica viene registrata e può essere annullata, e puoi usare markoto senza alcuna IA."
  - q: Posso caricare il mio materiale di ricerca e fare domande su di esso?
    a: Sì, in un'area di lavoro. Carica i file nella scheda Conoscenza e l'IA risponde in base a quelli quando fai una domanda. Il piano gratuito di markoto.app consente alcuni file; un'istanza self-hosted ne consente di più.
  - q: Posso portare il mio manoscritto fuori da markoto?
    a: Sì. Scarica il testo come file Markdown in qualsiasi momento, oppure esporta il PDF impaginato.
  - q: Dove viene conservato il mio manoscritto?
    a: markoto.app è ospitato nell'UE, con i documenti conservati in Francia, ed è gestito da un'azienda svizzera. Puoi anche installare markoto sul tuo server.
---
::

::cta{title="Scrivi il libro. Alle pagine ci pensa markoto." secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Gratis su markoto.app, senza registrazione per iniziare.
::
