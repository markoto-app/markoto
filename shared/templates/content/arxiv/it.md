<!-- Un articolo scientifico come preprint arXiv. Il blocco del titolo in cima a pagina 1 (Tema del documento › Copertina) riporta il titolo, “A Preprint”, gli autori con le loro affiliazioni e la data; modificali lì, non nel testo. I numeri di sezione li mette il tema: non scriverli mai a mano. -->

# Abstract

<!-- 150–250 parole in un unico paragrafo, senza citazioni bibliografiche. Una o due frasi di contesto, una sulla lacuna, una o due su ciò che hai fatto, due o tre su ciò che hai trovato (con la cifra principale), una sul perché è importante. Questa sezione viene spostata nel blocco del titolo. -->

***Parole chiave*** Prima parola chiave · Seconda parola chiave · Terza parola chiave

# Introduzione

<!-- Procedi a imbuto: dal contesto generale al problema specifico, fino al tuo contributo. Cita solo i lavori fondamentali; i dettagli vanno in Lavori correlati. Chiudi con un paragrafo che inizia con “In questo articolo …” e, se è utile, con un elenco numerato di contributi, da due a quattro. -->

# Lavori correlati

<!-- Da due a quattro temi, un paragrafo ciascuno: che cosa è stato fatto, che cosa manca, dove si colloca il tuo lavoro. Sintetizza invece di elencare (“X ha fatto A. Y ha fatto B.”). Cita con [@chiave], [@chiave, p. 12] o [@a; @b], usando le chiavi delle fonti che hai aggiunto nel pannello Riferimenti. -->

# Metodo

<!-- Abbastanza dettagli perché qualcun altro possa riprodurre il lavoro: dati, modello o procedura, ipotesi e strumenti usati. A un'equazione che richiami più avanti assegna un'etichetta come {#eq:model} dopo il $$ di chiusura; viene numerata automaticamente, e @eq:model nel testo ne stampa il numero. -->

$$
y = f(x; \theta)
$$ {#eq:model}

## Dati

<!-- Da dove provengono i dati, quanti sono, come sono stati suddivisi o campionati, che cosa è stato escluso e perché. -->

## Procedura

<!-- I passaggi del metodo, in ordine. Le osservazioni a margine vanno nelle note a piè di pagina, stampate in fondo alla loro pagina. -->

Primo passaggio.[^1]

# Esperimenti

<!-- Riporta che cosa hai trovato, non che cosa significa. I risultati stanno nelle tabelle e nelle figure; il testo vi rimanda. La didascalia di una tabella va su una riga “Table:” subito sopra; un'etichetta alla fine ({#tbl:nome}) ti permette di scrivere @tbl:nome, che stampa “Tabella 1”. Una figura è un'immagine da sola nel suo paragrafo; il suo testo alternativo diventa la didascalia. -->

## Configurazione sperimentale

<!-- Baseline, metriche, hardware e impostazioni necessarie per ripetere ogni esperimento. -->

## Risultati

@tbl:results confronta il nostro metodo con la baseline.

Table: Risultati principali. {#tbl:results}

| Metodo | Metrica A | Metrica B |
|---|--:|--:|
| Baseline | - | - |
| Il nostro metodo | - | - |

# Discussione

<!-- Ora interpreta. Riprendi il risultato principale, confrontalo con i lavori precedenti, spiega che cosa ti ha sorpreso e indica esplicitamente i limiti. -->

# Conclusioni

<!-- Uno o due paragrafi in linguaggio semplice per chi legge solo l'abstract e le conclusioni: il messaggio da ricordare e i prossimi passi. -->

# Riferimenti bibliografici {.unnumbered}

<!-- Generati dalle fonti che citi. Aggiungile nel pannello Riferimenti (icona del libro sopra la barra laterale): tramite DOI, incollando BibTeX oppure importando un file .bib o un'esportazione CSL JSON da Zotero. Scegli lì lo stile richiesto dalla sede di pubblicazione (APA, Chicago, Harvard, IEEE, Vancouver, DIN 1505-2). -->

[[bibliography]]

[^1]: Testo della nota.
