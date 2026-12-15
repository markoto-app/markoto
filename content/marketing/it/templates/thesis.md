---
title: Modello di tesi di laurea in Markdown, con PDF
description: Modello di tesi di laurea in Markdown con frontespizio, abstract, sommario, un capitolo per pagina, tabelle e figure numerate, note e appendice, in PDF.
keywords:
  - modello tesi di laurea
  - modello tesi markdown
  - modello tesi triennale
  - modello tesi magistrale pdf
  - scrivere la tesi in markdown
  - alternativa a latex per la tesi
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di tesi"
updated: '2026-12-14'
reviewed: true
---

# Modello di tesi di laurea in Markdown

Una tesi è lunga, ha una struttura fissa e si legge su carta o in PDF. Questo modello ti dà la struttura: frontespizio, abstract, ringraziamenti, sommario, poi i capitoli dall'introduzione alle conclusioni, una bibliografia e un'appendice. Tu scrivi Markdown; il tema **Tesi** mette ogni capitolo su una nuova pagina sotto “Capitolo 1”, “Capitolo 2” e così via, e numera tabelle e figure all'interno del capitolo.

Qui sotto trovi l'inizio di una breve tesi di laurea magistrale scritta con questo modello. Modificala e guarda le pagine cambiare.

::try-it{theme="thesis" height="760"}
---
source: |
  # Velocità di lettura su carta e su schermo

  # Abstract

  Abbiamo confrontato la velocità di lettura e il ricordo in 120 studenti che hanno letto gli stessi testi su carta e su tablet. La velocità non è risultata diversa, ma il ricordo dei dettagli è stato inferiore del 9% su schermo.

  <!-- pagebreak -->

  [[toc]]

  # Introduzione

  ## Domande di ricerca

  1. Il supporto cambia la velocità con cui si legge?
  2. Cambia ciò che si ricorda?

  # Metodo

  Ogni partecipante ha letto quattro testi, due per supporto. Il ricordo è la quota di risposte corrette, e riportiamo la dimensione dell'effetto come

  $$
  d = \frac{\bar{x}_{\text{carta}} - \bar{x}_{\text{schermo}}}{s_{\text{pooled}}} \tag{1}
  $$

  # Risultati

  Table: Velocità di lettura e ricordo per supporto.

  | Misura | Carta | Schermo |
  |---|--:|--:|
  | Parole al minuto | 238 | 241 |
  | Ricordo (%) | 71 | 62 |

  # Conclusioni

  Il supporto ha cambiato ciò che i lettori ricordavano, non la velocità con cui leggevano.[^1]

  [^1]: Tutti i testi erano espositivi; i testi narrativi potrebbero comportarsi diversamente.
---
::

::page-shots{caption="La prima pagina del modello di tesi: il frontespizio, con sottotitolo, autore e ateneo presi dai campi della copertina."}
---
pages:
  - src: /template-thumbs/thesis.webp
    alt: Frontespizio del modello di tesi con il titolo, il tipo di tesi, il nome di un autore e un ateneo.
---
::

::cta{title="Inizia la tua tesi da questo modello." label="Usa questo modello" template="thesis" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Tesi selezionato: il testo e il tema Tesi insieme. Ogni sezione inizia con una breve indicazione su che cosa va scritto lì.
::

## Che cosa contiene

- **Frontespizio.** Titolo, tipo di tesi e dipartimento come sottotitolo, il tuo nome, il tuo ateneo e la data. Li compili in **Copertina**, nel tema del documento.
- **Abstract e ringraziamenti.** L'indicazione per l'abstract chiede al massimo una pagina, scritta per ultima. I titoli contrassegnati con `{.unnumbered}` restano fuori dalla numerazione dei capitoli.
- **Sommario.** `[[toc]]` elenca capitoli e sezioni con i numeri di pagina.
- **Capitoli.** Introduzione con domande di ricerca, contributi e struttura; quadro teorico e lavori correlati; metodo; risultati; discussione con i limiti; conclusioni. Ogni titolo di primo livello è un capitolo e inizia su una nuova pagina.
- **Bibliografia e appendice.** `[[bibliography]]` elenca le fonti che citi, nello stile che scegli; il materiale di supporto viene dopo.

Le indicazioni sotto i titoli sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina né nel PDF.

## Che cosa ti dà Markdown qui

- **Tabelle e figure numerate.** Una riga `Table:` sopra una tabella è la sua didascalia; un'immagine da sola nel suo paragrafo prende come didascalia il testo alternativo. La numerazione procede all'interno del capitolo.
- **Equazioni numerate.** Formule in blocco con la sintassi LaTeX, con `\tag{1}` per un numero a cui puoi fare riferimento.
- **Note a piè di pagina** stampate in fondo alla pagina a cui appartengono.
- **Definizioni e abbreviazioni.** Un elenco di definizioni per i termini, e una riga come `*[ABC]: Nome completo` per spiegare un'abbreviazione al passaggio del mouse.
- **Diagrammi.** Mermaid per diagrammi di flusso e linee del tempo.
- **Cronologia delle versioni.** Ogni modifica viene registrata. Puoi vedere che cosa è cambiato e ripristinare uno stato precedente; nel piano gratuito di markoto.app la cronologia risale a 30 giorni, su un'istanza self-hosted non ha limiti.

## Che cosa non fa

Le citazioni sono disponibili in sei stili inclusi (APA, Chicago autore-data, Harvard, IEEE, Vancouver, DIN 1505-2). Altri stili CSL non sono disponibili, e non c'è sincronizzazione in tempo reale con un gestore di riferimenti: importi un'esportazione BibTeX o CSL JSON. Non c'è nemmeno un modello specifico per i singoli atenei, solo questo layout generale di tesi, che puoi adattare nel tema (font, margini, intestazione, piè di pagina, copertina). Se la tua università richiede la propria classe LaTeX o il proprio modello Word, usa quello. Vedi [markoto e Overleaf a confronto](/it/compare/overleaf).

## A chi serve

A chi scrive una tesi di laurea triennale o magistrale, oppure una tesi di dottorato in un ateneo che accetta un PDF con layout libero. Il tuo relatore può aprire lo stesso documento e commentare un passaggio, e puoi inviare il PDF alla commissione.

## Domande

::faq{json-ld}
---
items:
  - q: Ogni capitolo inizia su una nuova pagina?
    a: Sì. Il tema Tesi fa iniziare ogni titolo di primo livello su una nuova pagina e lo etichetta “Capitolo 1”, “Capitolo 2” e così via. I titoli contrassegnati con {.unnumbered}, come l'abstract e la bibliografia, non vengono numerati.
  - q: Posso scrivere la bibliografia con BibTeX?
    a: Sì. Aggiungi le tue fonti nel pannello Riferimenti tramite DOI, incollando BibTeX o importando un'esportazione .bib o CSL JSON da Zotero, e citale come [@chiave]. La bibliografia viene generata nello stile che scegli.
  - q: Il mio relatore può commentare la bozza?
    a: Sì. Chiunque abbia l'accesso in modifica al documento può commentare un passaggio, rispondere e risolvere le discussioni. Condividi il link con accesso in modifica, oppure invita il relatore in un'area di lavoro.
  - q: Posso cambiare il layout per rispettare le regole del mio dipartimento?
    a: In larga misura. Font, margini, intestazione, piè di pagina e frontespizio si impostano nel tema del documento, e il CSS personalizzato è disponibile dove il tuo piano lo include. La classe LaTeX di un'università non può essere riprodotta.
---
::

::cta{title="Una tesi con pagine vere, scritta in Markdown." label="Usa questo modello" template="thesis"}
Gratis su markoto.app, senza registrazione.
::
