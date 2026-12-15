---
title: 'markoto vs. Typst: Markdown oder Textsatz?'
description: 'markoto und Typst nebeneinander: Markdown oder Typst-Markup, Zitate, Layoutkontrolle, Kommentare, Zusammenarbeit, Preise und Speicherort. Geprüfte Fakten.'
keywords:
  - markoto vs typst
  - typst alternative
  - typst vs markdown
  - typst markdown
  - typst web app alternative
# The German hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs. Typst
navOrder: 70
updated: '2026-12-15'
reviewed: true
---

# markoto vs. Typst

Beide machen aus reinem Text gut gesetzte PDF-Seiten, und beide haben eine Web-App, in der mehrere Personen gleichzeitig schreiben. Sie verlangen dir aber Unterschiedliches ab.

**Typst** ist eine Satzsprache, eine moderne Alternative zu LaTeX. Du schreibst in Typst-Markup, das eine eigene Syntax für Überschriften, Formeln und Layout hat, dazu eine richtige Skriptsprache mit Funktionen, Schleifen und Bedingungen. Vorlagen bestimmen jedes Detail der Seite, und Typst kümmert sich um Literaturverzeichnisse und Zitate. Der Compiler ist Open Source (Apache-2.0); die Web-App auf typst.app speichert Daten in Deutschland.

**markoto** ist ein Markdown-Editor. Du schreibst das Markdown, das du wahrscheinlich schon kennst, wählst ein Design für den Druck und bekommst Seiten, die mit der Vorschau übereinstimmen. Du musst nichts Neues lernen, hast aber viel weniger Kontrolle über das Layout, als eine Satzsprache sie dir gibt.

## Funktionen im Vergleich

::compare-facts{competitor="typst"}
::

## Wo Typst besser ist

- **Kontrolle über das Layout.** Typst ist eine Programmiersprache für Dokumente: Du kannst Funktionen definieren, über Daten iterieren, Werte berechnen und jedes Layout bauen, das sich jemand für eine Vorlage ausdenken kann. markoto gibt dir Designs, einen Design-Editor und eigenes CSS, aber du kannst das Dokument nicht per Skript steuern.
- **Zitierstile.** Typst liest BibLaTeX-Dateien (`.bib`) und Hayagriva-Dateien und formatiert Zitate in jedem CSL-Stil. markoto liest ebenfalls BibTeX und CSL JSON, formatiert aber nur seine sechs eingebauten Stile (APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver, DIN 1505-2).
- **Vorlagen.** Typst Universe, die Paketsammlung von Typst, bietet Vorlagen für Zeitschriften- und Konferenzbeiträge, Abschlussarbeiten, Berichte, Lebensläufe und Poster. markoto hat etwa zwanzig Dokumentvorlagen und achtzehn Designs für den Druck.
- **Folien.** Typst hat Präsentationsvorlagen, und Pro bringt in der Web-App einen Präsentationsmodus. markoto erzeugt Dokumente, keine Foliensätze.
- **Offline und lokal.** Der Typst-Compiler läuft von der Kommandozeile auf deinem eigenen Computer, und sein Quellcode ist offen. markoto läuft nur im Browser und braucht eine Verbindung.
- **Mehr Ausgabeformate.** PDF, PNG und SVG, dazu HTML als Experiment. markoto exportiert PDF und Markdown.
- **Git-Synchronisation.** Typst Pro synchronisiert Projekte mit GitHub und GitLab (als experimentell gekennzeichnet). markoto hat keine Git-Anbindung.
- **Mehr Platz im kostenlosen Tarif.** 200 MB und bis zu 100 Dateien pro Projekt.

## Wo markoto besser ist

- **Nichts zu lernen.** Wenn du Markdown kannst, kannst du in markoto schreiben. Typst hat eine eigene Syntax, auch eine eigene Formelschreibweise; LaTeX-Formeln lassen sich nicht unverändert einfügen. markoto nutzt die LaTeX-Formelsyntax.
- **Markdown bleibt Markdown.** Dein Text funktioniert in GitHub, in anderen Editoren und in Static-Site-Generatoren. Typst liest Markdown nur über Pakete wie cmarker.
- **Kommentare im kostenlosen Tarif.** Threads, die am Text verankert sind, für alle im Dokument. Bei Typst gibt es Kommentare im Pro-Tarif.
- **Jede Änderung, mit Diff.** markoto zeichnet jede Bearbeitung auf, zeigt, was sich geändert hat, und stellt jeden früheren Stand wieder her: 30 Tage zurück im kostenlosen Tarif auf markoto.app, unbegrenzt, wenn du selbst hostest.
- **Mermaid-Diagramme eingebaut.** Ein Codeblock mit `mermaid` wird zu einem Diagramm auf der Seite.
- **Mitmachen ohne Konto.** Wer den Link hat, kann ein Dokument bearbeiten, wenn die Eigentümerin oder der Eigentümer es erlaubt.
- **KI-Assistent.** Der Assistent von markoto bearbeitet das Dokument, antwortet in Kommentaren und kann Dateien nutzen, die in einen Workspace hochgeladen wurden.
- **Import.** markoto wandelt Word, PDF, PowerPoint, Excel, HTML und EPUB in Markdown um.
- **Selbsthosten für alle.** markoto wird mit Docker Compose auf deinem eigenen Server installiert, kostenlos. Die On-Premises-Web-App von Typst wird Organisationen ab fünf Mitgliedern angeboten.

## Preise

Auf markoto.app kostet der kostenlose Tarif nichts, hat aber Limits (zum Beispiel 30 Tage Verlauf und 3 Mitglieder pro Workspace); Pro hebt sie für 9 Euro oder Schweizer Franken im Monat auf (90 im Jahr), und Team und Business kosten für einen Workspace 12 und 20 pro Platz und Monat ([Preise](/de/pricing)). Selbst gehostete Instanzen haben keine Tariflimits. Die Web-App von Typst ist mit Limits kostenlos; Pro kostet 7,99 $ pro Monat, bei jährlicher Abrechnung weniger. Den aktuellen Jahrespreis findest du auf der [Preisseite von Typst](https://typst.app/pricing/).

## Wer was wählen sollte

Nimm **Typst** für Paper, Abschlussarbeiten und Bücher, bei denen es auf die Kontrolle über das Layout und einen bestimmten Zitierstil ankommt, wenn du dafür gern eine neue Sprache lernst oder wenn du von LaTeX umsteigst.

Nimm **markoto**, wenn du lieber reines Markdown schreibst, wenn dir ein Design für den Druck das Layout gibt, das du brauchst, oder wenn deine Mitautorinnen und Mitautoren Kommentare und Verlauf ohne kostenpflichtigen Tarif brauchen.

## Zwischen beiden wechseln

Einen direkten Konverter gibt es nicht. Typst und Markdown haben gemeinsame Konzepte (Überschriften, Hervorhebung, Listen), aber die Syntax ist verschieden: In Typst ist eine Überschrift `= Titel` und eine Hervorhebung `_Text_`. Ein Markdown-Dokument wandelt das Open-Source-Werkzeug Pandoc nach Typst um; um Typst-Text nach markoto zu bringen, schreibst du das Markup in Markdown um. Exportiere ein markoto-Dokument als Markdown, um es überallhin mitzunehmen.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann Typst Markdown lesen?
    a: Nicht von sich aus. Pakete wie cmarker wandeln Markdown innerhalb eines Typst-Dokuments um. markoto arbeitet direkt mit Markdown.
  - q: Unterstützt markoto Zitate oder BibTeX?
    a: Ja. Importiere eine BibTeX- oder CSL-JSON-Datei (zum Beispiel einen Zotero-Export), füge Werke über ihre DOI hinzu, zitiere sie mit [@key] und wähle APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver oder DIN 1505-2. Andere CSL-Stile gibt es nicht.
  - q: Ist markoto einfacher als Typst?
    a: Für alle, die Markdown können, ja, weil es nichts Neues zu lernen gibt. Typst verlangt, dass du sein Markup lernst, und gibt dir dafür viel mehr Kontrolle über das Layout.
  - q: Wo speichern die beiden Dienste Daten?
    a: markoto.app speichert Daten bei OVHcloud in Frankreich. Typst gibt an, dass seine Web-App Daten in einem Rechenzentrum in Deutschland speichert.
  - q: Ist markoto kostenlos?
    a: Ja. markoto.app hat einen kostenlosen Tarif, einschliesslich Kommentaren, Verlauf, Zusammenarbeit und PDF-Export. Kostenpflichtige Tarife (Pro für eine Person, Team und Business pro Platz für einen Workspace) heben die Limits an. Selbsthosten ist ebenfalls kostenlos.
---
::

::cta{title="Markdown schreiben, Seiten bekommen." secondary-label="Alle Vergleiche" secondary-to="/de/compare"}
Leg ein Dokument an, wähle ein Design für den Druck und lade das PDF herunter. Ohne Registrierung.
::

<!-- Sources for our own periodic fact checks (content/compare/typst.yml), not shown on the page:
::compare-sources{competitor="typst"}
::
-->

::compare-note{competitor="typst"}
::
