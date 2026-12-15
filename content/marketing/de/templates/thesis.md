---
title: 'Bachelorarbeit: Vorlage in Markdown, als PDF'
description: Vorlage für Bachelorarbeit und Masterarbeit in Markdown, mit Titelseite, Abstract, Inhaltsverzeichnis, nummerierten Tabellen, Fussnoten und Anhang, als PDF.
keywords:
  - bachelorarbeit vorlage
  - masterarbeit vorlage
  - abschlussarbeit vorlage
  - bachelorarbeit vorlage pdf
  - abschlussarbeit in markdown schreiben
  - thesis template markdown
updated: '2026-12-14'
# Menu label once reviewed (group + order come from the English page).
navLabel: "Vorlage für Abschlussarbeiten"
reviewed: true
---

# Vorlage für die Bachelorarbeit in Markdown, auch für die Masterarbeit

Eine Abschlussarbeit ist lang, folgt einem festen Aufbau und wird auf Papier oder als PDF gelesen. Diese Vorlage liefert dir den Aufbau: Titelseite, Abstract, Danksagung, Inhaltsverzeichnis, dann die Kapitel von der Einleitung bis zum Fazit, ein Literaturverzeichnis und einen Anhang. Du schreibst Markdown. Das Design **Abschlussarbeit** beginnt jedes Kapitel auf einer neuen Seite unter „Kapitel 1“, „Kapitel 2“ und so weiter und nummeriert Tabellen und Abbildungen pro Kapitel.

Unten siehst du den Anfang einer kurzen Masterarbeit, die mit der Vorlage geschrieben ist. Ändere den Text und sieh zu, wie sich die Seiten verändern.

::try-it{theme="thesis" height="760"}
---
source: |
  # Lesegeschwindigkeit auf Papier und am Bildschirm

  # Abstract

  Wir haben Lesegeschwindigkeit und Behaltensleistung von 120 Studierenden verglichen, die dieselben Texte auf Papier und auf einem Tablet lasen. Die Geschwindigkeit unterschied sich nicht, an Details erinnerten sich die Teilnehmenden am Bildschirm aber um 9 % schlechter.

  <!-- pagebreak -->

  [[toc]]

  # Einleitung

  ## Forschungsfragen

  1. Verändert das Medium, wie schnell Menschen lesen?
  2. Verändert es, woran sie sich erinnern?

  # Methode

  Alle Teilnehmenden lasen vier Texte, zwei pro Medium. Die Behaltensleistung ist der Anteil richtiger Antworten, und die Effektstärke geben wir an als

  $$
  d = \frac{\bar{x}_{\text{Papier}} - \bar{x}_{\text{Bildschirm}}}{s_{\text{gepoolt}}} \tag{1}
  $$

  # Ergebnisse

  Table: Lesegeschwindigkeit und Behaltensleistung nach Medium.

  | Messgrösse | Papier | Bildschirm |
  |---|--:|--:|
  | Wörter pro Minute | 238 | 241 |
  | Behaltensleistung (%) | 71 | 62 |

  # Fazit

  Das Medium veränderte, woran sich die Lesenden erinnerten, nicht aber, wie schnell sie lasen.[^1]

  [^1]: Alle Texte waren Sachtexte. Bei erzählenden Texten kann das Ergebnis anders ausfallen.
---
::

::page-shots{caption="Die erste Seite der Vorlage: die Titelseite. Untertitel, Name und Hochschule stammen aus den Feldern der Titelseite."}
---
pages:
  - src: /template-thumbs/thesis.webp
    alt: Titelseite der Vorlage für Abschlussarbeiten mit Titel, Art der Arbeit, einem Namen und einer Hochschule.
---
::

::cta{title="Starte deine Abschlussarbeit mit dieser Vorlage." label="Diese Vorlage verwenden" template="thesis" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Abschlussarbeit“: Text und Design in einem. Jeder Abschnitt beginnt mit einem kurzen Hinweis, was dort hingehört.
::

## Was die Vorlage enthält

- **Titelseite.** Titel, Art der Arbeit und Institut als Untertitel, dein Name, deine Hochschule und das Datum. Die Angaben trägst du im Dokumentdesign unter **Titelseite** ein.
- **Abstract und Danksagung.** Der Hinweis zum Abstract verlangt höchstens eine Seite, und dass du es zuletzt schreibst. Überschriften mit `{.unnumbered}` zählen bei der Kapitelnummerierung nicht mit.
- **Inhaltsverzeichnis.** `[[toc]]` listet Kapitel und Abschnitte mit Seitenzahlen auf.
- **Kapitel.** Einleitung mit Forschungsfragen, Beiträgen und Aufbau der Arbeit, Grundlagen und Stand der Forschung, Methode, Ergebnisse, Diskussion mit Limitationen, Fazit. Jede Überschrift der obersten Ebene ist ein Kapitel und beginnt auf einer neuen Seite.
- **Literaturverzeichnis und Anhang.** `[[bibliography]]` listet die Quellen auf, die du zitierst, im Zitierstil, den du wählst. Danach folgt das ergänzende Material.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: Im Editor und für den KI-Assistenten sind sie sichtbar, auf der Seite und im PDF nie.

## Was dir Markdown hier bringt

- **Nummerierte Tabellen und Abbildungen.** Eine Zeile `Table:` über einer Tabelle wird zu ihrer Beschriftung. Steht ein Bild allein in einem Absatz, wird sein Alternativtext zur Bildunterschrift. Nummeriert wird pro Kapitel.
- **Nummerierte Gleichungen.** Abgesetzte Formeln in LaTeX-Syntax, mit `\tag{1}` für eine Nummer, auf die du verweisen kannst.
- **Fussnoten**, die unten auf der Seite stehen, zu der sie gehören.
- **Definitionen und Abkürzungen.** Eine Definitionsliste für Begriffe und eine Zeile wie `*[ABC]: Voller Name`, die eine Abkürzung erklärt, wenn man mit der Maus darüberfährt.
- **Diagramme.** Mermaid-Diagramme für Abläufe und Zeitleisten.
- **Versionsverlauf.** Jede Änderung wird festgehalten. Du siehst, was sich geändert hat, und stellst einen früheren Stand wieder her. Im kostenlosen Tarif von markoto.app reicht der Verlauf 30 Tage zurück, auf einer selbst gehosteten Instanz unbegrenzt.

## Was die Vorlage nicht kann

Für Literaturverweise gibt es sechs eingebaute Zitierstile (APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver, DIN 1505-2). Weitere CSL-Stile gibt es nicht, ebenso wenig eine laufende Synchronisation mit einer Literaturverwaltung: Du importierst einen Export als BibTeX oder CSL JSON. Eine Vorlage deiner Hochschule gibt es auch nicht, nur dieses allgemeine Layout für Abschlussarbeiten. Schriften, Ränder, Kopfzeile, Fusszeile und Titelseite passt du im Design an. Schreibt deine Hochschule eine eigene LaTeX-Klasse oder Word-Vorlage vor, nimm diese. Mehr dazu im Vergleich [markoto und Overleaf](/de/compare/overleaf).

## Für wen die Vorlage gedacht ist

Für Studierende, die eine Bachelorarbeit oder Masterarbeit schreiben, oder eine Dissertation an einer Hochschule, die ein PDF in freiem Layout annimmt. Deine Betreuerin oder dein Betreuer kann dasselbe Dokument öffnen und einzelne Stellen kommentieren, und das PDF schickst du an die Gutachtenden. Was markoto sonst für Studium und Forschung bietet, steht unter [wissenschaftlich schreiben](/de/academic-writing).

## Fragen

::faq{json-ld}
---
items:
  - q: Beginnt jedes Kapitel auf einer neuen Seite?
    a: Ja. Das Design Abschlussarbeit beginnt jede Überschrift der obersten Ebene auf einer neuen Seite und beschriftet sie mit „Kapitel 1“, „Kapitel 2“ und so weiter. Überschriften mit {.unnumbered}, etwa Abstract und Literaturverzeichnis, werden nicht nummeriert.
  - q: Kann ich das Literaturverzeichnis mit BibTeX erstellen?
    a: Ja. Füge deine Quellen im Bereich Literatur per DOI hinzu, füge BibTeX ein oder importiere eine .bib- oder CSL-JSON-Datei aus Zotero, und zitiere sie mit [@key]. Das Literaturverzeichnis entsteht im Zitierstil, den du wählst.
  - q: Kann meine Betreuerin oder mein Betreuer den Entwurf kommentieren?
    a: Ja. Wer das Dokument bearbeiten darf, kann Stellen kommentieren, antworten und Kommentare auflösen. Teile den Link mit Bearbeitungsrecht oder lade die Person in einen Workspace ein.
  - q: Kann ich das Layout an die Vorgaben meines Instituts anpassen?
    a: Weitgehend. Schriften, Ränder, Kopfzeile, Fusszeile und Titelseite stellst du im Dokumentdesign ein, und eigenes CSS steht dir zur Verfügung, wenn dein Tarif es enthält. Die LaTeX-Klasse einer Hochschule lässt sich nicht nachbauen.
---
::

::cta{title="Eine Abschlussarbeit mit echten Seiten, geschrieben in Markdown." label="Diese Vorlage verwenden" template="thesis"}
Kostenlos auf markoto.app, ohne Registrierung.
::
