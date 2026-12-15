---
title: Businessplan-Vorlage in Markdown, als PDF
description: Businessplan-Vorlage in Markdown mit Zusammenfassung, Markt, Geschäftsmodell, Roadmap, Finanzen und Risiken. Gemeinsam schreiben, als PDF exportieren.
keywords:
  - businessplan vorlage
  - businessplan erstellen
  - businessplan schreiben
  - businessplan vorlage pdf
  - business plan template markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Businessplan-Vorlage"
updated: '2026-12-14'
reviewed: true
---

# Businessplan-Vorlage in Markdown

Einen Businessplan lesen Leute, die entscheiden, ob sie dir Geld, Zeit oder einen Kredit geben. Sie suchen immer dasselbe in derselben Reihenfolge: was du verkaufst, an wen, warum gerade jetzt, womit du Geld verdienst und was schiefgehen kann. Diese Businessplan-Vorlage hat für jeden Punkt einen Abschnitt, mit einem kurzen Hinweis unter jeder Überschrift.

Unten siehst du den Anfang eines Plans für ein erfundenes Unternehmen, im Design **Unternehmensbericht**. Die erste Seite ist die Titelseite; scrolle in der Vorschau weiter zum Text.

::try-it{theme="business-report" height="760"}
---
source: |
  # Genossenschaftsbäckerei Lindenhof

  [[toc]]

  ## Zusammenfassung

  Lindenhof ist eine Genossenschaftsbäckerei für die vier Dörfer rund um Lindenhof, die 2025 ihre letzte Bäckerei verloren haben. Wir backen an sechs Tagen pro Woche Brot und Gebäck und beliefern zwei Dorfläden und 300 Abonnentinnen und Abonnenten. Wir brauchen 180.000 EUR: 60 % aus 400 Genossenschaftsanteilen der Mitglieder, 40 % als Bankkredit.

  ## Das Problem

  Die nächste Bäckerei ist 14 km entfernt. Eine Umfrage bei 520 Haushalten ergab: 61 % würden mindestens dreimal pro Woche Brot im Ort kaufen.

  ## Geschäftsmodell

  | Einnahmequelle | Jahr 1 | Jahr 2 | Jahr 3 |
  |---|--:|--:|--:|
  | Brot-Abos | 96.000 | 118.000 | 131.000 |
  | Dorfläden | 54.000 | 61.000 | 66.000 |
  | Café am Samstag | 18.000 | 24.000 | 27.000 |
  | **Summe (EUR)** | **168.000** | **203.000** | **224.000** |

  ## Risiken und Gegenmassnahmen

  > [!WARNING]
  > Energie ist nach den Löhnen der grösste Kostenblock. Steigen die Energiepreise um 30 %, sinkt die Marge im Jahr 2 von 6 % auf 2 %.

  - **Zu wenige Abos.** Wir backen erst, wenn sich 250 Haushalte angemeldet haben.
  - **Abhängigkeit von einzelnen Personen.** Zwei Bäcker teilen sich jedes Rezept und jeden Schichtplan.
---
::

::cta{title="Schreibe deinen Businessplan mit dieser Vorlage." label="Diese Vorlage verwenden" template="business-plan" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Businessplan-Vorlage. Das Design „Unternehmensbericht“ ist dabei. Du startest mit denselben Überschriften und einem kurzen Hinweis in jedem Abschnitt.
::

## Was die Vorlage enthält

- **Inhaltsverzeichnis** mit Seitenzahlen, erzeugt aus den Überschriften.
- **Zusammenfassung.** Zwei oder drei Sätze: das Geschäft, für wen es ist, welches Problem es löst, und der Nutzen in einer Zeile.
- **Das Problem und unsere Lösung.** Wo es wehtut, in Zahlen, und wie du es angehst.
- **Markt und Wettbewerb.** Die Marktgrösse, falls sie eine Rolle spielt, und die drei wichtigsten Mitbewerber in einer Tabelle.
- **Geschäftsmodell und Markteintritt.** Preise, Vertriebskanäle, Wirtschaftlichkeit pro Einheit und die ersten drei Wege, auf denen du Kundschaft findest.
- **Roadmap, Team, Finanzen.** Meilensteine nach 6, 12 und 18 Monaten, eine Zeile pro Person, eine Planung über drei Jahre.
- **Risiken und Gegenmassnahmen.** Die drei bis fünf grössten Risiken und was du gegen jedes unternimmst.

Die Hinweise sind Markdown-Kommentare: im Editor und für den KI-Assistenten sichtbar, nie auf der Seite oder im PDF.

## Für wen die Vorlage gedacht ist

Für Gründerinnen und Gründer, die einen Businessplan schreiben: für eine Bank, einen Investor, ein Förderprogramm oder eine Genossenschaftsversammlung. Und für Teams, die intern eine neue Produktlinie planen. Im Gründerteam könnt ihr gleichzeitig im selben Dokument arbeiten, die Zahlen der anderen kommentieren und eine frühere Version wiederherstellen, wenn ein Entwurf in die falsche Richtung läuft.

## Einen Businessplan erstellen, der sich gut liest

- **Titelseite.** Das Design Unternehmensbericht beginnt mit einer Titelseite: Titel, Untertitel, Datum und Autorinnen oder Autoren. Die Vorlage setzt einen Platzhalter für Untertitel und Firmennamen ein; ändere beides unter **Titelseite** im Dokumentdesign.
- **Tabellen für Zahlen.** Zahlenspalten richtest du mit `--:` in der zweiten Tabellenzeile rechtsbündig aus, wie im Beispiel.
- **Diagramme.** Ein Mermaid-Block `xychart-beta` zeichnet ein Balken- oder Liniendiagramm aus Zahlen, die du in den Quelltext tippst.
- **Ein Risiko hervorheben.** Eine Hinweisbox (`> [!WARNING]`) fällt auf der Seite auf, ganz ohne weitere Formatierung.

markoto hat keine Tabellenkalkulation: Tippe die Finanzen als Tabellen oder importiere eine Excel-Datei, die in Markdown-Tabellen umgewandelt wird.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich den Businessplan als PDF herunterladen?
    a: Ja. Datei › Exportieren › PDF liefert dieselben Seiten wie die Vorschau, mit Titelseite, Inhaltsverzeichnis und Seitenzahlen.
  - q: Kann ich den Plan privat halten?
    a: Ja, mit einem kostenlosen Konto. Dokumente, die du angemeldet erstellst, gehören dir und sind nur für die Personen offen, mit denen du sie teilst. Ohne Konto ist ein Dokument anonym, und alle mit dem Link können es bearbeiten.
  - q: Kann die KI beim Schreiben des Plans helfen?
    a: Mit einem Konto kann der Schreibassistent einen Abschnitt entwerfen oder straffen. Er hält sich an den Hinweis unter der jeweiligen Überschrift.
  - q: Rechnet markoto die Finanzen aus?
    a: Nein. Tabellen enthalten Zahlen, rechnen aber nicht. Rechne die Werte in einer Tabellenkalkulation aus und füge das Ergebnis ein oder importiere es.
---
::

::cta{title="Dein Plan als Dokument, das man gern liest." label="Diese Vorlage verwenden" template="business-plan"}
Kostenlos auf markoto.app, ohne Registrierung.
::
