---
title: Vorlesungsskript-Vorlage in Markdown mit Formeln
description: Vorlage für Vorlesungsskript und Handout in Markdown, mit Lernzielen, Definitionen, Sätzen, Beispielen und Übungen, gesetzt als PDF. Formeln in LaTeX-Syntax.
keywords:
  - vorlesungsskript vorlage
  - skript erstellen
  - skript vorlage
  - handout vorlage
  - vorlesungsskript markdown
  - mathe skript pdf
  - lecture notes template
updated: '2026-12-14'
# Menu label once reviewed (group + order come from the English page).
navLabel: "Vorlesungsskript-Vorlage"
reviewed: true
---

# Vorlesungsskript-Vorlage in Markdown

Ein Vorlesungsskript wird zweimal gelesen: während des Semesters und noch einmal vor der Prüfung. Es braucht deshalb Lernziele am Anfang, Definitionen, die man wiederfindet, durchgerechnete Beispiele und Übungen am Schluss. Mit dieser Vorlage erstellst du ein solches Skript: Sie bringt alles mit, gesetzt im Design **Vorlesungsskript** mit nummerierten Abschnitten und einem Titelblock für Kurs, Dozentin oder Dozent und Datum.

Unten siehst du eine kurze Vorlesung, die mit der Vorlage geschrieben ist. Ändere das Markdown, und die Vorschau zieht mit.

::try-it{theme="lecture-notes" height="760"}
---
source: |
  # Vorlesung 3: Mittelwert und Varianz

  # Lernziele {.unnumbered}

  Nach dieser Vorlesung kannst du:

  - Mittelwert und Varianz eines Datensatzes berechnen;
  - erklären, warum bei der Varianz quadriert wird;
  - entscheiden, wann der Median die Daten besser beschreibt.

  # Der Mittelwert

  Mittelwert
  : Der **Mittelwert** von $n$ Werten ist ihre Summe geteilt durch $n$.

  > [!TIP]
  > Anschaulich: Der Mittelwert ist der Punkt, an dem ein Lineal mit Gewichten im Gleichgewicht ist.

  **Beispiel 3.1.** Die Werte 2, 4 und 9 haben den Mittelwert

  $$
  \bar{x} = \frac{2 + 4 + 9}{3} = 5.
  $$

  # Die Varianz

  > [!IMPORTANT]
  > **Satz 3.2.** Die Varianz ist der Mittelwert der quadrierten Abweichungen vom Mittelwert: $s^2 = \frac{1}{n}\sum_i (x_i - \bar{x})^2$.

  > [!WARNING]
  > Teilst du durch $n - 1$ statt durch $n$, erhältst du die Stichprobenvarianz. Prüfe, welche Variante deine Formelsammlung verwendet.

  # Übungen

  1. Berechne die Varianz von 2, 4 und 9.
  2. Zwei Datensätze haben denselben Mittelwert. Können sich ihre Varianzen unterscheiden?
  3. ★ Zeige: Addiert man zu jedem Wert dieselbe Konstante, ändert sich die Varianz nicht.
---
::

::page-shots{caption="Die erste Seite der Vorlage, mit dem Titelblock für Kurs, Dozentin oder Dozent und Datum."}
---
pages:
  - src: /template-thumbs/lecture-notes.webp
    alt: Erste Seite der Vorlage für Vorlesungsskripte mit Titelblock, Lernzielen und dem Anfang des ersten Themas.
---
::

::cta{title="Starte deine nächste Vorlesung mit dieser Vorlage." label="Diese Vorlage verwenden" template="lecture-notes" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Vorlesungsskript“: Text und Design in einem.
::

## Was die Vorlage enthält

- **Titelblock.** Kurs und Semester als Untertitel, der Titel der Vorlesung, die Dozentin oder der Dozent und das Datum.
- **Lernziele.** Drei bis fünf Ziele. Jedes beginnt mit einem Verb, an dem sich die Studierenden selbst messen können.
- **Themen mit Definitionen.** Eine Definitionsliste für die Begriffe, eine Tipp-Box für die Anschauung und ein durchgerechnetes Beispiel, nummeriert nach Vorlesung (3.1, 3.2), damit man darauf verweisen kann.
- **Das Hauptergebnis.** Ein Satz in einer Hinweisbox, ein Beweis, eine Bemerkung dazu, wann er gilt, und eine Warnung vor dem typischen Fehler.
- **Zusammenfassung und Übungen.** Übungen von einfach bis anspruchsvoll (die schwierigen markierst du mit einem Stern), mit Teilaufgaben (a), (b), (c) als verschachtelte Liste, danach weiterführende Literatur.

Die grauen Hinweise unter jeder Überschrift sind Markdown-Kommentare: Im Editor und für den KI-Assistenten sind sie sichtbar, im PDF nie.

## Was dir Markdown hier bringt

- **Formeln in LaTeX-Syntax**, im Fliesstext mit `$...$` und abgesetzt mit `$$...$$`. KaTeX setzt sie in der Vorschau und im PDF.
- **Hinweisboxen** (`> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!NOTE]`) für Anschauung, Sätze und Stolpersteine.
- **Diagramme** mit Mermaid und Codeblöcke mit Syntaxhervorhebung für Programmierkurse.
- **Nummerierte Abschnitte** aus dem Design. Du tippst also keine Nummern, die nicht mehr stimmen, sobald du einen Abschnitt verschiebst.

## Jede Woche wiederverwenden

Dupliziere das Skript der letzten Woche (**Datei › Duplizieren…**, mit einem Konto), dann bleiben Titelblock und Aufbau erhalten. Die Studierenden öffnen den Link nur zum Lesen, oder du veröffentlichst das Skript als Webseite: eine Momentaufnahme unter eigener Adresse, die alle ohne Konto lesen können. Veröffentlichen ist in jedem Tarif enthalten.

## Was die Vorlage nicht kann

Die Übungen sind Text: markoto hat keine Quizfunktion, prüft keine Antworten und kennt keinen Folienmodus. Was es stattdessen bietet, steht unter [markoto für Lehrkräfte](/de/for-teachers).

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich im Skript Formeln schreiben?
    a: Ja. Formeln im Fliesstext und abgesetzte Formeln in LaTeX-Syntax setzt KaTeX in der Vorschau und im PDF.
  - q: Können Studierende das Skript ohne Konto lesen?
    a: Ja. Teile das Dokument nur zum Lesen oder veröffentliche es als Webseite. Wer die Adresse kennt, liest es ohne Registrierung.
  - q: Lassen sich Sätze und Beispiele automatisch nummerieren?
    a: Die Abschnittsnummern kommen aus dem Design. Definitionen, Sätze und Beispiele nummerierst du von Hand (3.1, 3.2) mit einer fett gesetzten Bezeichnung am Absatzanfang, damit man darauf verweisen kann.
  - q: Kann ich das Skript als Handout drucken?
    a: Ja. Lade das PDF über Datei › Exportieren › PDF herunter. Es hat dieselben Seiten wie die Vorschau.
---
::

::cta{title="Ein Vorlesungsskript, das auch gedruckt nach Skript aussieht." label="Diese Vorlage verwenden" template="lecture-notes"}
Kostenlos auf markoto.app, ohne Registrierung.
::
