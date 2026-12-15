---
title: 'markoto vs. HackMD: eine HackMD-Alternative'
description: 'markoto und HackMD im Vergleich: Grenzen bei der Zusammenarbeit, Folienmodus, GitHub-Synchronisation, PDF-Export, Selbsthosten und Speicherort. Geprüfte Fakten.'
keywords:
  - markoto vs hackmd
  - hackmd alternative
  - hackmd vergleich
  - kollaborativer markdown editor
# The German hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs. HackMD
navOrder: 10
updated: '2026-12-15'
reviewed: true
---

# markoto vs. HackMD

HackMD und markoto sind beide kollaborative Markdown-Editoren im Browser: Mehrere Personen tippen gleichzeitig in derselben Notiz und sehen die Cursor der anderen. Sie unterscheiden sich darin, wofür die Notiz gedacht ist.

**HackMD** ist für Teamnotizen und Dokumentation gemacht: Besprechungsnotizen, Spezifikationen, READMEs, Foliensätze und Bücher aus verknüpften Notizen, mit GitHub-Synchronisation, damit die Notizen beim Code liegen.

**markoto** ist für Dokumente gemacht, aus denen am Ende Seiten werden: Berichte, Paper, Angebote, Handouts. Die Vorschau zeigt das Dokument als Druckseiten, und das PDF stimmt mit dieser Vorschau überein. markoto lässt sich selbst hosten, und markoto.app speichert deine Daten in der EU.

## Funktionen im Vergleich

::compare-facts{competitor="hackmd"}
::

## Wo HackMD besser ist

- **Folienmodus und Buchmodus.** HackMD macht aus einer Notiz einen Foliensatz und verknüpft Notizen zu einem Buch. markoto kann beides nicht.
- **GitHub-Synchronisation.** HackMD pusht Notizen in ein GitHub-Repository (20 Pushes pro Monat im Free-Tarif). markoto hat keine Anbindung an Git oder GitHub; du lädst das Markdown herunter und committest es selbst.
- **Mehr Diagrammarten.** HackMD rendert Graphviz, PlantUML, Vega-Lite, Musiknotation und weitere. markoto rendert nur Mermaid.
- **HTML-Download.** Aus HackMD lassen sich Notizen ausser als Markdown auch als HTML herunterladen.
- **Reife und Zertifizierung.** HackMD ist das länger etablierte Produkt und gibt eine SOC-2-Zertifizierung an. markoto ist neu und hat keine Zertifizierung.

## Wo markoto besser ist

- **Seitenvorschau und PDF in jedem Tarif.** markoto zeigt beim Tippen Seiten in A4 oder Letter, mit Designs für den Druck, Titelseite, Kopf- und Fusszeilen und Seitenzahlen. Das PDF wird auf dem Server aus demselben Layout gerendert. Bei HackMD steht der PDF-Export im Prime-Tarif.
- **Keine Obergrenze für Mitschreibende per Link.** Wer einen Link zum Bearbeiten hat, kann in einem markoto-Dokument mitschreiben, ohne Konto und in jedem Tarif. Ein Workspace fasst im kostenlosen Tarif von markoto.app bis zu 3 Personen, wie der kostenlose Tarif von HackMD (bis zu 3 Teammitglieder und 3 Eingeladene); kostenpflichtige Tarife erlauben mehr.
- **Vorschlagsmodus.** Mitschreibende schlagen Änderungen vor, und wer das Dokument bearbeitet, nimmt sie an oder lehnt sie ab; die Eigentümerin oder der Eigentümer kann Vorschläge verlangen. Der Modus „Suggest edit“ von HackMD ist in der Beta.
- **Verlauf jeder einzelnen Änderung.** markoto zeichnet jede Bearbeitung auf, zeigt, was sich geändert hat, und stellt jeden früheren Stand wieder her: 30 Tage zurück im kostenlosen Tarif auf markoto.app, unbegrenzt, wenn du selbst hostest. Der kostenlose Tarif von HackMD bewahrt die letzten 10 Versionen auf.
- **KI-Schreibassistent.** Der Assistent von markoto bearbeitet das Dokument direkt, antwortet in Kommentaren und kann Dateien nutzen, die du in einen Workspace hochlädst. Er läuft über deinen eigenen KI-Anbieter oder über ein kleines kostenloses Monatskontingent auf markoto.app.
- **Selbsthosten für alle.** markoto ist source-available und wird mit einem Skript und Docker Compose installiert. HackMD bietet den Betrieb auf eigener Infrastruktur im Enterprise-Tarif an.
- **Speicherort in der EU.** markoto.app speichert Dokumente bei OVHcloud in Frankreich und nutzt KI-Anbieter mit Sitz in der EU.
- **Import.** markoto wandelt DOCX, PDF, PPTX, XLSX, HTML und EPUB in Markdown um.

## Wer was wählen sollte

Nimm **HackMD**, wenn deine Notizen beim Code auf GitHub liegen wenn du aus deinen Notizen präsentierst oder wenn du Diagrammtypen über Mermaid hinaus brauchst, etwa Graphviz oder PlantUML.

Nimm **markoto**, wenn das Ergebnis ein sauber gesetztes PDF sein muss, wenn mehr als drei Personen ein Dokument per Link bearbeiten sollen, ohne zu bezahlen, oder wenn deine Daten in der EU oder auf deinem eigenen Server bleiben müssen.

## Von HackMD zu markoto wechseln

Lade eine Notiz aus HackMD als Markdown herunter und öffne sie in markoto mit **Datei › Importieren**, oder füge den Text in ein neues Dokument ein. Standard-Markdown, Tabellen, Fussnoten, KaTeX-kompatible Formeln und Mermaid-Diagramme kommen mit. HackMD-eigene Syntax, etwa Folientrenner oder Einbettungen, erscheint als reiner Text.

## Fragen

::faq{json-ld}
---
items:
  - q: Ist markoto kostenlos?
    a: Ja. markoto.app hat einen kostenlosen Tarif, mit PDF-Export und ohne Begrenzung, wie viele Personen ein Dokument über seinen Link bearbeiten; ein kostenloser Workspace fasst bis zu 3 Personen. Kostenpflichtige Tarife (Pro für eine Person, Team und Business pro Platz für einen Workspace) heben die Limits an. Selbsthosten ist ebenfalls kostenlos.
  - q: Hat markoto einen Folienmodus wie HackMD?
    a: Nein. markoto erzeugt Dokumente mit Seitenlayout und PDFs, keine Foliensätze.
  - q: Kann markoto mit GitHub synchronisieren?
    a: Nein. Du kannst jedes Dokument als Markdown-Datei herunterladen und selbst committen, aber eine automatische Synchronisation gibt es nicht.
  - q: Ist markoto Open Source?
    a: markoto ist source-available unter der Functional Source License (FSL-1.1). Jede Version wechselt zwei Jahre nach ihrer Veröffentlichung zu Apache-2.0. Eine von der OSI anerkannte Open-Source-Lizenz ist das heute nicht.
  - q: Brauche ich ein Konto?
    a: Nein. Du kannst ein Dokument schreiben und teilen, ohne dich anzumelden. Mit einem Konto gehören die Dokumente dir, und du kannst Workspaces und den KI-Assistenten nutzen.
---
::

::cta{title="Probier markoto mit einer deiner HackMD-Notizen aus." secondary-label="Alle Vergleiche" secondary-to="/de/compare"}
Füge das Markdown in ein neues Dokument ein und sieh es dir als Seiten an. Kostenlos auf markoto.app, ohne Registrierung.
::

<!-- Sources for our own periodic fact checks (content/compare/hackmd.yml), not shown on the page:
::compare-sources{competitor="hackmd"}
::
-->

::compare-note{competitor="hackmd"}
::
