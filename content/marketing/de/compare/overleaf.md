---
title: 'markoto vs. Overleaf: Markdown statt LaTeX'
description: 'Eine Overleaf-Alternative für Markdown? markoto und Overleaf im Vergleich: Mitschreibende, Änderungen nachverfolgen, Zitate, Verlauf, PDF-Ausgabe und Hosting.'
keywords:
  - overleaf alternative markdown
  - markoto vs overleaf
  - overleaf alternative ohne latex
  - overleaf markdown
# The German hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs. Overleaf
navOrder: 30
updated: '2026-12-15'
reviewed: true
---

# markoto vs. Overleaf

Mit Overleaf und mit markoto schreiben mehrere Personen im Browser an einem Dokument und bekommen daraus ein PDF. Der Unterschied ist die Sprache, in der du schreibst.

**Overleaf** ist ein LaTeX-Editor. Er ist bei wissenschaftlichen Papern, Abschlussarbeiten und Einreichungen bei Zeitschriften weit verbreitet: LaTeX gibt dir genaue Kontrolle über den Satz, Zeitschriftenvorlagen und Literaturverzeichnisse mit BibTeX. Mit einem Paket kannst du in einem LaTeX-Dokument Markdown schreiben, aber das Dokument bleibt LaTeX.

**markoto** ist ein Markdown-Editor. Du schreibst reines Markdown, die Vorschau zeigt es als Druckseiten, und ein Design bestimmt Schriften, Ränder, Spalten, Kopf- und Fusszeilen. Das passt für Berichte, Handouts, Angebote, Abschlussarbeiten und Paper, die keine LaTeX-Vorlage einer Zeitschrift brauchen; Zitate und ein Literaturverzeichnis funktionieren mit BibTeX oder einem Export aus Zotero.

## Funktionen im Vergleich

::compare-facts{competitor="overleaf"}
::

## Wo Overleaf besser ist

- **LaTeX selbst.** Volle Kontrolle über den Satz, jedes LaTeX-Paket und Vorlagen von Zeitschriften und Hochschulen. markoto hat Designs für den Druck und eigenes CSS, aber kein LaTeX.
- **Zitate.** Overleaf arbeitet mit BibTeX, natbib und biblatex, mit jedem Stil, den ein LaTeX-Paket mitbringt, und verbindet sich in bezahlten Tarifen live mit Zotero, Mendeley und ReadCube. markoto liest BibTeX und CSL JSON, schlägt DOIs nach und formatiert sechs eingebaute Stile (APA, Chicago Autor-Jahr, Harvard, IEEE, Vancouver, DIN 1505-2), hat aber keine weiteren Stile und keine Live-Synchronisation mit einer Literaturverwaltung: Du importierst eine Exportdatei.
- **Git und GitHub.** Die bezahlten Tarife von Overleaf synchronisieren Projekte mit Git und GitHub. markoto hat keine Git-Anbindung.
- **Open-Source-Edition.** Die Overleaf Community Edition ist Open Source unter der AGPL-3.0. markoto ist source-available (FSL-1.1, zwei Jahre nach jeder Version Apache-2.0), nicht Open Source im Sinn der OSI.
- **In der Wissenschaft etabliert.** Viele Hochschulen bieten ihren Angehörigen Overleaf an, deshalb haben Mitautorinnen und Mitautoren oft schon ein Konto.

## Wo markoto besser ist

- **Du musst kein LaTeX lernen.** Überschriften, Listen, Tabellen, Fussnoten, Formeln in LaTeX-Syntax (mit KaTeX gerendert) und Mermaid-Diagramme, alles in Markdown.
- **Mitschreibende im kostenlosen Tarif.** Beliebig viele Personen können über den Link zum Bearbeiten in einem markoto-Dokument mitschreiben, ohne Konto, und ein kostenloser Workspace auf markoto.app fasst bis zu 3 Personen. Der kostenlose Tarif von Overleaf erlaubt 1 mitarbeitende Person pro Projekt.
- **Vorschläge im kostenlosen Tarif.** Mitschreibende können Änderungen vorschlagen, die andere annehmen oder ablehnen, wie beim Nachverfolgen von Änderungen. Bei Overleaf gibt es das Nachverfolgen von Änderungen in den bezahlten Tarifen.
- **Verlauf jeder einzelnen Änderung.** markoto zeichnet jede Bearbeitung auf und stellt jeden früheren Stand wieder her: 30 Tage zurück im kostenlosen Tarif auf markoto.app, unbegrenzt, wenn du selbst hostest. Der kostenlose Tarif von Overleaf zeigt die letzten 24 Stunden.
- **Live-Seitenvorschau.** Die Seiten aktualisieren sich beim Tippen; einen Kompilierschritt gibt es nicht.
- **Hosting in der EU.** markoto.app speichert Dokumente bei OVHcloud in Frankreich. Overleaf führt seine Hosting-Anbieter (AWS, Google Cloud, Heroku, MongoDB Atlas) mit Standort USA auf.
- **KI-Schreibassistent.** Eingebaut, über deinen eigenen KI-Anbieter oder ein kleines kostenloses Monatskontingent auf markoto.app.
- **Import.** markoto wandelt DOCX, PDF, PPTX, XLSX, HTML und EPUB in Markdown um.

## Wer was wählen sollte

Nimm **Overleaf**, wenn du bei Zeitschriften oder Konferenzen mit einer LaTeX-Vorlage einreichst, einen Zitierstil brauchst, den markoto nicht hat, oder ohnehin LaTeX schreibst.

Nimm **markoto**, wenn du lieber Markdown schreibst, wenn deine Mitautorinnen und Mitautoren kein LaTeX können, wenn du mit mehr als einer Person zusammenarbeiten willst, ohne zu bezahlen, oder wenn deine Daten in der EU oder auf deinem eigenen Server bleiben müssen.

## Zwischen beiden wechseln

Overleaf-Projekte sind LaTeX, einen direkten Import in markoto gibt es deshalb nicht. Overleaf kann dein Projekt zu einem PDF kompilieren, und markoto kann ein PDF importieren, aber das Ergebnis ist ein Ausgangspunkt, den du aufräumen musst, keine originalgetreue Kopie. In die andere Richtung lädst du ein markoto-Dokument als Markdown herunter und bindest es mit dem Paket `markdown` in ein LaTeX-Projekt ein.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann markoto Overleaf für eine Abschlussarbeit ersetzen?
    a: Oft ja, wenn du keine LaTeX-Vorlage deiner Hochschule brauchst. markoto bietet Zitate aus einer BibTeX-Datei oder einem Zotero-Export in sechs Stilen, nummerierte Abbildungen, Tabellen und Gleichungen mit Querverweisen, Fussnoten, Formeln und ein Inhaltsverzeichnis.
  - q: Unterstützt markoto LaTeX-Formeln?
    a: Ja, innerhalb von Markdown. Formeln im Text und abgesetzte Formeln in LaTeX-Syntax werden in der Vorschau und im PDF mit KaTeX gerendert.
  - q: Kann markoto Änderungen nachverfolgen?
    a: Ja, in jedem Tarif. Im Vorschlagsmodus erscheinen deine Änderungen als Vorschläge, die andere annehmen oder ablehnen, und die Eigentümerin oder der Eigentümer kann Vorschläge verlangen. Ausserdem wird jede Bearbeitung aufgezeichnet: Du siehst, was sich geändert hat, und kannst eine frühere Version wiederherstellen. Bei Overleaf gibt es das Nachverfolgen von Änderungen in den bezahlten Tarifen.
  - q: Ist markoto kostenlos?
    a: Ja. markoto.app hat einen kostenlosen Tarif, mit PDF-Export und ohne Begrenzung, wie viele Personen ein Dokument über seinen Link bearbeiten; ein kostenloser Workspace fasst bis zu 3 Personen. Kostenpflichtige Tarife (Pro für eine Person, Team und Business pro Platz für einen Workspace) heben die Limits an.
---
::

::cta{title="Markdown schreiben, Seiten bekommen." secondary-label="Alle Vergleiche" secondary-to="/de/compare"}
Kostenlos auf markoto.app, ohne Registrierung.
::

<!-- Sources for our own periodic fact checks (content/compare/overleaf.yml), not shown on the page:
::compare-sources{competitor="overleaf"}
::
-->

::compare-note{competitor="overleaf"}
::
