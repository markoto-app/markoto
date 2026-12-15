---
title: Markdown-Editor online mit Seitenvorschau
description: 'Markdown-Editor online und Markdown-Viewer in einem: im Browser schreiben, beim Tippen die Druckseiten sehen. Ohne Registrierung, mit Link und PDF.'
keywords:
  - markdown editor
  - markdown editor online
  - online markdown editor
  - markdown viewer
  - markdown editor kostenlos
  - markdown editor mit vorschau
  - online texteditor
# Menu label once reviewed (group + order come from the English page).
navLabel: "Markdown-Editor online"
updated: '2026-12-14'
reviewed: true
---

# Markdown-Editor online, mit Seitenvorschau

Links tippst du Markdown, rechts zeigt die Vorschau den Text als Seiten, so wie sie gedruckt werden. Der Markdown-Editor läuft online im Browser und braucht kein Konto. Probier es gleich hier aus:

::try-it{theme="modern"}
---
source: |
  # Besprechungsnotizen

  **Datum:** 4. November · **Mit:** Maya, Sam

  ## Beschlüsse

  1. Die Beta erscheint am ==Montag==.
  2. Der alte Export bleibt noch eine Version lang.

  ## Aufgaben

  - [ ] Maya: Release Notes schreiben
  - [ ] Sam: PDF auf Letter-Papier prüfen
  - [x] Raum buchen

  | Thema   | Zuständig | Fällig |
  |:--------|:----------|:-------|
  | Beta    | Maya      | Mo     |
  | Preise  | Sam       | Fr     |
---
::

Willst du den Text behalten, macht **Als Dokument öffnen** daraus ein richtiges Dokument mit eigenem Link. Der vollständige Editor hat zusätzlich eine Formatierungsleiste, Menüs, Designs, Kommentare und einen Verlauf.

## Was ohne Konto geht

Auf markoto.app schreibst du sofort los. Ohne Konto kannst du:

- Dokumente erstellen und im vollständigen Editor bearbeiten,
- den Link teilen: Wer ihn hat, liest und schreibt live mit,
- Dateien importieren und Markdown oder ein PDF herunterladen.

Ein Dokument, das ohne Konto entstanden ist, wird nach 30 Tagen ohne Änderung gelöscht. Beim ersten Mal bittet dich markoto, die Nutzungsbedingungen zu akzeptieren, und führt in deinem Browser eine kurze Bot-Prüfung durch.

Mit einem kostenlosen Konto gehören die Dokumente dir und bleiben privat, bis du sie teilst. Dazu kommen Links nur zum Lesen oder mit Passwort, Workspaces für ein Team, Bild-Uploads und der KI-Assistent. Die Limits stehen auf der [Preisseite](/de/pricing).

## Ein Markdown-Viewer, der Seiten zeigt

Die meisten Online-Editoren und Markdown-Viewer zeigen eine einzige lange Webseite. markoto zeigt A4- oder Letter-Seiten mit Rändern, Kopf- und Fusszeilen und Seitenzahlen. So siehst du vor dem Drucken, wo eine Tabelle umbricht oder eine Überschrift landet. Das PDF hat dasselbe Layout.

::tour-clip{scene="write"}
::

## Mehr als einfaches Markdown

Neben CommonMark und GitHub Markdown (Tabellen, Aufgabenlisten, Fussnoten, Hinweisboxen) stellt der Editor LaTeX-Formeln, Mermaid-Diagramme, Code mit Syntaxhervorhebung, ein Inhaltsverzeichnis und Seitenumbrüche dar. Hast du die Syntax nicht im Kopf, fügst du alles über das Menü **Einfügen** ein. Das [Markdown Cheat Sheet](/de/markdown-cheat-sheet) zeigt jedes Beispiel neben seinem Ergebnis.

::flow-strip{id="rich-content" frames="20" caption="Ein Codeblock, eine Hinweisbox, eine Formel und ein Mermaid-Diagramm, beim Tippen dargestellt."}
::

## Einen Link teilen

Jedes Dokument hat seinen eigenen Link. Kopiere ihn im Teilen-Dialog und schick ihn weiter: Wer ihn öffnet, sieht deine Änderungen, während du tippst. Als Eigentümerin oder Eigentümer kannst du den Link auf „Jeder kann ansehen“ stellen oder mit einem Passwort schützen. Der Dialog zeigt den Link auch als QR-Code. Details stehen in der [Dokumentation zum Teilen](/docs/sharing) (auf Englisch).

::flow-strip{id="quick-share" frames="13" caption="Der Teilen-Dialog: oben der Link zum Dokument, darunter der Zugriffsmodus."}
::

## Dein Text bleibt Markdown

Das Dokument ist reines Markdown, und **Datei › Exportieren › Markdown** lädt es als `.md`-Datei herunter. Design und Dokumenteinstellungen stehen in einem kurzen Frontmatter-Block am Anfang. Andere Programme ignorieren ihn, markoto liest ihn beim Import wieder ein. **Datei › Importieren** öffnet `.md`-Dateien und wandelt Word-, PDF-, PowerPoint-, Excel-, HTML- und EPUB-Dateien in Markdown um.

## Grenzen

- **Kein Offline-Modus.** Um ein Dokument zu öffnen, braucht der Editor eine Verbindung. Bricht sie beim Tippen kurz ab, macht das nichts: Deine Änderungen werden synchronisiert, sobald du wieder online bist.
- **Du bearbeitest den Quelltext.** Links steht Markdown-Text mit einer Werkzeugleiste, keine Ansicht wie in einer Textverarbeitung. Die Vorschau lässt sich nicht bearbeiten.
- **Keine Desktop-App.** markoto läuft im Browser, auf dem Computer und auf dem Handy.

Du vergleichst Editoren? So schneidet markoto im Vergleich mit [HackMD](/de/compare/hackmd) und [HedgeDoc](/de/compare/hedgedoc) ab.

## Fragen

::faq{json-ld}
---
items:
  - q: Ist der Markdown-Editor online kostenlos?
    a: Ja. Schreiben, Teilen und Exportieren sind auf markoto.app kostenlos, mit oder ohne Konto.
  - q: Muss ich mich registrieren?
    a: Nein. Du kannst Dokumente ohne Konto erstellen und teilen. Sie werden nach 30 Tagen ohne Änderung gelöscht. Mit einem kostenlosen Konto bleiben deine Dokumente erhalten und privat, bis du sie teilst.
  - q: Wird mein Text gespeichert?
    a: Das Beispiel auf dieser Seite wird nicht gespeichert. Ein Dokument wird beim Tippen auf dem Server gespeichert, und jede Änderung bleibt in seinem Verlauf.
  - q: Können mehrere Personen gleichzeitig schreiben?
    a: Ja. Alle, die den Link öffnen, sehen die Cursor und Änderungen der anderen live, auch ohne Konto.
  - q: Kann ich mein Dokument herunterladen?
    a: Ja, als Markdown-Datei oder als PDF, über das Menü Datei.
  - q: Funktioniert der Editor auf dem Handy?
    a: Ja. Auf dem Handy wechselst du zwischen Schreiben und Seitenvorschau.
---
::

::cta{title="Schreib direkt im Browser." secondary-label="Dokumentation lesen" secondary-to="/docs/getting-started/quick-share"}
Ein neues Dokument ist in wenigen Sekunden offen. Ohne Registrierung.
::
