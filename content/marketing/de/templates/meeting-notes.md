---
title: Protokollvorlage in Markdown, als PDF
description: Protokollvorlage in Markdown mit Agenda, Entscheidungen, Aufgaben mit Verantwortlichen und offenen Fragen. Gemeinsam live schreiben, als PDF teilen.
keywords:
  - protokoll vorlage
  - besprechungsprotokoll vorlage
  - sitzungsprotokoll vorlage
  - meeting protokoll vorlage
  - protokoll schreiben
  - markdown meeting notes template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Protokollvorlage"
updated: '2026-12-15'
reviewed: true
---

# Protokollvorlage in Markdown

Ein gutes Besprechungsprotokoll beantwortet eine Woche später drei Fragen: Was wurde beschlossen, wer erledigt was bis wann, und was ist noch offen? Diese Protokollvorlage hat für jede Frage einen Abschnitt, dazu die Agenda und eine kurze Zusammenfassung der Diskussion. Im Dialog „Neues Dokument“ heisst sie **Besprechungsnotizen**.

Hier ist sie für ein erfundenes wöchentliches Meeting ausgefüllt. Ändere den Text und sieh zu, wie sich die Seiten anpassen.

::try-it{theme="modern" height="640"}
---
source: |
  # Wöchentlicher Produkt-Sync

  **Datum:** 4. November 2026\
  **Anwesend:** Priya, Jonas, Mei, Tomás\
  **Zweck:** Entscheiden, ob die Exportfunktion diesen Monat erscheint

  ## Agenda

  - Exportfunktion: Stand und Go/No-Go (15 Min.)
  - Support-Tickets der letzten Woche (10 Min.)

  ## Diskussion

  ### Exportfunktion

  Der PDF-Export besteht alle Tests ausser bei langen Tabellen, die auf Letter-Papier schlecht umbrechen. Jonas hat eine Korrektur im Review. Mei fragte, ob wir ein Beta-Label brauchen; niemand fand das nötig.

  ### Support-Tickets

  31 Tickets, vorher 44. Die meisten betrafen E-Mails zum Zurücksetzen des Passworts, die im Spam landeten.

  ## Entscheidungen

  - Die Exportfunktion erscheint am 18. November, ohne Beta-Label.
  - Die E-Mails zum Zurücksetzen des Passworts ziehen diese Woche auf die neue Versanddomain um.

  ## Aufgaben

  - [ ] Jonas: Korrektur für lange Tabellen mergen (7. Nov.)
  - [ ] Mei: Release Note schreiben (14. Nov.)
  - [ ] Tomás: Versanddomain umstellen (8. Nov.)

  ## Offene Fragen

  - Kündigen wir den Export per E-Mail an oder nur im Changelog? (Priya)
---
::

::cta{title="Starte die nächste Besprechung mit dieser Vorlage." label="Diese Vorlage verwenden" template="meeting-notes" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Besprechungsnotizen“. Du startest mit denselben Überschriften und einem Hinweis in jedem Abschnitt, was dorthin gehört.
::

## Was die Vorlage enthält

- **Datum, Anwesende und Zweck.** Drei Zeilen ganz oben. Der Zweck ist ein einziger Satz, etwa „Entscheiden, ob X bis Y erscheint“.
- **Agenda.** Die Themen in ihrer Reihenfolge, mit Zeitvorgabe, wenn die Zeit knapp bemessen ist.
- **Diskussion.** Eine Zwischenüberschrift pro Agendapunkt: was zur Sprache kam und welche Bedenken es gab, kein Wortprotokoll.
- **Entscheidungen.** Ein Punkt pro Entscheidung. Ein vertagtes Thema wird als vertagt festgehalten.
- **Aufgaben.** Eine Aufgabenliste in der Form `- [ ] Verantwortlich: Aufgabe (Termin)`. Jede Aufgabe hat eine verantwortliche Person.
- **Offene Fragen.** Was bis zur nächsten Besprechung geklärt sein muss und wer nachhakt.

Die Vorlage selbst ist die leere Gliederung. Die grauen Hinweise unter jeder Überschrift sagen, was dorthin gehört, und erscheinen nie in der Vorschau oder im PDF.

::flow-strip{id="start-from-a-template" frames="16" caption="Ein neues Dokument aus der Vorlage „Besprechungsnotizen“: Die Überschriften stehen schon, und die grauen Hinweise im Editor sagen, was in jeden Abschnitt gehört."}
::

## Für wen die Vorlage gedacht ist

Für Teams, die ihr Protokoll während der Besprechung in einem gemeinsamen Dokument führen. Alle mit dem Link können gleichzeitig tippen und sehen die Cursor der anderen. Danach teilst du den Link nur zum Lesen oder schickst das PDF an alle, die nicht dabei waren.

## So arbeitest du mit dem Meeting-Protokoll

- **Gemeinsam schreiben.** Öffne das Dokument auf dem geteilten Bildschirm und lass alle ihre eigenen Aufgaben eintragen.
- **Aufgaben abhaken.** Ändere `[ ]` in `[x]`, sobald etwas erledigt ist; die Vorschau zeigt den Haken.
- **Eine Serie führen.** Mit einem Konto duplizierst du das Protokoll der Vorwoche (**Datei › Duplizieren…**) und behältst so die Anwesenden und die festen Agendapunkte.
- **Sehen, wer was geändert hat.** Das Aktivitätsprotokoll führt jede Änderung auf, und jeder frühere Stand lässt sich wiederherstellen. Im kostenlosen Tarif von markoto.app reicht der Verlauf 30 Tage zurück; eine selbst gehostete Installation hat keine Begrenzung.
- **Die KI um eine Zusammenfassung bitten.** Mit einem Konto macht der Schreibassistent aus der Diskussion eine kurze Zusammenfassung für alle, die nicht dabei waren.

## Fragen

::faq{json-ld}
---
items:
  - q: Können mehrere Personen gleichzeitig am Protokoll schreiben?
    a: Ja. Alle mit dem Link bearbeiten dasselbe Dokument live, jede Person mit eigenem Cursor. Mit einem Konto kannst du Leute auch in einen Workspace einladen.
  - q: Wie schicke ich das Protokoll an Leute, die nicht dabei waren?
    a: Teile den Link nur zum Lesen oder lade mit Datei › Exportieren › PDF das PDF herunter und verschicke es.
  - q: Werden die Aufgaben mit einem Aufgaben-Tool synchronisiert?
    a: Nein. Sie sind eine Markdown-Aufgabenliste im Dokument; eine Anbindung an Jira, Asana oder ähnliche Werkzeuge gibt es nicht.
  - q: Gibt es eine Vorlage für wiederkehrende Besprechungen?
    a: Verwende jedes Mal dieselbe Vorlage oder dupliziere, mit einem Konto, das Dokument der letzten Besprechung. So bleiben die Anwesenden und die festen Agendapunkte erhalten.
---
::

::cta{title="Ein Protokoll, an dem alle gleichzeitig schreiben." label="Diese Vorlage verwenden" template="meeting-notes"}
Kostenlos auf markoto.app, ohne Registrierung.
::
