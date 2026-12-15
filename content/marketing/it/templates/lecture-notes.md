---
title: Modello di appunti di lezione in Markdown
description: Modello di appunti di lezione in Markdown con obiettivi di apprendimento, definizioni, teoremi, esempi svolti ed esercizi, in PDF. Formule in LaTeX.
keywords:
  - modello appunti di lezione
  - appunti in markdown
  - modello dispense universitarie
  - appunti di matematica pdf
  - modello dispensa markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modello di appunti di lezione"
updated: '2026-12-14'
reviewed: true
---

# Modello di appunti di lezione in Markdown

Gli appunti di lezione si leggono due volte: durante il corso, e di nuovo prima dell'esame. Servono obiettivi di apprendimento in apertura, definizioni che si ritrovano, esempi svolti ed esercizi alla fine. Questo modello contiene tutto, composto nel tema **Appunti di lezione**, con sezioni numerate e un blocco del titolo con corso, docente e data.

Qui sotto trovi una breve lezione scritta con questo modello. Modifica il Markdown e l'anteprima si aggiorna.

::try-it{theme="lecture-notes" height="760"}
---
source: |
  # Lezione 3: media e varianza

  # Obiettivi di apprendimento {.unnumbered}

  Alla fine di questa lezione saprai:

  - calcolare la media e la varianza di un insieme di dati;
  - spiegare perché nella varianza gli scarti sono al quadrato;
  - decidere quando la mediana è la sintesi migliore.

  # La media

  Media
  : La **media** di $n$ valori è la loro somma divisa per $n$.

  > [!TIP]
  > Intuizione: la media è il punto in cui un righello con dei pesi sopra resta in equilibrio.

  **Esempio 3.1.** I valori 2, 4 e 9 hanno media

  $$
  \bar{x} = \frac{2 + 4 + 9}{3} = 5.
  $$

  # La varianza

  > [!IMPORTANT]
  > **Teorema 3.2.** La varianza è la media dei quadrati degli scarti dalla media: $s^2 = \frac{1}{n}\sum_i (x_i - \bar{x})^2$.

  > [!WARNING]
  > Dividendo per $n - 1$ invece che per $n$ si ottiene la varianza campionaria. Controlla quale usa il tuo formulario.

  # Esercizi

  1. Calcola la varianza di 2, 4 e 9.
  2. Due insiemi di dati hanno la stessa media. Le loro varianze possono essere diverse?
  3. ★ Dimostra che aggiungere una costante a ogni valore non cambia la varianza.
---
::

::page-shots{caption="La prima pagina del modello di appunti di lezione, con il blocco del titolo con corso, docente e data."}
---
pages:
  - src: /template-thumbs/lecture-notes.webp
    alt: Prima pagina del modello di appunti di lezione con un blocco del titolo, gli obiettivi di apprendimento e l'inizio del primo argomento.
---
::

::cta{title="Inizia la tua prossima lezione da questo modello." label="Usa questo modello" template="lecture-notes" secondary-label="Tutti i modelli" secondary-to="/it/templates"}
Apre la finestra del nuovo documento con il modello Appunti di lezione selezionato: il testo e il tema Appunti di lezione insieme.
::

## Che cosa contiene

- **Blocco del titolo.** Corso e semestre come sottotitolo, il titolo della lezione, il docente e la data.
- **Obiettivi di apprendimento.** Da tre a cinque obiettivi, ciascuno introdotto da un verbo, così gli studenti possono verificare da soli se l'hanno raggiunto.
- **Argomenti con definizioni.** Un elenco di definizioni per i termini, un riquadro di consiglio per l'intuizione e un esempio svolto numerato per lezione (3.1, 3.2), così gli studenti possono citarlo.
- **Il risultato principale.** Un teorema in un riquadro di avviso, una dimostrazione, un'osservazione su quando si applica e un'avvertenza sull'errore più comune.
- **Riepilogo ed esercizi.** Esercizi dal più semplice al più difficile (segna quelli difficili con una stella), con i punti (a), (b), (c) come elenco annidato, poi le letture di approfondimento.

Le note grigie sotto ogni titolo sono commenti Markdown: si vedono nell'editor e le vede l'assistente IA, mai nel PDF.

## Che cosa ti dà Markdown qui

- **Formule con la sintassi LaTeX**, in linea con `$...$` e in blocco con `$$...$$`, rese con KaTeX nell'anteprima e nel PDF.
- **Riquadri di avviso** (`> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!NOTE]`) per intuizioni, teoremi ed errori tipici.
- **Diagrammi** con Mermaid, e blocchi di codice con evidenziazione della sintassi per i corsi di programmazione.
- **Sezioni numerate** dal tema, così non scrivi mai numeri che diventano sbagliati quando sposti una sezione.

## Riusalo ogni settimana

Duplica la lezione della settimana scorsa (**File › Duplica…**, con un account) per conservare il blocco del titolo e la struttura. Gli studenti possono aprire il link in sola lettura, oppure pubblichi gli appunti come pagina web: un'istantanea a un indirizzo tutto suo, che chiunque può leggere senza account. La pubblicazione è inclusa in tutti i piani.

## Che cosa non fa

Gli esercizi sono testo: markoto non ha quiz né verifica delle risposte, e nessuna modalità presentazione. Vedi [markoto per insegnanti](/it/for-teachers) per ciò che offre.

## Domande

::faq{json-ld}
---
items:
  - q: Posso scrivere formule negli appunti?
    a: Sì. Le formule in linea e in blocco con la sintassi LaTeX vengono rese con KaTeX nell'anteprima e nel PDF.
  - q: Gli studenti possono leggere gli appunti senza account?
    a: Sì. Condividi il documento in sola lettura o pubblicalo come pagina web. Chiunque abbia l'indirizzo può leggerlo senza registrarsi.
  - q: Posso numerare automaticamente teoremi ed esempi?
    a: I numeri delle sezioni vengono dal tema. Definizioni, teoremi ed esempi si numerano a mano (3.1, 3.2) in un'etichetta in grassetto a inizio riga, così possono essere citati.
  - q: Posso stampare gli appunti come dispensa?
    a: Sì. Scarica il PDF con File › Esporta › PDF. Ha le stesse pagine dell'anteprima.
---
::

::cta{title="Appunti di lezione che si stampano come una dispensa." label="Usa questo modello" template="lecture-notes"}
Gratis su markoto.app, senza registrazione.
::
