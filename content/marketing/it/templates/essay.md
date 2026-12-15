---
title: Modello di saggio APA in Markdown, con PDF
description: Modello di elaborato APA 7 per studenti in Markdown con frontespizio, tesi, titoli, citazioni in blocco e un elenco dei riferimenti a interlinea doppia, in PDF.
keywords:
  - modello saggio apa
  - modello apa 7
  - modello elaborato apa 7 studenti
  - frontespizio apa modello
  - scrivere un saggio in markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di saggio APA"
updated: '2026-12-14'
reviewed: true
---

# Modello di saggio APA in Markdown

Un saggio per un corso deve spesso seguire lo stile APA 7: un frontespizio con il tuo nome, il dipartimento, il corso e il docente, testo a interlinea doppia, titoli in uno stile preciso e un elenco dei riferimenti con rientro sporgente. Questo modello imposta tutto al posto tuo, così puoi dedicare il tempo all'argomentazione.

Qui sotto trovi l'inizio di un saggio scritto con il tema **Saggio accademico (APA)**. Il frontespizio nasce dal titolo del documento e dai campi della copertina; il testo inizia subito sotto.

::try-it{theme="essay" height="760"}
---
source: |
  # I libri stampati insegnano ancora meglio?

  Molti studi riportano che le persone comprendono meglio un testo stampato che un testo su schermo (Clinton, 2019). Pochi si chiedono se la differenza resista una volta che i lettori si sono abituati ai tablet. Questo saggio sostiene che il supporto conta meno delle abitudini di lettura che porta con sé.

  # Le prove sperimentali

  Delgado et al. (2018) hanno aggregato 54 studi e trovato un piccolo vantaggio per la carta, che cresceva con la lunghezza del testo.[^1] Il vantaggio spariva quando i lettori potevano prendere appunti sullo schermo.

  > Gli schermi non sono peggiori perché sono schermi. Sono peggiori perché su di essi leggiamo di corsa.
  > (Autore ipotetico, 2020, p. 12)

  # Obiezioni

  L'obiezione più forte è che la lettura di corsa non sia un'abitudine ma una risposta all'interfaccia. Se è così, un'interfaccia migliore dovrebbe colmare il divario.

  # Conclusione

  Il supporto influenza il modo in cui leggiamo, ma i lettori possono cambiare il modo in cui lo usano.

  # Riferimenti

  Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, *42*(2), 288-325.

  Delgado, P., Vargas, C., Ackerman, R., & Salmeron, L. (2018). Don't throw away your printed books. *Educational Research Review*, *25*, 23-38.

  [^1]: La dimensione dell'effetto era d = 0,21.
---
::

::page-shots{caption="La prima pagina del modello di saggio APA: il frontespizio con nome, dipartimento, corso e docente."}
---
pages:
  - src: /template-thumbs/essay.webp
    alt: Frontespizio APA con il titolo dell'elaborato, il nome di un autore, un dipartimento universitario, un corso e un docente.
---
::

::cta{title="Inizia il tuo saggio da questo modello." label="Usa questo modello" template="essay" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Saggio APA selezionato: il testo e il tema Saggio accademico (APA) insieme. Ogni sezione inizia con una breve indicazione.
::

## Che cosa contiene

- **Frontespizio.** Il titolo, il tuo nome e, nel campo dell'affiliazione, il dipartimento e l'università, il codice e il nome del corso e il docente, uno per riga. La data viene dalla copertina. Il titolo si ripete in cima a pagina 2, quindi l'introduzione non ha bisogno di un titolo.
- **Introduzione con la tesi.** L'indicazione chiede una sola frase che prenda una posizione con cui qualcuno potrebbe non essere d'accordo.
- **Punti principali.** Un titolo per ogni argomento: un'affermazione, le prove con le citazioni, e come le prove sostengono l'affermazione.
- **Obiezioni.** L'obiezione più forte, esposta con onestà, e la tua risposta.
- **Conclusione e riferimenti.** L'elenco dei riferimenti inizia su una nuova pagina, a interlinea doppia e con rientro sporgente.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Che cosa ti dà Markdown qui

- **Citazioni in blocco.** Una riga che inizia con `>` compone come blocco una citazione di 40 parole o più, senza virgolette.
- **Note a piè di pagina** con `[^1]`, stampate in fondo alla pagina.
- **Titoli** ai livelli usati da APA 7, impostati dal tema.

## Che cosa non fa

Il modello parte con citazioni nel testo, come (Autore, Anno), e un elenco dei riferimenti scritto a mano, come esempio da seguire. markoto può anche formattarli: aggiungi le tue fonti nel pannello Riferimenti, citale come `[@chiave]` e scegli APA ([citazioni, bibliografia e riferimenti incrociati](/docs/writing/citations), in inglese). Non controlla le regole APA al posto tuo. Chiedi al docente se un dettaglio del layout nel tema è diverso da ciò che il corso richiede; puoi cambiare font, margini e intestazione nel tema del documento.

## A chi serve

Agli studenti che scrivono un saggio per un corso o un breve elaborato in APA 7, in inglese, tedesco, francese, spagnolo o italiano (il modello esiste in tutte e cinque le lingue). Condividi il link per una revisione tra pari: chiunque abbia l'accesso in modifica può commentare un passaggio.

## Domande

::faq{json-ld}
---
items:
  - q: È il formato APA 7 per gli elaborati degli studenti?
    a: "Segue la struttura di un elaborato APA 7 per studenti: un frontespizio con nome, affiliazione, corso e docente, testo a interlinea doppia, titoli di livello 1 e un elenco dei riferimenti con rientro sporgente. Verifica i dettagli con le richieste del tuo docente."
  - q: markoto formatta le mie citazioni?
    a: Può farlo. Il modello parte con un elenco dei riferimenti scritto a mano, come esempio. Se aggiungi le tue fonti nel pannello Riferimenti e le citi come [@chiave], markoto formatta le citazioni e l'elenco dei riferimenti in APA.
  - q: Un compagno di corso può commentare la mia bozza?
    a: Sì. Chiunque abbia l'accesso in modifica al documento può commentare un passaggio. Condividi il link con accesso in modifica, poi risolvi le discussioni man mano che le affronti.
  - q: Posso scrivere il saggio in un'altra lingua?
    a: Sì. Il modello esiste in inglese, tedesco, francese, spagnolo e italiano; scegli la lingua del documento nella finestra del nuovo documento.
---
::

::cta{title="Un saggio APA che esce già in pagine." label="Usa questo modello" template="essay"}
Gratis su markoto.app, senza registrazione.
::
