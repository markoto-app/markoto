---
title: Runbook-Vorlage für den Bereitschaftsdienst
description: Runbook-Vorlage in Markdown mit Schweregraden, einem Ablauf pro Alarm, Eskalationskontakten und Kurzreferenz. Nummerierte Abschnitte und ein PDF zum Ausdrucken.
keywords:
  - runbook vorlage
  - on-call runbook
  - runbook bereitschaftsdienst
  - incident runbook vorlage
  - runbook markdown
  - runbook template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Runbook-Vorlage"
updated: '2026-12-14'
reviewed: true
---

# Runbook-Vorlage für den Bereitschaftsdienst, in Markdown

Ein Runbook liest jemand um drei Uhr nachts, der es nicht selbst geschrieben hat. Für diese Person ist die Runbook-Vorlage gebaut: zuerst die Schweregrade, dann pro Alarm ein Ablauf, der so heisst wie der Alarm im Pager, mit den Befehlen in Codeblöcken, danach die Eskalationskontakte und eine Kurzreferenz mit Dashboards und Befehlen.

Unten siehst du ein kurzes On-Call-Runbook für einen erfundenen Dienst. Das Design nummeriert die Abschnitte, sodass „siehe 3.1“ im Call funktioniert.

::try-it{theme="runbook" height="760"}
---
source: |
  # Runbook Checkout-Dienst

  # So verwendest du dieses Runbook

  Für alle, die für den Checkout-Dienst Bereitschaft haben. Suche unter „Abläufe“ den Alarm, der dich erreicht hat, und arbeite die Schritte der Reihe nach ab.

  > [!IMPORTANT]
  > Sind Kundinnen und Kunden betroffen und hast du die Ursache nach 15 Minuten nicht gefunden, rufe einen Incident aus und alarmiere den Incident Commander.

  # Schweregrade

  | Stufe | Definition | Reaktion |
  |---|---|---|
  | SEV-1 | Kunden können nicht bezahlen | Incident Commander alarmieren |
  | SEV-2 | Zahlungen langsam oder teilweise fehlerhaft | Innerhalb einer Stunde beheben |

  # Abläufe

  ## CheckoutErrorRateHigh

  **Alarm:** Mehr als 2 % der Checkout-Requests schlagen 5 Minuten lang fehl.

  1. Prüfe im Dashboard, welche Komponente Fehler liefert.
  2. Sieh dir das letzte Deployment an:
     ```bash
     kubectl rollout history deployment/checkout
     ```
  3. Ist das Deployment die Ursache, rolle es zurück.
  4. Prüfe, ob der Alarm nach wenigen Minuten verschwindet. Wenn nicht, eskaliere.

  > [!WARNING]
  > Starte die Payment-Worker nicht neu, solange Bestellungen in Bearbeitung sind.

  # Eskalation

  | Bereich | Erster Kontakt | Zeiten |
  |---|---|---|
  | Incident Commander | Manager in Bereitschaft | 24/7 |
  | Zahlungen | Teamleitung Zahlungen | 08:00-18:00 |
---
::

::page-shots{caption="Die erste Seite der Runbook-Vorlage: der Titelblock mit Diensten, Team und Datum, dann der erste Abschnitt."}
---
pages:
  - src: /template-thumbs/runbook.webp
    alt: Erste Seite der Runbook-Vorlage mit einem Titelblock, der die abgedeckten Dienste nennt, und einem nummerierten ersten Abschnitt.
---
::

::cta{title="Starte dein Runbook mit dieser Vorlage." label="Diese Vorlage verwenden" template="runbook" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Runbook-Vorlage: Text und das Design „Bereitschafts-Runbook“ in einem. Jeder Abschnitt beginnt mit einem kurzen Hinweis.
::

## Was die Vorlage enthält

- **Titelblock.** Der Titel, die abgedeckten Dienste, das zuständige Team und das Datum. Das Datum steht auf jeder Seite, denn Ausdrucke veralten.
- **So verwendest du dieses Runbook.** Für wen es ist und wie ein Ablauf aufgebaut ist, mit einer Warnbox dazu, wann ein Incident auszurufen ist.
- **Vor deiner Schicht.** Eine Checkliste für die Übergabe: Die Zugänge funktionieren, die Zugangsdaten sind gültig, der Pager erreicht dich.
- **Schweregrade.** Eine Zeile pro Stufe mit der Definition aus Kundensicht, einem Beispiel und der Reaktion.
- **Abläufe.** Ein Abschnitt pro Alarm, genau so benannt wie der Alarm im Pager, mit der Alarmbedingung, nummerierten Schritten, Befehlen in Codeblöcken und Warnboxen dort, wo ein Schritt die Lage verschlimmern kann.
- **Eskalation, nach dem Incident und Kurzreferenz.** Wen du anrufst, was zu tun ist, bevor der Incident geschlossen wird, und Tabellen mit Dashboards und Befehlen.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: im Editor und für den KI-Assistenten sichtbar, nie auf der Seite oder im PDF.

## Warum sich die Vorlage für ein On-Call-Runbook eignet

- **Abschnittsnummern aus dem Design.** Das Design nummeriert die Abschnitte. Im Call sagst du also „Abschnitt 3.2“, und die Nummern stimmen auch dann noch, wenn du einen Abschnitt verschiebst.
- **Codeblöcke** mit Syntaxhervorhebung, für Befehle, die man kopiert.
- **Aufgabenlisten**, die sich in der Vorschau abhaken lassen.
- **Ein PDF für den Bereitschaftsdienst.** Exportiere ein PDF mit Titel und Datum auf jeder Seite, drucke es aus oder hänge es an die Bereitschaftsübergabe.
- **Mehrere Zuständige.** Jedes Team pflegt seine eigenen Abläufe im selben Dokument. Das Aktivitätsprotokoll zeigt, wer einen Schritt wann geändert hat, und ein früherer Stand lässt sich wiederherstellen.

## Fragen

::faq{json-ld}
---
items:
  - q: Sind die Abschnitte nummeriert?
    a: Ja. Das Design Bereitschafts-Runbook nummeriert die Abschnitte, damit man im Call „siehe 3.2“ sagen kann. Die Nummern tippst du nie selbst.
  - q: Kann ich Befehle ins Runbook schreiben?
    a: Ja. Verwende Codeblöcke, auf Wunsch mit einer Sprache für die Syntaxhervorhebung. Mehrzeilige Befehle bleiben zusammen.
  - q: Lässt es sich mit unserem Pager oder Monitoring verbinden?
    a: Nein. markoto hat keine Anbindung an Pager- oder Monitoring-Werkzeuge. Benenne jeden Ablauf genau so wie den Alarm, damit man danach suchen kann.
  - q: Können mehrere Teams ein Runbook bearbeiten?
    a: Ja. Alle, die das Dokument bearbeiten dürfen, schreiben gleichzeitig und kommentieren einzelne Schritte, und das Aktivitätsprotokoll hält fest, wer was geändert hat.
---
::

::cta{title="Ein Runbook, das auch um 3 Uhr nachts verständlich ist." label="Diese Vorlage verwenden" template="runbook"}
Kostenlos auf markoto.app, ohne Registrierung.
::
