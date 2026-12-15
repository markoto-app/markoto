---
title: 'markoto vs. HedgeDoc: Funktionen, Hosting, Lizenz'
description: 'markoto und HedgeDoc im Vergleich: Lizenz, Selbsthosten, gehostetes Angebot, Folienmodus, PDF-Export und Verlauf. Fakten an der Quelle geprüft.'
keywords:
  - markoto vs hedgedoc
  - hedgedoc alternative
  - markdown editor selbst hosten
  - hedgedoc pdf export
# The German hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs. HedgeDoc
navOrder: 20
updated: '2026-12-14'
reviewed: true
---

# markoto vs. HedgeDoc

HedgeDoc und markoto sind beide Markdown-Editoren für die Zusammenarbeit in Echtzeit, die du auf deinem eigenen Server betreiben kannst.

**HedgeDoc** ist ein Open-Source-Projekt unter der AGPL-3.0, getragen von seiner Community. Es wird oft für gemeinsame Notizen und Folien auf dem eigenen Server eingesetzt. Einen offiziellen gehosteten Dienst gibt es nicht, nur eine Demo-Instanz. Version 1.x ist stabil und wird gewartet; Version 2 ist eine Neuentwicklung, die noch in Arbeit ist.

**markoto** ist source-available und läuft auch als gehosteter Dienst, markoto.app, der die Daten in der EU speichert. Es ist auf Dokumente ausgerichtet, die gedruckt oder als PDF verschickt werden: Die Vorschau zeigt das Dokument als Seiten, und das PDF stimmt damit überein.

## Funktionen im Vergleich

::compare-facts{competitor="hedgedoc"}
::

## Wo HedgeDoc besser ist

- **Open-Source-Lizenz.** HedgeDoc steht unter der AGPL-3.0, einer von der OSI anerkannten Open-Source-Lizenz. markoto nutzt die Functional Source License (FSL-1.1): Du darfst den Code lesen, ändern und selbst hosten, aber nicht als konkurrierenden Dienst anbieten. Jede Version wechselt zwei Jahre nach der Veröffentlichung zu Apache-2.0.
- **Folienmodus.** HedgeDoc zeigt eine Notiz mit reveal.js als Folien. markoto hat keinen Folienmodus.
- **Mehr Diagrammarten.** HedgeDoc rendert neben Mermaid auch Graphviz, Flussdiagramme, Sequenzdiagramme und ABC-Musiknotation. markoto rendert nur Mermaid.
- **HTML-Download.** HedgeDoc speichert Notizen ausser als Markdown auch als HTML.
- **Community-Projekt.** HedgeDoc wird offen von einer Community entwickelt. markoto ist ein neues Produkt, das ein einzelnes Unternehmen entwickelt.
- **Kleinere Installation.** Das Docker-Beispiel von HedgeDoc besteht aus der App und einer Postgres-Datenbank. markoto besteht aus mehreren Diensten (App, Sync-Server, Postgres, Valkey, S3-Speicher, einem KI-Gateway, einem PDF-Renderer und einem Dokumentkonverter) und braucht etwa 6 GB RAM. Wenn du nur gemeinsame Notizen brauchst, hast du mit HedgeDoc weniger zu betreiben.

## Wo markoto besser ist

- **PDF-Export.** markoto rendert auf dem Server ein PDF mit Seitenlayout, mit Designs für den Druck, Titelseite, Kopf- und Fusszeilen und Seitenzahlen. HedgeDoc hat seinen PDF-Export aus Sicherheitsgründen entfernt und empfiehlt die Druckfunktion des Browsers; laut FAQ kommt er frühestens mit HedgeDoc 2.1 zurück.
- **Seitenvorschau und Designs.** markoto zeigt beim Tippen Seiten in A4 oder Letter. Designs legen Schriften, Farben, Ränder und Spalten fest und lassen sich in einem Workspace speichern und teilen.
- **Ein gehostetes Angebot.** Wenn du keinen Server betreiben willst: markoto.app hat einen kostenlosen Tarif und speichert deine Daten in der EU (OVHcloud, Frankreich).
- **Workspaces und Kommentare.** Teams teilen Dokumente in Workspaces mit den Rollen Admin, Bearbeiter und Betrachter und besprechen Textstellen in Kommentar-Threads.
- **KI-Schreibassistent.** Der Assistent von markoto bearbeitet das Dokument, antwortet in Kommentaren und kann Dateien nutzen, die in einen Workspace hochgeladen wurden. Wer selbst hostet, wählt den KI-Anbieter, auch lokale Modelle.
- **Import.** markoto wandelt DOCX, PDF, PPTX, XLSX, HTML und EPUB in Markdown um.

## Wer was wählen sollte

Nimm **HedgeDoc**, wenn du eine von der OSI anerkannte Open-Source-Lizenz brauchst, Folien aus deinen Notizen willst oder den schlanksten Server für gemeinsame Notizen suchst.

Nimm **markoto**, wenn aus deinen Dokumenten ansehnliche PDFs werden müssen, wenn du neben dem Selbsthosten ein gehostetes Angebot willst oder wenn du Workspaces und einen KI-Assistenten im selben Werkzeug haben möchtest.

## Von HedgeDoc zu markoto wechseln

Lade eine Notiz aus HedgeDoc als Markdown herunter und importiere sie mit **Datei › Importieren**, oder füge sie in ein neues Dokument ein. Standard-Markdown, Tabellen, Fussnoten, LaTeX-Formeln und Mermaid-Diagramme kommen mit. HedgeDoc-eigene Syntax, etwa Folientrenner oder Einbettungen, erscheint als reiner Text.

## Fragen

::faq{json-ld}
---
items:
  - q: Ist markoto Open Source wie HedgeDoc?
    a: Nein. markoto ist source-available unter der Functional Source License (FSL-1.1); jede Version wechselt zwei Jahre nach ihrer Veröffentlichung zu Apache-2.0. HedgeDoc ist Open Source unter der AGPL-3.0.
  - q: Kann ich markoto selbst hosten?
    a: Ja, kostenlos. Ein Installationsskript richtet es mit Docker Compose auf einem Linux-Server mit etwa 6 GB RAM ein.
  - q: Kann markoto PDFs exportieren?
    a: Ja. Das PDF wird auf dem Server aus demselben Seitenlayout gerendert, das du in der Vorschau siehst.
  - q: Hat markoto einen Folienmodus?
    a: Nein. markoto erzeugt Dokumente mit Seitenlayout, keine Präsentationen.
---
::

::cta{title="Sieh dir deine HedgeDoc-Notizen als Seiten an." label="Anleitung zum Selbsthosten lesen (auf Englisch)" to="/docs/self-hosting" secondary-label="Alle Vergleiche" secondary-to="/de/compare"}
Oder probier zuerst markoto.app aus: kostenlos, ohne Registrierung.
::

<!-- Sources for our own periodic fact checks (content/compare/hedgedoc.yml), not shown on the page:
::compare-sources{competitor="hedgedoc"}
::
-->

::compare-note{competitor="hedgedoc"}
::
