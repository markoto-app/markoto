---
title: Berichtsvorlage in Markdown mit PDF-Export
description: Berichtsvorlage in Markdown für Quartalsbericht, Jahresbericht und Projektbericht, mit Titelseite, Inhaltsverzeichnis, Kennzahlen und Diagrammen, als PDF.
keywords:
  - bericht vorlage
  - projektbericht vorlage
  - quartalsbericht vorlage
  - geschäftsbericht vorlage
  - jahresbericht vorlage
  - bericht in markdown schreiben
  - markdown report template pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Berichtsvorlage"
updated: '2026-12-14'
reviewed: true
---

# Berichtsvorlage in Markdown, gedruckt als Seiten

Einen Bericht liest man auf Papier oder als PDF. Das Layout zählt deshalb so viel wie der Text: eine Titelseite, ein Inhaltsverzeichnis mit Seitenzahlen, Tabellen mit sauber ausgerichteten Zahlen, Diagramme und Anmerkungen unten auf der Seite. In markoto schreibst du das alles in Markdown, und die Vorschau zeigt dir die Seiten schon beim Schreiben.

Die Seiten unten stammen aus einem zwölfseitigen Quartalsbericht, der in markoto für eine erfundene Softwarefirma geschrieben wurde. Der Text ist Markdown, das Diagramm ist ein Mermaid-Diagramm direkt im Quelltext, und das Design ergänzt die laufende Kopfzeile und die Seitenzahlen.

::page-shots{caption="Drei Seiten des Beispiel-Quartalsberichts: die Zusammenfassung mit Fussnoten, die Tabellen mit Kennzahlen und Umsatz und ein Balkendiagramm, gezeichnet aus Zahlen im Quelltext."}
---
pages:
  - src: /tour/light/share/sharePdf-0-720.webp
    small: /tour/light/share/sharePdf-0-400.webp
    alt: Berichtsseite mit der Zusammenfassung, einer Liste der wichtigsten Punkte und zwei Fussnoten unten auf der Seite.
  - src: /tour/light/share/sharePdf-1-720.webp
    small: /tour/light/share/sharePdf-1-400.webp
    alt: Berichtsseite mit einer Kennzahlentabelle, einer Hinweisbox und einer Umsatztabelle nach Segment.
  - src: /tour/light/share/sharePdf-2-720.webp
    small: /tour/light/share/sharePdf-2-400.webp
    alt: Berichtsseite mit einem Balken- und Liniendiagramm zum Quartalsumsatz und einer Umsatztabelle nach Region.
---
::

::cta{title="Starte deinen Bericht mit dieser Vorlage." label="Diese Vorlage verwenden" template="report" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Bericht“. Sie bringt das Design „Unternehmensbericht“ mit, das eine Titelseite hat. Die Vorlage ist die Gliederung des Berichts oben, mit einem kurzen Hinweis in jedem Abschnitt.
::

## Was die Vorlage enthält

- **Titelseite und Inhaltsverzeichnis.** Das Design baut die Titelseite aus Dokumenttitel, Untertitel, Datum und den Namen der Verfasserinnen und Verfasser. `[[toc]]` listet die Abschnitte mit Seitenzahlen auf.
- **Zusammenfassung.** Eine halbe Seite für alle, die danach aufhören zu lesen: was passiert ist, die drei Zahlen, auf die es ankommt, und was entschieden werden soll.
- **Das Wichtigste in Kürze.** Vier bis sechs Punkte, jeder eine fett gesetzte Aussage mit der Zahl dahinter.
- **Kennzahlen.** Eine Tabelle mit der aktuellen Periode, der Vorperiode, der Vorjahresperiode und der Veränderung.
- **Ergebnisse.** Ein Unterabschnitt pro Bereich, jeder beginnt mit seiner Zahl.
- **Risiken und Ausblick,** danach nach einem Seitenumbruch ein **Anhang** für Definitionen und vollständige Tabellen.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: Im Editor und für den KI-Assistenten sind sie sichtbar, auf der Seite und im PDF nie.

## Was der Bericht oben verwendet

- **Tabellen mit rechtsbündigen Zahlen**, darunter eine breite Tabelle in kleinerer Schrift.
- **Diagramme**: Mermaid `xychart-beta` für Balken und Linien, dazu `pie` und `flowchart`, gezeichnet in den Farben des Designs.
- **Fussnoten**, die unten auf ihrer Seite stehen.
- **Hinweisboxen** (`> [!NOTE]`, `> [!WARNING]`) für Bemerkungen, die auffallen müssen.
- **Ein eigenes Design**: IBM Plex Sans für den Text, Source Serif 4 für die Überschriften, eine laufende Kopfzeile, „Seite / Seiten“ in der Fusszeile und ein paar Zeilen eigenes CSS für die Zahlen.

Die Vorlage selbst öffnet sich mit dem eingebauten Design **Unternehmensbericht**. Schriften, Farben, Kopfzeile und Fusszeile änderst du im Dokumentdesign. Speichere das Ergebnis als eigenes Design, dann verwendest du es für den nächsten Bericht wieder.

## Für wen die Vorlage gedacht ist

Für Finanz- und Betriebsteams, die Quartalsberichte oder Berichte an Vorstand oder Aufsichtsrat schreiben, für Projektleitende mit Statusberichten und Projektberichten, für Beraterinnen, Berater und Analysten, die einen Bericht als PDF abliefern. Mehrere Personen schreiben gleichzeitig an verschiedenen Abschnitten, kommentieren Zahlen und stellen bei Bedarf eine frühere Version wieder her.

## Fragen

::faq{json-ld}
---
items:
  - q: Sieht das PDF aus wie die Vorschau?
    a: Ja. Vorschau und PDF verwenden dasselbe Seitenlayout und dasselbe Design. Die Seiten brechen deshalb an denselben Stellen um, auch bei der Titelseite und beim Inhaltsverzeichnis.
  - q: Kann ich Diagramme einfügen?
    a: Ja. Tippe ein Mermaid-Diagramm in den Quelltext, zum Beispiel einen xychart-beta-Block mit deinen Zahlen. Es wird in den Farben des Designs auf die Seite gezeichnet.
  - q: Kann unser Logo auf der Titelseite und in der Kopfzeile stehen?
    a: Ja, mit einem Konto, denn ein Logo ist ein Upload. Das Design hat ein Logo für die Titelseite und je einen Bildplatz in Kopfzeile und Fusszeile.
  - q: Kann ich das Layout jedes Quartal wiederverwenden?
    a: Ja. Speichere dein Design, oder dupliziere den Bericht des letzten Quartals und aktualisiere die Zahlen. Für beides brauchst du ein Konto.
---
::

::cta{title="Den Bericht einmal schreiben, jedes Quartal drucken." label="Diese Vorlage verwenden" template="report"}
Kostenlos auf markoto.app, ohne Registrierung.
::
