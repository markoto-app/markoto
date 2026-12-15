---
title: "Wissenschaftlich schreiben: eine LaTeX-Alternative"
description: Bachelorarbeit, Masterarbeit, Paper und Skript in Markdown schreiben, mit LaTeX-Formeln und Fussnoten. Betreuende kommentieren live, das PDF hat echte Seiten.
keywords:
  - wissenschaftlich schreiben
  - latex alternative
  - overleaf alternative
  - latex editor online
  - bachelorarbeit schreiben
  - masterarbeit schreiben
  - wissenschaftlich schreiben markdown
  - academic writing markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Wissenschaftlich schreiben"
updated: '2026-12-14'
reviewed: true
---

# Wissenschaftlich schreiben in Markdown statt in LaTeX

Wer studiert, forscht oder lehrt, schreibt immer wieder dieselben Dokumente: eine Bachelorarbeit oder Masterarbeit, ein Paper, ein Essay, ein Vorlesungsskript. markoto ist für alle, die lieber Markdown schreiben, als LaTeX zu lernen, und trotzdem Formeln, nummerierte Tabellen, Fussnoten und ein PDF mit echten Seiten brauchen. Mitautorinnen, Mitautoren und Betreuende arbeiten im selben Dokument, und ihre Kommentare stehen direkt neben den Sätzen, um die es geht.

::tour-clip{scene="collab"}
::

## Wähle das Dokument, das du schreibst

::template-cards
---
items:
  - to: /de/templates/thesis
    title: Abschlussarbeit
    image: /template-thumbs/thesis.webp
    text: Titelseite, Abstract, Inhaltsverzeichnis, jedes Kapitel auf einer neuen Seite, nummerierte Tabellen und Abbildungen, Literaturverzeichnis und Anhang.
    link: Zur Vorlage für die Abschlussarbeit
  - to: /de/templates/academic-paper
    title: Paper (arXiv-Preprint)
    image: /template-thumbs/arxiv.webp
    text: Vom Abstract bis zum Literaturverzeichnis, gesetzt wie ein arXiv-Preprint mit Titelblock, nummerierten Abschnitten und LaTeX-Formeln.
    link: Zur Paper-Vorlage
  - to: /de/templates/lecture-notes
    title: Vorlesungsskript
    image: /template-thumbs/lecture-notes.webp
    text: Lernziele, Definitionen, Sätze, durchgerechnete Beispiele und Übungen mit Teilaufgaben.
    link: Zur Vorlage für das Vorlesungsskript
  - to: /de/templates/essay
    title: APA-Essay
    image: /template-thumbs/essay.webp
    text: Titelseite nach APA 7, These, Hauptargumente, Gegenargumente und ein Literaturverzeichnis mit doppeltem Zeilenabstand.
    link: Zur APA-Essay-Vorlage
---
::

Im Dialog „Neues Dokument“ findest du ausserdem einen zweispaltigen **IEEE-Konferenzbeitrag**. Jede Vorlage gibt es auf Deutsch, Englisch, Französisch, Spanisch und Italienisch.

## Formeln, Diagramme und Tabellen

- **Formeln in LaTeX-Syntax.** Im Fliesstext mit `$...$`, abgesetzt mit `$$...$$`. KaTeX setzt sie auf der Seite und im PDF. Eine Gleichung, auf die du verweist, nummerierst du mit `\tag{1}`.
- **Diagramme.** Mermaid zeichnet aus ein paar Zeilen Text Flussdiagramme, Sequenz-, Klassen-, Zustands- und ER-Diagramme, Gantt-Diagramme, Mindmaps und Zeitleisten, in den Farben des Designs. Mehr unter [Diagramme und Formeln](/de/markdown-mermaid-math).
- **Tabellen und Abbildungen mit Beschriftung.** Eine Zeile `Table:` über einer Tabelle wird zu ihrer Beschriftung. Im Design „Abschlussarbeit“ werden Tabellen und Abbildungen pro Kapitel nummeriert.
- **Fussnoten**, die unten auf der Seite stehen, zu der sie gehören.
- **Code** mit Syntaxhervorhebung, für Arbeiten mit Programmieranteil.
- **Definitionslisten und Abkürzungen** für Begriffe, die du einmal erklärst und dann durchgehend verwendest.

## Seiten statt Webseite

Die Vorschau zeigt schon beim Schreiben A4- oder Letter-Seiten, und das PDF hat genau diese Seiten. Das Design legt Schriften, Ränder, Spalten, Kopfzeile und Fusszeile fest. Eingebaut sind ein Design im Stil eines arXiv-Preprints (Times, Blocksatz, nummerierte Abschnitte, Titelblock), ein zweispaltiges IEEE-Design, ein Design für Abschlussarbeiten mit Titelseite und neuer Seite pro Kapitel sowie eines für Vorlesungsskripte. Du kannst jedes Detail ändern und das Ergebnis als eigenes Design speichern.

::flow-strip{id="pick-a-theme" frames="05"}
---
captions:
  - Das Design „arXiv-Preprint“ mit Text in Times im Blocksatz, nummerierten Abschnitten und dem Titel in einem Block oben auf Seite 1.
---
::

## Gemeinsam schreiben, mit Mitautorinnen, Mitautoren und Betreuenden

- **Mehrere Personen gleichzeitig** im selben Dokument, jede mit eigenem Cursor.
- **Kommentare am Satz.** Stelle markieren, kommentieren, antworten, auflösen. Der Kommentar bleibt an seiner Stelle, auch wenn sich der Text ändert.
- **Verlauf aller Änderungen.** Du siehst, wer was geändert hat, und stellst einen früheren Stand wieder her. Im kostenlosen Tarif von markoto.app reicht der Verlauf 30 Tage zurück, auf einer selbst gehosteten Instanz ist er nicht begrenzt.
- **Link teilen** für reinen Lesezugriff, bei Bedarf mit Passwort, oder Personen in einen Workspace einladen. Wer bearbeiten darf, darf auch kommentieren. Mit einem Link nur zum Lesen kann man lesen, aber nicht kommentieren.

::flow-strip{id="two-writers-one-document" frames="07"}
---
captions:
  - Der Absatz einer Mitautorin erscheint im Dokument, während du weiterarbeitest.
---
::

## KI, wo sie hilft, und wo nicht

Die Prompt-Leiste bearbeitet deinen Text nur, wenn du sie darum bittest. Markiere einen Absatz und lass ihn kürzen oder klarer formulieren. Erwähne `@markoto` in einem Kommentar, um eine Frage zu einer Stelle zu stellen. Oder lass ein Abstract oder ein ganzes Kapitel in eine andere Sprache übersetzen: Du bekommst zuerst eine Schätzung, und der ganze Auftrag lässt sich rückgängig machen. Lade die Paper und Notizen, mit denen du arbeitest, im Workspace in den Tab **Wissensdatenbank** und stelle Fragen dazu: Die KI durchsucht deine Dateien und antwortet aus dem, was sie dort findet. Jede Änderung der KI wird festgehalten, und markoto funktioniert auch ganz ohne KI. Prüfe alles, was die KI schreibt, bevor es in deine Arbeit kommt.

## Was markoto nicht kann

- **Sechs Zitierstile, keine laufende Synchronisation mit einer Literaturverwaltung.** Literaturverweise und Literaturverzeichnis entstehen aus BibTeX, einem Zotero-Export oder einer DOI, in APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver oder DIN 1505-2. Weitere CSL-Stile gibt es nicht, und wenn sich deine Zotero-Bibliothek ändert, exportierst du sie erneut.
- **Keine Vorlagen von Zeitschriften oder Hochschulen**, abgesehen von den Layouts für arXiv-Preprint, IEEE-Konferenzbeitrag und Abschlussarbeit. Schreibt dein Publikationsort eine eigene LaTeX- oder Word-Vorlage vor, nimm diese.
- **Kein LaTeX ausser Formeln.** Brauchst du Pakete, Makros oder Feinkontrolle über den Satz, bist du mit [Overleaf](/de/compare/overleaf) oder [Typst](/de/compare/typst) besser bedient.

## In der EU gehostet, von einer Schweizer Firma betrieben

markoto.app speichert Dokumente in Frankreich, nutzt für die KI Anbieter mit Sitz in der EU und wird von einer Schweizer Firma betrieben. Entwürfe sind privat, bis du sie teilst. Details stehen auf der Seite zum [Hosting in der EU](/de/eu-markdown-editor). Du kannst markoto auch auf deinem eigenen Server betreiben.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich meine Bachelorarbeit oder Masterarbeit in Markdown schreiben?
    a: Ja. Die Vorlage für Abschlussarbeiten setzt Titelseite, Abstract, Inhaltsverzeichnis, jedes Kapitel auf einer neuen Seite, nummerierte Tabellen und Abbildungen, Fussnoten und einen Anhang. Das Literaturverzeichnis entsteht aus den Quellen, die du zitierst. Du fügst sie per DOI, aus BibTeX oder aus einem Zotero-Export hinzu.
  - q: Unterstützt markoto LaTeX-Formeln?
    a: Ja, innerhalb von Markdown. Formeln im Fliesstext und abgesetzte Formeln in LaTeX-Syntax setzt KaTeX in der Vorschau und im PDF.
  - q: Kann ich ein Paper mit Mitautorinnen und Mitautoren schreiben?
    a: Ja. Alle bearbeiten dasselbe Dokument live und kommentieren einzelne Stellen. Jede Änderung wird festgehalten und lässt sich wiederherstellen.
  - q: Kann ich das PDF bei einer Zeitschrift einreichen?
    a: Ja, wenn die Zeitschrift ein PDF in beliebigem Layout annimmt. Verlangt sie ihre eigene LaTeX- oder Word-Vorlage, brauchst du diese Vorlage.
  - q: Kann ich Paper hochladen und Fragen dazu stellen?
    a: Ja, in einem Workspace. Lade PDFs und andere Dateien in den Tab Wissensdatenbank, und die KI antwortet daraus, wenn du fragst. Der kostenlose Tarif auf markoto.app erlaubt einige wenige Dateien.
  - q: Ist markoto eine Overleaf-Alternative?
    a: Für Dokumente, die weder LaTeX-Pakete noch Zeitschriftenvorlagen noch eine laufende Verbindung zu einer Literaturverwaltung brauchen, ja. Sonst nimm ein LaTeX-Werkzeug. Die Vergleichsseiten zeigen, wo welches Werkzeug besser ist.
---
::

::cta{title="Schreib das Paper. Die Seiten kommen von selbst." secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Kostenlos auf markoto.app, zum Start ohne Registrierung.
::
