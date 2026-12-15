<!-- Un documento di design o RFC: una sola modifica proposta, scritta in modo che i revisori possano approvare o obiettare sezione per sezione. Il blocco del titolo riporta il titolo, il team e il tipo di documento (sottotitolo) e la data. La tabella qui sotto è l'intestazione del documento: lascia lo Stato nella prima riga (Bozza, In revisione, Accettato, Rifiutato, Sostituito) e aggiornalo man mano che la decisione avanza. -->

| | |
|---|---|
| **Stato** | Bozza |
| **Autori** | Nome |
| **Revisori** | Nome (team) |
| **Creato il** | AAAA-MM-GG |
| **Ultimo aggiornamento** | AAAA-MM-GG |
| **Issue di riferimento** | - |
| **Decisione entro il** | AAAA-MM-GG |

# Sintesi

<!-- Un paragrafo per chi non leggerà altro: il problema in una frase, che cosa proponi e quanto costa. {{description}} -->

# Motivazione

<!-- La situazione attuale e perché non basta: che cosa si rompe, con quale frequenza, per chi, con le prove (un incidente, una misurazione, un carico sull'assistenza). Indica i vincoli che qualsiasi soluzione deve rispettare. Un H2 può raccontare l'incidente o l'esempio che ha reso urgente la questione. Una nota a piè di pagina ([^1]) tiene una fonte o un'osservazione a margine fuori dall'argomentazione. -->

# Obiettivi

<!-- Da tre a cinque risultati, ciascuno verificabile dopo il rilascio (un numero, un tempo, una proprietà). Evita gli obiettivi che in realtà sono soluzioni. -->

- Primo obiettivo, con un valore misurabile.
- Secondo obiettivo.

## Non obiettivi

<!-- Ciò che questa proposta deliberatamente non fa, così che i revisori non ne discutano. Indica dove potrebbe essere affrontato in seguito. -->

- Primo non obiettivo.

# Proposta

## Panoramica

<!-- Il design in due o tre paragrafi e, se è utile, un piccolo diagramma dei componenti e di come dati o richieste passano dall'uno all'altro. Sostituisci il diagramma segnaposto oppure eliminalo. -->

```mermaid
flowchart LR
  A[Client] --> B[Servizio]
  B --> C[(Archivio)]
```

## Progettazione di dettaglio

<!-- Un H2 per ogni parte del design (modello dei dati, API, migrazione, gestione degli errori). Mostra interfacce, schemi o query in blocchi di codice. Spiega che cosa succede quando ciascuna parte fallisce. -->

# Alternative considerate

<!-- Tutte le opzioni serie, compresa quella di non fare nulla, confrontate sui criteri che decidono la scelta. Lascia vuota la cella in alto a sinistra, così la prima colonna si legge come etichette di riga; metti in grassetto l'opzione proposta nella sua cella di intestazione. Poi un breve paragrafo per ogni opzione scartata, con il motivo. -->

| | A: Opzione | **B: Opzione (proposta)** | C: Non fare nulla |
|---|---|---|---|
| Impegno | | | |
| Rischio | | | |
| Costo | | | |

# Decisioni

<!-- Le decisioni che questo documento chiede ai revisori di accettare, un paragrafo ciascuna, aperto da un'etichetta in grassetto (D1., D2. …) a cui i commenti possono fare riferimento. -->

**D1.** Prima decisione.

**D2.** Seconda decisione.

# Piano di rilascio

<!-- Le fasi in ordine, ciascuna con il suo ambito e il criterio che deve essere soddisfatto prima che inizi la successiva. Indica come si esegue il rollback di ciascuna fase. -->

| Fase | Ambito | Criterio di uscita |
|---|---|---|
| 1 | | |
| 2 | | |

# Rischi

<!-- Che cosa potrebbe andare storto dopo il rilascio della modifica, con quale probabilità e gravità, e che cosa riduce il rischio. -->

| Rischio | Probabilità | Impatto | Mitigazione |
|---|---|---|---|
| | Bassa | Alto | |

# Questioni aperte

<!-- Le domande a cui bisogna rispondere prima della decisione, ciascuna con un responsabile. Spuntale e scrivi la risposta sulla stessa riga quando sono risolte. -->

- [ ] Prima domanda? (Responsabile: Nome)
- [ ] Seconda domanda? (Responsabile: Nome)
