---
title: Mermaid-Diagramme und Formeln in Markdown
description: Mermaid-Diagramme und LaTeX-Formeln (KaTeX) in Markdown schreiben und auf Druckseiten und im PDF sehen, in den Schriften und Farben deines Dokuments.
keywords:
  - markdown mermaid
  - mermaid diagramm in markdown
  - markdown formeln
  - markdown latex formel
  - markdown math katex
  - markdown mit diagrammen als pdf
# Menu label once reviewed (group + order come from the English page).
navLabel: "Diagramme und Formeln"
updated: '2026-12-14'
reviewed: true
---

# Mermaid-Diagramme und Formeln in Markdown

In markoto ist ein Diagramm ein Codeblock mit der Sprache `mermaid`, und eine Formel ist LaTeX zwischen Dollarzeichen. Beides zeichnet die Vorschau schon beim Tippen, auf denselben Seiten wie den Rest des Dokuments, und im PDF steht es genau dort, wo die Vorschau es hingesetzt hat. Der Text bleibt reines Markdown, das auch andere Programme lesen.

Ändere das Beispiel unten und sieh zu, wie die Seiten mitziehen.

::try-it{theme="modern" height="620"}
---
source: |
  # Release-Rückblick

  ## Der Weg einer Änderung

  ```mermaid
  flowchart LR
    PR[Pull Request] --> CI{Checks bestanden?}
    CI -->|ja| Review[Review]
    CI -->|nein| PR
    Review --> Release[Release]
  ```

  ## Fehlerbudget

  Bei einem Verfügbarkeitsziel von $99{,}9\,\%$ erlaubt ein Monat mit 30 Tagen

  $$
  (1 - 0{,}999) \times 30 \times 24 \times 60 \approx 43{,}2 \text{ Minuten}
  $$

  Ausfallzeit.

  ```mermaid
  pie title Woher die Ausfallzeit kam
    "Deployments" : 18
    "Datenbank" : 12
    "Netzwerk" : 6
  ```
---
::

## Diagramme mit Mermaid

[Mermaid](https://mermaid.js.org/) macht aus ein paar Zeilen Text ein Diagramm. markoto unterstützt Flussdiagramme, Sequenz-, Klassen-, Zustands- und ER-Diagramme, Gantt-Diagramme, Kreisdiagramme, Mindmaps, Git-Graphen und Zeitleisten. Das Menü **Einfügen › Diagramm** setzt für die gängigen Arten ein lauffähiges Beispiel ein. Die Syntax musst du dir also nicht merken.

Ein Flussdiagramm:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  flowchart TD
    A[Entwurf] --> B{Freigegeben?}
    B -->|ja| C[Veröffentlichen]
    B -->|nein| D[Überarbeiten]
    D --> A
  ```
---
::

Ein Sequenzdiagramm:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  sequenceDiagram
    Browser->>Server: GET /bericht
    Server->>Datenbank: Abfrage
    Datenbank-->>Server: Zeilen
    Server-->>Browser: 200 OK
  ```
---
::

Ein Zustandsdiagramm:

::sample{kind="gfm"}
---
source: |
  ```mermaid
  stateDiagram-v2
    [*] --> Entwurf
    Entwurf --> Review : einreichen
    Review --> Entwurf : Änderungen verlangt
    Review --> Publiziert : freigeben
    Publiziert --> [*]
  ```
---
::

### Diagramme, die zur Seite passen

Ein Diagramm in markoto gehört zu einem gedruckten Dokument. Es richtet sich deshalb nach dessen Design:

- **Die Schrift des Dokuments.** Beschriftungen stehen in der Schrift des Fliesstexts und bleiben im PDF echter Text: scharf in jeder Vergrösserung, markierbar und durchsuchbar.
- **Die Farben des Dokuments.** Der Standardstil für Diagramme nimmt seine Farben aus dem Design (Akzent, Überschriften, Text, Papier). Im Design-Panel kannst du auf einen der Mermaid-eigenen Stile wechseln.
- **Immer auf einer Seite.** Ein Diagramm wird nie über einen Seitenumbruch geteilt. Grosse Diagramme werden auf die Textbreite und auf weniger als die halbe Seitenhöhe verkleinert; Kreisdiagramme fallen kleiner aus.

::flow-strip{id="rich-content" frames="20" caption="Ein Codeblock, eine Hinweisbox, eine Formel und ein Mermaid-Kreisdiagramm: links das Markdown, rechts die Seite."}
::

## Formeln mit KaTeX

Eine Formel mitten im Satz schreibst du als LaTeX zwischen einfachen Dollarzeichen, eine Formel in einer eigenen Zeile zwischen `$$`-Zeilen. markoto zeichnet sie mit [KaTeX](https://katex.org/). Das deckt die LaTeX-Mathematik ab, die die meisten brauchen: Brüche, Summen und Integrale, Matrizen, griechische Buchstaben, ausgerichtete Gleichungen.

::sample{kind="gfm"}
---
source: |
  Die Fläche eines Kreises ist $A = \pi r^2$.

  $$
  \int_0^1 x^2 \, dx = \frac{1}{3}
  $$
---
::

Ausgerichtete Schritte und Matrizen:

::sample{kind="gfm"}
---
source: |
  $$
  \begin{aligned}
  (a + b)^2 &= (a + b)(a + b) \\
            &= a^2 + 2ab + b^2
  \end{aligned}
  $$

  $$
  M = \begin{pmatrix}
    1 & 0 \\
    0 & 1
  \end{pmatrix}
  $$
---
::

Für ein echtes Dollarzeichen schreibst du `\$`. Eine fehlerhafte Formel erscheint rot, der Rest der Seite bleibt intakt.

## Rund um die Diagramme

Solche Dokumente brauchen meist mehr als ein Diagramm. markoto stellt auch das dar:

- **Hinweisboxen**: `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` und `[!CAUTION]`, wie auf GitHub.
- **Fussnoten**, unten auf der Seite, zu der sie gehören.
- **Codeblöcke mit Syntaxhervorhebung** für die meisten Sprachen.
- **Ein Inhaltsverzeichnis** mit Seitenzahlen, geschrieben als `[[toc]]`.
- **Seitenumbrüche** dort, wo `<!-- pagebreak -->` steht.

Das [Markdown Cheat Sheet](/de/markdown-cheat-sheet) zeigt jede Syntax mit Beispiel.

## Wo es nicht reicht

- **Nur Mermaid.** Graphviz, PlantUML, Vega-Lite und Notensatz werden nicht dargestellt; sie erscheinen als Codeblöcke.
- **KaTeX, kein vollständiges LaTeX.** KaTeX zeichnet LaTeX-Mathematik, aber es gibt keine LaTeX-Pakete, Dokumentklassen oder Makrodateien. Für Arbeiten, die das brauchen, passt LaTeX oder Typst besser; siehe [markoto und Overleaf](/de/compare/overleaf) und [markoto und Typst](/de/compare/typst) im Vergleich.
- **Kein Zeichenwerkzeug.** Diagramme schreibst du als Text. Eine Zeichenfläche, auf der du Kästchen verschiebst, gibt es nicht.
- **Sechs Zitierstile.** Literaturverweise aus BibTeX funktionieren ([Zitieren, Literaturverzeichnis und Querverweise](/docs/writing/citations), auf Englisch), aber nur in den eingebauten Stilen.

## Fragen

::faq{json-ld}
---
items:
  - q: Wie füge ich ein Mermaid-Diagramm in Markdown ein?
    a: Beginne einen Codeblock mit drei Backticks und dem Wort mermaid, schreib das Diagramm und schliesse den Block. In markoto erscheint das Diagramm sofort in der Vorschau. Kennst du die Syntax nicht, setzt das Menü Einfügen ein Beispieldiagramm ein.
  - q: Welche Mermaid-Diagramme funktionieren?
    a: Flussdiagramme, Sequenz-, Klassen-, Zustands- und ER-Diagramme, Gantt-Diagramme, Kreisdiagramme, Mindmaps, Git-Graphen und Zeitleisten.
  - q: Erscheinen Diagramme und Formeln im PDF?
    a: Ja. Das PDF entsteht aus denselben Seiten wie die Vorschau. Diagramme und Formeln stehen also dort, wo du sie gesehen hast, und die Beschriftungen der Diagramme sind echter Text.
  - q: Ist die Formelsyntax LaTeX?
    a: Ja, es ist die LaTeX-Syntax für Mathematik, gezeichnet mit KaTeX. Eine Formel im Satz steht zwischen einfachen Dollarzeichen, eine Formel in einer eigenen Zeile zwischen doppelten.
  - q: Funktioniert mein Markdown noch in anderen Editoren?
    a: Meistens. Mermaid-Codeblöcke und Formeln zwischen Dollarzeichen verstehen GitHub und viele Editoren. Wo nicht, erscheinen sie als einfacher Text, und nichts geht verloren.
  - q: Brauche ich ein Konto?
    a: Nein. Schreiben, Vorschau und PDF-Download gehen ohne Anmeldung.
---
::

::cta{title="Schreib ein Dokument mit Diagrammen und Formeln." secondary-label="Dokumentation lesen" secondary-to="/docs/writing/rich-content"}
Dokument anlegen, über das Menü Einfügen ein Diagramm einsetzen und das PDF herunterladen, sobald die Seiten stimmen. Ohne Registrierung.
::
