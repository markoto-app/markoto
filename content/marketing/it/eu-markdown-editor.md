---
title: Un editor Markdown ospitato nell'UE
description: markoto.app conserva i documenti in Francia, usa provider IA con sede nell'UE e solo cookie essenziali. Chi lo gestisce, quali provider usa e il self-hosting.
keywords:
  - editor markdown gdpr
  - editor markdown ospitato nell'ue
  - editor markdown europa
  - alternative europee
  - sovranità digitale
  - alternativa europea a google docs
  - editor collaborativo gdpr
# Menu label once reviewed (group + order come from the English page).
navLabel: "Ospitato nell'UE"
updated: '2026-12-15'
reviewed: true
---

# Un editor Markdown ospitato nell'UE

markoto è un editor Markdown collaborativo gestito da un'azienda svizzera. Su markoto.app i tuoi documenti, le immagini e i backup sono conservati nell'UE (Francia), e le funzioni IA usano provider con sede nell'UE. Se cerchi alternative europee per una questione di sovranità digitale, questa pagina spiega dove vanno i dati e che cosa non dichiariamo, così puoi verificarlo rispetto ai tuoi requisiti. Il testo vincolante è l'[informativa sulla privacy](/legal/privacy) (fa fede la versione inglese); dove questa pagina e l'informativa differiscono, vale l'informativa.

## Chi lo gestisce

markoto.app è gestito da **LatentSpace Labs GmbH**, con sede a Zurigo, in Svizzera. L'informativa sulla privacy è scritta sia per la Legge federale svizzera sulla protezione dei dati (LPD) sia per il GDPR dell'UE. La Svizzera e l'UE si riconoscono reciprocamente un livello adeguato di protezione dei dati, quindi i dati possono passare dall'una all'altra senza garanzie aggiuntive.

## Dove sono conservati i tuoi dati

- **Documenti, commenti, cronologia e dati dell'account**: PostgreSQL gestito di OVHcloud, in Francia.
- **Immagini e backup giornalieri del database**: OVHcloud Object Storage, in Francia. I backup sono cifrati e conservati per circa 30 giorni.
- **File di conoscenza** che carichi in un'area di lavoro: vengono convertiti in testo sui nostri server, poi il file originale viene eliminato. Restano solo il testo e il suo indice di ricerca.

## Chi altro riceve dati

Questi sono i fornitori di servizi (sub-responsabili del trattamento) che markoto.app usa oggi, tratti dallo stesso elenco della [pagina dei sub-responsabili](/legal/sub-processors):

::sub-processors
::

In breve: lo spazio di archiviazione e tutti i provider IA si trovano nell'UE. I fornitori con sede negli Stati Uniti servono per compiti circoscritti:

- **Google e GitHub** solo se scegli di accedere con uno di loro. markoto legge il tuo nome, l'indirizzo email verificato e l'ID dell'account, e nient'altro da quegli account.
- **Resend** recapita le poche email che markoto invia (per esempio gli inviti e le conferme di eliminazione dell'account).
- **Stripe** gestisce i piani a pagamento: conserva le registrazioni degli abbonamenti e dei pagamenti, e per l'acquisto in sé il venditore è Link (una società del gruppo Stripe). markoto non vede i dati della tua carta.
- **Google Ads** riceve l'identificatore del clic sull'annuncio descritto più sotto, in “Nessun cookie di tracciamento”, solo se la misurazione delle conversioni pubblicitarie è attiva.
- **Sentry** riceve le segnalazioni di errore. Sono conservate nella regione UE di Sentry (Francoforte); l'azienda statunitense può accedervi per l'assistenza e la gestione del servizio.

Questi trasferimenti si basano sull'EU-U.S. Data Privacy Framework e sullo Swiss-U.S. Data Privacy Framework, con le clausole contrattuali tipo come alternativa, come descrive l'informativa sulla privacy.

## Funzioni IA

L'assistente di scrittura, l'input vocale, la ricerca web, la lettura di pagine web e la generazione di immagini passano tutti dal gateway IA di markoto verso provider con sede nell'UE: Mistral AI (Francia; data center nell'UE e nei paesi EFTA) per il testo, la voce e la ricerca nella base di conoscenza, Staan (Francia) per la ricerca web e la lettura di pagine web, e Black Forest Labs per le immagini (regione vincolata all'UE).

- **Nulla viene inviato a un provider IA se non usi una funzione IA.** Per l'IA serve un account; i visitatori anonimi non possono usarla.
- **Nessun addestramento sui tuoi contenuti.** markoto non addestra modelli. Staan dichiara di non addestrare modelli sui dati delle richieste; con Mistral AI e Black Forest Labs, markoto ha disattivato l'uso dei dati per l'addestramento.
- **Il tuo provider è una tua scelta.** Se colleghi il tuo provider IA in Impostazioni › Provider IA, le tue richieste IA vanno a quel provider, alle condizioni del contratto che hai stipulato tu. In quel caso non è un sub-responsabile del trattamento di markoto, e il luogo in cui tratta i dati dipende dal provider che scegli.
- **Prompt e chiamate di strumenti** sono conservati per 90 giorni per le verifiche sugli abusi, poi eliminati.

::flow-strip{id="use-your-own-ai-provider" frames="06" caption="Impostazioni › Provider IA: l'assistente di scrittura collegato a un provider scelto da te."}
::

## Nessun cookie di tracciamento

markoto.app usa solo la memorizzazione strettamente necessaria al funzionamento del servizio: la sessione di accesso, la tua lingua e alcune chiavi per i documenti anonimi. Le visite alle pagine pubbliche, come questa, sono contate con uno strumento di statistiche che gestiamo noi stessi, senza cookie e senza memorizzare nulla sul tuo dispositivo; i documenti non vengono mai contati. Non ci sono registrazioni delle sessioni, né pubblicità nel prodotto, né tracciamento tra siti, quindi non c'è alcun banner dei cookie. Se il gestore ha attivato la misurazione delle conversioni pubblicitarie per gli annunci Google di markoto, una visita che arriva da uno di quegli annunci e poi si registra o crea un primo documento viene annotata sul nostro server con l'identificatore del clic sull'annuncio e trasmessa a Google Ads (senza nome, indirizzo email o indirizzo IP) per 90 giorni al massimo; questo si fonda sul nostro legittimo interesse e non sul consenso, non viene caricato alcuno script o cookie di Google, nulla viene memorizzato sul tuo dispositivo, e i browser che inviano Global Privacy Control o Do Not Track sono esclusi. La misurazione è disattivata, a meno che il gestore non la attivi. L'informativa sulla privacy elenca ogni cookie e ogni chiave di memorizzazione e spiega le statistiche e la misurazione pubblicitaria.

I documenti non vengono indicizzati dai motori di ricerca: ogni pagina di documento invia un'istruzione `noindex`. Un link può comunque essere inoltrato, quindi considera pubblico un link condiviso.

## Per scuole, team e aziende

- **Accordo sul trattamento dei dati.** Quando crei un'area di lavoro, markoto agisce come tuo responsabile del trattamento per i contenuti che il tuo team vi inserisce, in base all'[Accordo sul trattamento dei dati (DPA)](/legal/dpa). Lo accetti quando crei la tua prima area di lavoro.
- **Esportazione.** Dal tuo profilo puoi scaricare un file ZIP con tutto ciò che markoto conserva su di te (documenti in Markdown, commenti, impostazioni, registri).
- **Eliminazione.** L'eliminazione di un account ha effetto dopo un periodo di ripensamento di 30 giorni, durante il quale puoi annullarla. Poi vengono eliminati i documenti, le aree di lavoro di cui sei l'unico membro e i dati relativi all'IA, e i tuoi commenti sui documenti di altre persone vengono resi anonimi.
- **I nuovi sub-responsabili del trattamento** vengono annunciati ai proprietari delle aree di lavoro con almeno 30 giorni di anticipo.

::flow-strip{id="data-export" frames="06" caption="L'esportazione dei dati nella pagina del profilo: l'archivio è pronto da scaricare."}
::

## Che cosa markoto non dichiara

- **Nessuna certificazione.** Non esiste un “certificato GDPR” per un prodotto, e markoto non ha certificazioni di sicurezza proprie (né ISO 27001 né SOC 2). Il fornitore dello spazio di archiviazione pubblica le proprie certificazioni.
- **Nessuna crittografia end-to-end.** I server di markoto possono leggere i tuoi documenti; devono farlo per impaginare, generare i PDF ed eseguire l'IA. I dati sono cifrati in transito e a riposo. Se il server non deve poter leggere i tuoi contenuti, usa uno strumento con crittografia end-to-end.
- **Non è un parere legale.** Stabilire se markoto soddisfa gli obblighi della tua organizzazione spetta a te o al tuo responsabile della protezione dei dati. L'informativa sulla privacy, il DPA e l'elenco dei sub-responsabili del trattamento esistono per rendere possibile questa verifica.

## Controllo completo: installalo sui tuoi server

Se i tuoi dati non devono lasciare la tua infrastruttura, [installa markoto in self-hosting](/it/self-hosted-markdown-editor). Un'istanza self-hosted esegue lo stesso codice di markoto.app con Docker Compose sul tuo server, con l'accesso tramite il tuo provider di identità (OpenID Connect) e l'IA solo sui provider che configuri, compresi i modelli locali. L'anteprima e l'esportazione in PDF non caricano nulla da terze parti, quindi un'istanza funziona anche su una rete isolata. Sulla tua istanza sei tu il gestore e il titolare del trattamento; i fornitori di markoto.app non sono coinvolti.

## Domande

::faq{json-ld}
---
items:
  - q: Dove sono conservati i miei documenti?
    a: Su markoto.app, presso OVHcloud in Francia, in un database PostgreSQL gestito. Le immagini e i backup giornalieri cifrati sono in OVHcloud Object Storage, sempre in Francia.
  - q: markoto è conforme al GDPR?
    a: markoto.app è gestito in modo da rispettare il GDPR e la LPD svizzera, e l'informativa sulla privacy spiega come. Non esiste una certificazione GDPR ufficiale per i prodotti, quindi markoto non ne dichiara alcuna. Confronta l'informativa sulla privacy, l'accordo sul trattamento dei dati e l'elenco dei sub-responsabili del trattamento con i tuoi requisiti.
  - q: Le aziende statunitensi ricevono i miei documenti?
    a: No. I documenti sono conservati nell'UE e i provider IA hanno sede nell'UE. I fornitori con sede negli Stati Uniti gestiscono l'accesso con Google o GitHub (se lo scegli), i pagamenti e le registrazioni degli abbonamenti per i piani a pagamento (Stripe, con Link come venditore), le email di servizio e le segnalazioni di errore.
  - q: markoto usa i miei documenti per addestrare l'IA?
    a: No. markoto non addestra modelli e ha disattivato l'addestramento presso i provider IA che offrono questa opzione.
  - q: Esiste un accordo sul trattamento dei dati?
    a: Sì, per i proprietari delle aree di lavoro. markoto agisce come responsabile del trattamento per i contenuti della tua area di lavoro in base al suo Accordo sul trattamento dei dati (DPA), che accetti quando crei un'area di lavoro.
  - q: markoto usa la crittografia end-to-end?
    a: No. Il server deve leggere i documenti per generare le pagine e i PDF. I dati sono cifrati in transito e a riposo.
  - q: Posso installare markoto sui miei server?
    a: Sì. markoto ha il codice sorgente disponibile (source-available) e si installa sul tuo server Linux con Docker Compose. In quel caso nessun dato va a markoto.app.
---
::

::cta{title="Scrivi in un editor ospitato nell'UE." secondary-label="Leggi l'informativa sulla privacy" secondary-to="/legal/privacy"}
Gratis su markoto.app, senza registrazione per iniziare un documento.
::
