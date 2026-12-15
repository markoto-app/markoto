---
title: Paper-Vorlage in Markdown mit LaTeX-Formeln
description: 'Vorlage für ein wissenschaftliches Paper in Markdown: Abstract, LaTeX-Formeln, Fussnoten, Literatur aus BibTeX oder Zotero, gesetzt wie ein arXiv-Preprint.'
keywords:
  - paper vorlage
  - wissenschaftliches paper vorlage
  - arxiv vorlage
  - latex alternative
  - paper in markdown schreiben
  - markdown latex formeln
  - academic paper markdown template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Paper-Vorlage"
updated: '2026-12-14'
reviewed: true
---

# Paper-Vorlage in Markdown, gesetzt wie ein arXiv-Preprint

Diese Vorlage folgt dem üblichen Aufbau eines wissenschaftlichen Papers: Abstract, Einleitung, Stand der Forschung, Methoden, Ergebnisse, Diskussion, Fazit und Literatur. Du schreibst Markdown, mit Formeln in LaTeX-Syntax und Fussnoten, und das Design **arXiv-Preprint** setzt den Text wie einen Preprint aus LaTeX: Times, Blocksatz, nummerierte Abschnitte, Titel und Abstract in einem Block oben auf Seite 1.

Unten siehst du ein kurzes Paper, das mit der Vorlage geschrieben ist. Die erste Zeile, `# Lesegeschwindigkeit auf Papier und am Bildschirm`, ist der Titel: Das Design stellt ihn in den Titelblock, zwischen zwei Linien.

::try-it{theme="arxiv" height="760"}
---
source: |
  # Lesegeschwindigkeit auf Papier und am Bildschirm

  ## Abstract

  Wir haben Lesegeschwindigkeit und Behaltensleistung von 120 Studierenden verglichen, die dieselben Texte auf Papier und auf einem Tablet lasen. Die Lesegeschwindigkeit unterschied sich nicht, an Details erinnerten sich die Teilnehmenden am Bildschirm aber um 9 % schlechter. Am grössten war der Unterschied bei Texten mit mehr als 2000 Wörtern.

  ## Einleitung

  Viele Studien berichten, dass Menschen gedruckten Text besser verstehen als Text am Bildschirm.[^1] Nur wenige trennen dabei Geschwindigkeit und Behaltensleistung. In diesem Paper messen wir beides im selben Versuchsaufbau.

  ## Methoden

  Alle Teilnehmenden lasen vier Texte, zwei pro Medium, in zufälliger Reihenfolge. Die Behaltensleistung ist der Anteil richtiger Antworten, und die Effektstärke geben wir an als

  $$
  d = \frac{\bar{x}_{\text{Papier}} - \bar{x}_{\text{Bildschirm}}}{s_{\text{gepoolt}}}
  $$

  wobei $s_{\text{gepoolt}}$ die gepoolte Standardabweichung ist.

  ## Ergebnisse

  | Messgrösse | Papier | Bildschirm | $d$ |
  |---|--:|--:|--:|
  | Wörter pro Minute | 238 | 241 | 0,03 |
  | Behaltensleistung (%) | 71 | 62 | 0,41 |

  ## Diskussion

  Das Medium veränderte, woran sich die Lesenden erinnerten, nicht aber, wie schnell sie lasen. Eine Einschränkung: Alle Texte waren Sachtexte. Bei erzählenden Texten kann das Ergebnis anders ausfallen.[^2]

  ## Literatur {.unnumbered}

  1. Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, 42(2), 288–325.
  2. Delgado, P. et al. (2018). Don't throw away your printed books. *Educational Research Review*, 25, 23–38.

  [^1]: Siehe die Metaanalysen von Clinton (2019) und Delgado et al. (2018).
  [^2]: Auf erzählende Texte haben wir verzichtet, damit die Lesezeit unter einer Stunde blieb.
---
::

::cta{title="Schreib dein Paper mit dieser Vorlage." label="Diese Vorlage verwenden" template="arxiv" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „arXiv-Preprint“: Text und Design in einem. Die Vorlage beginnt mit denselben Überschriften und einem kurzen Hinweis in jedem Abschnitt.
::

## Was die Vorlage enthält

- **Titel, Autorinnen und Autoren, Zugehörigkeiten.** Im Titelblock stehen zu Beginn Platzhalter für Namen und Zugehörigkeiten. Ersetze sie im Dokumentdesign unter **Titelseite**: Sie stehen nebeneinander unter dem Titel.
- **Abstract.** Ein Hinweis für 150 bis 250 Wörter: Kontext, Forschungslücke, was du gemacht hast, was du herausgefunden hast und warum es wichtig ist.
- **Einleitung, Stand der Forschung, Methoden, Ergebnisse, Diskussion, Fazit.** In jedem Abschnitt steht, was dort hingehört. Unter Ergebnisse etwa: „Berichte, was du gefunden hast, nicht, was es bedeutet.“
- **Eine Tabelle, eine Gleichung und eine Fussnote.** Je ein Beispiel, das die Syntax zeigt: eine Beschriftungszeile mit `Table:`, eine nummerierte abgesetzte Gleichung, eine Fussnote.
- **Literatur.** Entsteht aus den Quellen, die du zitierst, im Zitierstil, den der Publikationsort verlangt.

Die Hinweise sind Markdown-Kommentare: Im Editor und für den KI-Assistenten sind sie sichtbar, auf der Seite und im PDF nie.

## Was dir Markdown hier bringt

- **Formeln.** Im Fliesstext mit `$...$`, abgesetzt mit `$$...$$`, in LaTeX-Syntax. KaTeX setzt sie in der Vorschau und im PDF.
- **Fussnoten.** `[^1]` im Text, die Anmerkung weiter unten. Gedruckt wird sie unten auf der Seite, auf der sie zitiert wird.
- **Inhaltsverzeichnis.** `[[toc]]` listet die Überschriften mit ihren Seitenzahlen auf.
- **Tabellen, Abbildungen und Diagramme.** Markdown-Tabellen, Bilder mit Bildunterschrift (mit einem Konto) und Mermaid-Diagramme.
- **Eine oder zwei Spalten.** Das Design arXiv-Preprint setzt eine Spalte, das Design IEEE-Konferenzbeitrag zwei. Jedes Design lässt sich auf das eine oder das andere umstellen.

## Was die Vorlage nicht kann

Literaturverweise kommen aus dem Literaturverzeichnis des Dokuments: Importiere eine BibTeX- oder CSL-JSON-Datei (ein Export aus Zotero funktioniert) oder füge ein Werk über seine DOI hinzu, und zitiere es mit `[@key]`. markoto formatiert die Verweise in **sechs eingebauten Stilen** (APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver, DIN 1505-2). Weitere CSL-Stile und Zitierstile mit Fussnoten gibt es nicht, ebenso wenig eine laufende Synchronisation mit Zotero. Ausser den Designs arXiv-Preprint und IEEE-Konferenzbeitrag gibt es keine Vorlagen von Zeitschriften oder Hochschulen, und kein LaTeX ausser Formeln. Brauchst du das, bist du mit [Overleaf](/de/compare/overleaf) oder [Typst](/de/compare/typst) besser bedient.

## Für wen die Vorlage gedacht ist

Für Studierende, die eine Seminararbeit oder eine kurze Abschlussarbeit schreiben, für Forschende, die mit Mitautorinnen und Mitautoren ein Working Paper oder einen Bericht entwerfen, und für alle, deren Publikationsort ein PDF ohne vorgeschriebene Vorlage annimmt. Mehrere Personen können gleichzeitig im selben Dokument schreiben, Kommentare hinterlassen und frühere Versionen wiederherstellen.

Abschlussarbeiten, Essays, Vorlesungsskripte und alles Weitere, was markoto Forschenden als LaTeX-Alternative bietet, findest du unter [wissenschaftlich schreiben in Markdown](/de/academic-writing).

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich hier LaTeX-Formeln in Markdown schreiben?
    a: Ja. Formeln im Fliesstext stehen zwischen einfachen Dollarzeichen, abgesetzte Formeln zwischen doppelten, in LaTeX-Syntax. KaTeX setzt sie in der Vorschau und im PDF.
  - q: Unterstützt die Vorlage BibTeX oder Zotero?
    a: Ja. Importiere im Bereich Literatur eine .bib- oder CSL-JSON-Datei (exportiert aus Zotero) oder füge Werke über ihre DOI hinzu, und zitiere sie mit [@key]. Das Literaturverzeichnis entsteht im Zitierstil, den du wählst.
  - q: Kann ich das Paper zweispaltig setzen?
    a: Ja. Wähle das Design IEEE-Konferenzbeitrag oder stelle das Layout im Dokumentdesign auf zwei Spalten um.
  - q: Kann ich das PDF bei einer Zeitschrift einreichen?
    a: Ja, wenn die Zeitschrift ein PDF in beliebigem Layout annimmt. Verlangt sie ihre eigene LaTeX- oder Word-Vorlage, nimm stattdessen diese.
---
::

::cta{title="Markdown rein, gesetztes Paper raus." label="Diese Vorlage verwenden" template="arxiv"}
Kostenlos auf markoto.app, ohne Registrierung.
::
