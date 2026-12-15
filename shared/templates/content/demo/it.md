# Ti diamo il benvenuto in markoto

Tu scrivi in Markdown; l'anteprima mostra la pagina che ne risulta, e il PDF è identico. Su uno schermo largo l'anteprima è a destra; sul telefono, dietro l'occhio in alto. Questa demo mostra prima le basi di Markdown, poi quello che markoto aggiunge. Modifica tutto quello che vuoi.

## Titoli

Inizia una riga con `#` per un titolo, `##` per una sezione, `###` per una sottosezione.

### Una sottosezione

## Grassetto, corsivo e altro

**Grassetto** (Cmd/Ctrl + B), *corsivo* (Cmd/Ctrl + I), ~~barrato~~ ed ==evidenziato==. Tutto il resto è nel menu **Formato**.

## Elenchi

- Un trattino apre un punto elenco
  - due spazi davanti lo annidano
- un altro punto

1. Funzionano anche i numeri
2. e continuano a contare da soli

## Cose da provare

Scrivi una `x` tra le parentesi quadre per spuntare una casella.

- [ ] **Condividilo.** Il lucchetto in alto a destra (o **Condivisione → Impostazioni di condivisione…**) decide che cosa può fare chi ha il link: “Privato: solo tu”, “Chiunque può visualizzare”, “Chiunque può modificare” o “Protetto da password”.
- [ ] **Cambia l'aspetto.** L'icona della tavolozza a destra apre il **Tema del documento**: preset, font, colori, formato pagina, intestazione e piè di pagina.
- [ ] **Modifica la copertina.** Questo documento ne ha una. Nel pannello del tema, **Copertina** imposta il layout, il sottotitolo, la data e gli autori, oppure la disattiva.
- [ ] **Lascia un commento.** Seleziona del testo e fai clic su **Aggiungi commento**. Scrivi `@markoto` in un commento e l'IA risponde nella discussione.
- [ ] **Chiedi all'IA.** Fai clic sulla barra in basso (“Chiedi a markoto…”) e prova “Trasforma l'elenco qui sopra in una tabella”. Modifica il documento come farebbe chi collabora con te, e la vedi scrivere.
- [ ] **Parla invece di scrivere.** Il microfono nella barra degli strumenti avvia la dettatura; quello nella barra dell'IA raccoglie una richiesta a voce.
- [ ] **Torna indietro nel tempo.** Il pannello **Attività** a destra elenca ogni modifica. Aprine una per vedere che cosa è cambiato, oppure scegli **Ripristina** per riportare il documento a quel punto (anche un ripristino si può annullare).
- [ ] **Esporta un PDF.** **File → Esporta → PDF**, oppure premi Cmd/Ctrl + P per stampare.
- [ ] **Dai all'IA il tuo materiale.** In un'area di lavoro, carica PDF, file Word o presentazioni in **Conoscenza**. Nei documenti di quell'area, l'IA li consulta per trovare le informazioni.

> [!NOTE]
> L'IA, `@markoto` e le aree di lavoro richiedono un account. **Accedi** in alto a destra.

## Link

[Un link](https://commonmark.org/help/) si apre in una nuova scheda. Un indirizzo scritto da solo, come https://commonmark.org, diventa un link automaticamente.

## Immagini

![Il sigillo di markoto](/markoto-logos/seal-master-light.svg){width=48}

Trascina un'immagine nell'editor, oppure incollala, per caricarla. Il testo alternativo diventa la didascalia.

## Citazioni

> Una riga che inizia con `>` è una citazione.

## Codice

Il `codice` in linea va tra backtick. I blocchi delimitati hanno l'evidenziazione della sintassi:

```python
def greet(name):
    return f"Ciao, {name}!"
```

## Tabelle

| Pulsante (in alto al centro) | Che cosa vedi |
| --- | --- |
| Modifica | Solo il Markdown |
| Vista divisa | Il Markdown e le pagine affiancati |
| Anteprima | Solo le pagine |

## Avvisi

> [!TIP]
> Sono disponibili anche `[!IMPORTANT]`, `[!WARNING]` e `[!CAUTION]`.

## Formule

In linea, come $E = mc^2$, oppure in blocco:

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

## Diagrammi

```mermaid
flowchart LR
  A[Scrivi] --> B[Condividi] --> C[Esporta]
```

## Note a piè di pagina

Aggiungi una nota a piè di pagina così.[^1]

[^1]: Nel PDF compare in fondo alla pagina.

## Interruzioni di pagina

La riga qui sotto inizia una nuova pagina.

<!-- pagebreak -->

## Note che vedi solo tu

<!-- Il testo tra questi marcatori resta nel Markdown, ma non compare mai nella pagina né nel PDF. -->

La riga qui sopra è una nota nascosta: è nel Markdown, ma non nella pagina. Utile per i promemoria.

## Tocca a te

Elimina tutto e inizia a scrivere, oppure apri un documento vuoto con **File → Nuovo documento**. Tutta la sintassi è in **Guida → Documentazione**.
