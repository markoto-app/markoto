<!-- Un runbook di reperibilità per un servizio o una piattaforma. Il blocco del titolo riporta il titolo, i servizi coperti (sottotitolo), il team responsabile e la data; la data è su ogni pagina perché le stampe diventano presto obsolete. I numeri di sezione li mette il design, così “vedi 3.2” funziona durante una chiamata. -->

# Come usare questo runbook

<!-- Due o tre frasi: a chi si rivolge, quali servizi copre e come è strutturata una procedura (l'allarme che ti porta qui, poi i passaggi in ordine). Chiedi a chi legge di annotare man mano ciò che fa nel canale dell'incidente. -->

> [!IMPORTANT]
> Se i clienti sono coinvolti e non hai trovato la causa entro 15 minuti, dichiara un incidente e chiama l'incident commander.

## Prima del turno

<!-- Una checklist che l'ingegnere spunta al passaggio di consegne: l'accesso funziona, i token sono validi, il pager lo raggiunge, ha letto le note di consegna. Metti tra backtick il comando che dimostra ciascun punto. -->

- [ ] Riesci a raggiungere l'ambiente di produzione: `comando per verificare l'accesso`.
- [ ] Le tue credenziali sono valide per tutto il turno.
- [ ] L'app del pager è installata e hai ricevuto una chiamata di prova.
- [ ] Hai letto le note di consegna.

# Livelli di gravità

<!-- Una riga per livello, dal più grave. La definizione dal punto di vista del cliente, un esempio concreto con una soglia e ciò che il livello richiede (chi chiamare, quando aggiornare la pagina di stato). -->

| Livello | Definizione | Esempi | Risposta |
|---|---|---|---|
| SEV-1 | | | |
| SEV-2 | | | |
| SEV-3 | | | |

# Procedure

<!-- Un H2 per allarme, con lo stesso identico nome che l'allarme ha nel pager, così l'ingegnere può cercarlo. Apri con la riga in grassetto “Allarme:” (condizione e soglia), poi i passaggi numerati nell'ordine in cui eseguirli: che cosa controllare, il comando esatto, quale risultato significa che cosa e quando fare l'escalation. Metti i comandi su più righe in un blocco di codice all'interno del passaggio. Copia il blocco della procedura per ogni altro allarme. -->

## NomeAllarme

**Allarme:** Condizione e soglia che lo fanno scattare.

1. Controlla la dashboard del componente interessato.
2. Guarda la modifica più recente:
   ```bash
   command --to-run
   ```
3. Se la causa è la modifica, annullala. Altrimenti vai al passaggio 4.
4. Verifica che l'allarme rientri entro pochi minuti. In caso contrario, fai l'escalation.

<!-- Usa un avviso dove un passaggio può peggiorare la situazione: > [!WARNING] per un comando rischioso, > [!CAUTION] per qualcosa che fa perdere dati. -->

## NomeSecondoAllarme

**Allarme:** Condizione e soglia che lo fanno scattare.

1. Primo passaggio.
2. Secondo passaggio.

> [!WARNING]
> Che cosa non bisogna fare qui, e perché.

---

# Escalation

<!-- Chi chiamare quando la procedura non basta: una riga per area, un primo e un secondo contatto (ruoli, non solo nomi), gli orari che coprono e come raggiungerli (nome nel pager, voce in rubrica). -->

| Area | Primo contatto | Secondo contatto | Orari | Come |
|---|---|---|---|---|
| Incident commander | | | 24/7 | |
| | | | | |

# Dopo l'incidente

<!-- Ciò che va fatto prima di chiudere l'incidente. Limitati alle cose che di solito si dimenticano. -->

- [ ] Il canale dell'incidente contiene una cronologia con orari in UTC.
- [ ] Le modifiche temporanee sono elencate con un responsabile e una scadenza.
- [ ] È stata fissata una revisione post-incidente.
- [ ] La voce nella pagina di stato è stata chiusa.

# Riferimento rapido

<!-- Tabelle di consultazione per il cuore della notte: dove si trovano le dashboard e le pagine di stato, e i comandi usati più spesso, con i segnaposto tra parentesi angolari. -->

## Dashboard e link

| Che cosa | Dove |
|---|---|
| Panoramica del servizio | |
| Log | |

## Comandi

| Attività | Comando |
|---|---|
| Log recenti | `command <service>` |
| Rollback | `command <service>` |
