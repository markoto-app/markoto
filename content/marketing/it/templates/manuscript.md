---
title: Modello di manoscritto di romanzo in Markdown
description: Modello di manoscritto per un romanzo o una raccolta di racconti in Markdown. Frontespizio, epigrafe, capitoli su nuove pagine e stacchi di scena, in PDF.
keywords:
  - modello manoscritto romanzo
  - modello per scrivere un libro
  - formato del manoscritto
  - modello romanzo pdf
  - scrivere un romanzo in markdown
  - programma per scrivere un libro
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di manoscritto di romanzo"
updated: '2026-12-14'
reviewed: true
---

# Modello di manoscritto di romanzo in Markdown

Un manoscritto ha poche regole di formattazione che contano e molte che non contano. Questo modello segue quelle che contano: un frontespizio, capitoli che iniziano su una nuova pagina, uno stacco tra le scene e il titolo del libro in cima alle pagine. Tu scrivi la storia in semplice Markdown e il tema **Libro di narrativa** pensa al layout.

Qui sotto trovi l'inizio di un romanzo inventato. Modificalo e le pagine si aggiornano.

::try-it{theme="manuscript" height="760"}
---
source: |
  # La via del sale

  > La strada ricorda ogni piede che l'ha lasciata.
  >
  > Antico proverbio

  # La figlia del traghettatore

  Marta contò due volte le lanterne sull'altra riva prima di permettersi di credere che ne mancasse una.

  “Padre”, disse. “La luce dello stalliere è spenta.”

  Lui non alzò gli occhi dalla fune che stava riparando. “Allora lo stalliere dorme.”

  * * *

  A mezzanotte lo sapeva tutto il paese. Al mattino il traghetto era sparito.

  # Ciò che l'acqua ha tenuto

  Il fiume restituì la barca il nono giorno, vuota, con un solo cappotto piegato sul sedile.
---
::

::page-shots{caption="La prima pagina del modello di manoscritto: il frontespizio con titolo, sottotitolo e autore."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Frontespizio del modello di manoscritto con il titolo di un libro, il sottotitolo A novel e il nome di un autore.
---
::

::cta{title="Inizia il tuo manoscritto da questo modello." label="Usa questo modello" template="manuscript" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Manoscritto di romanzo selezionato: il testo e il tema Libro di narrativa insieme. Parte con un frontespizio, un'epigrafe facoltativa e due capitoli.
::

## Che cosa contiene

- **Frontespizio.** Il titolo, il sottotitolo (“Romanzo”) e l'autore, impostati in **Copertina**, nel tema del documento. Il titolo del libro compare anche in cima alle pagine.
- **Epigrafe.** Una citazione facoltativa da sola sulla sua pagina, con la fonte in un paragrafo a sé.
- **Capitoli.** Ogni capitolo è un titolo di primo livello senza numero. Il design numera i capitoli, fa iniziare ciascuno su una nuova pagina e ne compone le prime parole in maiuscoletto. Aggiungi `[[toc]]` dove il libro ha bisogno di una pagina di sommario.
- **Stacchi di scena.** Una riga con `* * *` o `---` dentro un capitolo diventa tre asterischi spaziati, e il paragrafo successivo inizia senza rientro.
- **Indicazioni.** Una breve nota sotto ogni titolo su come aprire un capitolo, come chiuderlo e come comporre i dialoghi. Sono commenti Markdown: visibili nell'editor e all'assistente IA, mai sulla pagina.

## Scrivere il libro in markoto

- **Spostare i capitoli.** Chiedi all'IA di scambiare due capitoli e li sposta ciascuno con tutte le sue scene, in un'unica modifica che puoi annullare.
- **Conteggio di parole e pagine.** La barra di stato mostra le parole del documento e, nell'anteprima, il numero di pagine.
- **Ogni stesura conservata.** Ogni modifica viene registrata e puoi ripristinare uno stato precedente. Nel piano gratuito di markoto.app la cronologia risale a 30 giorni; un'istanza self-hosted non ha limiti.
- **Un file che è tuo.** Il testo è un file Markdown che puoi scaricare quando vuoi.

## Che cosa non fa

Qui un manoscritto è un solo documento. Non c'è una cartella del manoscritto che riunisca i file dei capitoli in un unico libro, né una bacheca o degli obiettivi di scrittura. markoto produce un PDF, un file Markdown e, se vuoi, una pagina web pubblicata. Per un confronto più ampio con un programma dedicato alla scrittura di romanzi, vedi [markoto e Scrivener a confronto](/it/compare/scrivener).

## Domande

::faq{json-ld}
---
items:
  - q: Ogni capitolo inizia su una nuova pagina?
    a: Sì. Il tema Libro di narrativa fa iniziare ogni titolo di primo livello su una nuova pagina, lo numera e ne compone le prime parole in maiuscoletto.
  - q: Come indico uno stacco di scena?
    a: Metti una riga con * * * o --- tra le scene. Il tema compone tre asterischi spaziati e fa iniziare il paragrafo successivo senza rientro.
  - q: Posso tenere ogni capitolo in un file a sé?
    a: Non come un unico libro. Un manoscritto è un solo documento, con i capitoli come titoli. Puoi tenere i capitoli come documenti separati in una cartella, ma markoto non li riunisce in un unico PDF.
  - q: I beta reader possono commentare un capitolo?
    a: Sì. Chiunque abbia l'accesso in modifica al documento può commentare un passaggio, rispondere e risolvere le discussioni. Un link in sola lettura permette di leggere ma non di commentare.
---
::

::cta{title="Scrivi il libro. Alle pagine ci pensa markoto." label="Usa questo modello" template="manuscript"}
Gratis su markoto.app, senza registrazione.
::
