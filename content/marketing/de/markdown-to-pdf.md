---
title: 'Markdown to PDF: Markdown in PDF umwandeln'
description: 'Markdown to PDF online: Markdown einfügen, als A4-Seiten sehen, PDF herunterladen. Mit Kopf- und Fusszeilen, Seitenzahlen, Titelseite und Inhaltsverzeichnis.'
keywords:
  - markdown to pdf
  - markdown in pdf umwandeln
  - md to pdf
  - markdown pdf online
  - markdown zu pdf konvertieren
  - markdown pdf mit seitenzahlen
  - markdown pdf mit inhaltsverzeichnis
# Menu label once reviewed (group + order come from the English page).
navLabel: "Markdown to PDF"
updated: '2026-12-15'
howTo:
  name: "Markdown mit markoto in PDF umwandeln"
  steps:
    - name: "Markdown einfügen"
      text: "Füge dein Markdown in das Feld auf dieser Seite ein. Für eine .md-Datei legst du ein Dokument an und wählst Datei › Importieren."
    - name: "Seiten prüfen"
      text: "Die Vorschau setzt den Text schon beim Tippen in Druckseiten, mit Kopfzeile und Seitenzahlen."
    - name: "PDF herunterladen"
      text: "Klicke auf PDF herunterladen. Dein Text wird zuerst als Dokument gespeichert, und das PDF hat genau die Seiten der Vorschau."
reviewed: true
---

# Markdown to PDF: Markdown in PDF umwandeln, mit echten Seiten

Füge dein Markdown in das Feld unten ein. Die Vorschau setzt den Text schon beim Tippen in Druckseiten, mit Kopfzeile und Seitenzahlen. Wenn alles stimmt, klickst du auf **PDF herunterladen**: Die Datei hat genau die Seiten der Vorschau.

::try-it{theme="modern" height="600"}
---
source: |
  # Projektbericht

  [[toc]]

  ## Zusammenfassung

  Füge hier dein eigenes Markdown ein. Die Vorschau zeigt es als A4-Seiten, und **PDF herunterladen** liefert dieselben Seiten als Datei.

  ## Ergebnisse

  | Quartal | Bestellungen | Veränderung |
  |:--------|-------------:|------------:|
  | Q1      |        1.240 |           – |
  | Q2      |        1.610 |       +30 % |

  Die Wachstumsrate ist $g = \frac{1610 - 1240}{1240} \approx 0{,}30$.[^1]

  > [!NOTE]
  > Die Kopfzeile zeigt den Titel, die Fusszeile Seite *n* von *gesamt*.

  <!-- pagebreak -->

  ## Nächste Schritte

  - [x] Entwurf schreiben
  - [ ] Design wählen
  - [ ] PDF verschicken

  [^1]: Fussnoten stehen unten auf der Seite, zu der sie gehören.
---
::

Das PDF entsteht auf unserem Server aus einem gespeicherten Dokument. Deshalb speichert **PDF herunterladen** deinen Text zuerst als Dokument. Solange du nur im Feld tippst, wird nichts gespeichert.

## Was im PDF steckt

Ein gewöhnlicher Konverter macht aus Markdown eine einzige lange HTML-Seite und druckt sie. markoto setzt den Text zuerst in Seiten. So siehst und bestimmst du, was wo landet:

- **Seitenformat und Ränder.** A4, A5, Letter oder Legal, hoch oder quer, mit den Rändern, die du festlegst.
- **Kopf- und Fusszeilen.** Links, in der Mitte und rechts je ein Feld für Dokumenttitel, Seitenzahl, Seitenanzahl und Datum, auf Wunsch mit Logo.
- **Eine Titelseite.** Vier Layouts mit Titel, Untertitel, Autorinnen und Autoren, Datum und Logo. Kopfzeile und Seitenzahl bleiben auf der Titelseite weg.
- **Ein Inhaltsverzeichnis mit Seitenzahlen.** Schreib `[[toc]]` an die Stelle, an der es stehen soll.
- **Fussnoten unten auf der Seite**, nicht gesammelt am Schluss.
- **Seitenumbrüche** dort, wo `<!-- pagebreak -->` in einer eigenen Zeile steht.
- **Formeln, Diagramme und Code.** LaTeX-Formeln (KaTeX), Mermaid-Diagramme, Codeblöcke mit Syntaxhervorhebung, Tabellen und Hinweisboxen im GitHub-Stil erscheinen auf der Seite.

::flow-strip{id="polished-pdf" frames="07" caption="Ein heruntergeladenes PDF: die Titelseite und die erste Inhaltsseite, so wie sie in der Vorschau aussahen."}
::

## Das Aussehen ändern, ohne den Text anzufassen

Jedes Dokument hat ein Design: Schriften, Farben, Ränder, Spalten, Tabellen, Kopfzeile, Fusszeile und Titelseite. Zu den mitgelieferten Designs gehören markoto, Modern, arXiv-Preprint, IEEE-Konferenzbeitrag (zweispaltig), Abschlussarbeit, Technische Dokumentation, Unternehmensbericht, Newsletter und Lebenslauf. Wähle eines aus und passe danach jedes Detail an. Vorschau und PDF verwenden dasselbe Design. Reicht keine Einstellung, gibst du dem Dokument eigenes [CSS](/docs/themes/custom-css) mit.

::flow-strip{id="pick-a-theme" frames="05,14"}
---
captions:
  - Das Design „arXiv-Preprint“ setzt den Text in Times im Blocksatz, nummeriert die Abschnitte und stellt den Titel in einen Block oben auf Seite 1.
  - Das Design „markoto“ mit seiner Titelseite: Logo, Titel und Datum, aber keine Seitenzahl.
---
::

Mehr dazu in der Dokumentation (auf Englisch): [Design wählen](/docs/themes/pick-a-theme), [Titelseite bearbeiten](/docs/themes/cover-page), [Schriften, Farben und Seitenlayout](/docs/themes/customize).

## Du hast schon eine .md-Datei?

Leg ein Dokument an, wähle **Datei › Importieren** und dann die Datei. Markdown-Dateien bis 10 MB werden unverändert geladen. Word- (.docx), PDF-, PowerPoint-, Excel-, HTML- und EPUB-Dateien werden zuerst in Markdown umgewandelt (bis 10 MB im kostenlosen Tarif von markoto.app, bis 50 MB in den kostenpflichtigen Tarifen und wenn du selbst hostest). Danach exportierst du mit **Datei › Exportieren › PDF**.

::flow-strip{id="import-existing-document" frames="11" caption="Eine importierte Datei im Editor, daneben die Seitenvorschau."}
::

## Grenzen

- **Das PDF entsteht auf dem Server.** Ein neues PDF dauert ein paar Sekunden; forderst du es ohne Änderungen erneut an, kommt es sofort. Aus einem Netzwerk lassen sich bis zu 10 PDFs pro Minute exportieren. Mit `Cmd/Ctrl + P` druckst du dieselben Seiten stattdessen über den Browser.
- **Rohes HTML wird nicht dargestellt.** HTML-Tags im Markdown erscheinen als Text. Nimm stattdessen Markdown-Syntax oder das Design.
- **Vier Seitenformate.** A4, A5, Letter und Legal. Eigene Seitenformate gibt es nicht.
- **Bilder brauchen ein Konto.** Ohne Konto kannst du keine Bilder in ein Dokument hochladen.
- **Ein Dokument nach dem anderen.** Einen Stapelkonverter hat die Seite nicht. Willst du viele Dokumente per Skript exportieren, nutze mit einem Konto den [MCP-Server](/docs/ai/mcp).

Für wissenschaftliche Arbeiten: der Vergleich von markoto mit [Overleaf](/de/compare/overleaf). Preise und Limits stehen auf der [Preisseite](/de/pricing).

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich Markdown kostenlos in PDF umwandeln?
    a: Ja. Auf markoto.app schreibst du, siehst die Vorschau und lädst PDFs herunter, ohne Konto und ohne zu bezahlen.
  - q: Muss ich mich registrieren?
    a: Nein. Ohne Konto entsteht das PDF aus einem anonymen Dokument, das alle mit dem Link bearbeiten können und das nach 30 Tagen ohne Änderung gelöscht wird. Mit einem kostenlosen Konto gehört das Dokument dir und bleibt privat.
  - q: Kann das PDF Seitenzahlen und ein Inhaltsverzeichnis haben?
    a: Ja. Fuss- oder Kopfzeile können Seitenzahl und Seitenanzahl zeigen, und das mit [[toc]] geschriebene Inhaltsverzeichnis nennt zu jeder Überschrift die Seite.
  - q: Sieht das PDF aus wie die Vorschau?
    a: Ja. Vorschau und PDF entstehen aus demselben Seitenlayout und demselben Design, deshalb brechen die Seiten an denselben Stellen um.
  - q: Welches Markdown wird unterstützt?
    a: CommonMark und GitHub Markdown (Tabellen, Aufgabenlisten, Durchstreichen, Fussnoten, Hinweisboxen), dazu LaTeX-Formeln, Mermaid-Diagramme und einige Erweiterungen wie Hervorhebungen und Definitionslisten. Das Markdown Cheat Sheet listet sie auf.
  - q: Kann ich statt A4 das Format Letter verwenden?
    a: Ja. Das Seitenformat legt das Design fest. Zur Wahl stehen A4, A5, Letter und Legal, jeweils hoch oder quer.
---
::

::cta{title="Mach aus deinem Markdown ein PDF." secondary-label="PDF-Anleitung lesen" secondary-to="/docs/import-export/polished-pdf"}
Dokument anlegen, Text einfügen und das PDF herunterladen, sobald die Seiten stimmen. Ohne Registrierung.
::
