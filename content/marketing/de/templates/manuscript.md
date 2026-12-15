---
title: Manuskriptvorlage für Romane in Markdown
description: Manuskriptvorlage in Markdown für Roman oder Erzählband. Titelseite, Motto, Kapitel auf neuen Seiten, Szenenwechsel, und als PDF bereit zum Weitergeben.
keywords:
  - manuskript vorlage
  - romanmanuskript vorlage
  - roman schreiben
  - roman schreiben vorlage
  - manuskript format roman
  - novel manuscript template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Manuskriptvorlage"
updated: '2026-12-14'
reviewed: true
---

# Manuskriptvorlage für Romane in Markdown

Für ein Manuskript gibt es ein paar Formatregeln, die zählen, und viele, die nicht zählen. Diese Manuskriptvorlage hält sich an die wichtigen: eine Titelseite, Kapitel, die auf einer neuen Seite beginnen, ein Trennzeichen zwischen den Szenen und der Buchtitel oben auf den Seiten. Du schreibst deinen Roman in reinem Markdown, und das Design **Buch (Belletristik)** übernimmt das Layout.

Unten siehst du den Anfang eines erfundenen Romans. Ändere den Text, und die Seiten ziehen mit.

::try-it{theme="manuscript" height="760"}
---
source: |
  # Der Salzweg

  > Der Weg vergisst keinen Fuss, der ihn verlassen hat.
  >
  > Altes Sprichwort

  # Die Tochter des Fährmanns

  Mara zählte die Lampen am anderen Ufer zweimal, bevor sie sich eingestand, dass eine fehlte.

  „Vater“, sagte sie. „Beim Stallmeister brennt kein Licht.“

  Er sah nicht von dem Seil auf, das er flickte. „Dann schläft der Stallmeister.“

  * * *

  Um Mitternacht wusste es das ganze Dorf. Am Morgen war die Fähre verschwunden.

  # Was das Wasser behielt

  Am neunten Tag gab der Fluss das Boot zurück, leer, nur ein Mantel lag gefaltet auf der Bank.
---
::

::page-shots{caption="Die erste Seite der Manuskriptvorlage: die Titelseite mit Titel, Untertitel und Autorin oder Autor."}
---
pages:
  - src: /template-thumbs/manuscript.webp
    alt: Titelseite der Manuskriptvorlage mit einem Buchtitel, dem Untertitel „Ein Roman“ und einem Autorennamen.
---
::

::cta{title="Starte dein Manuskript mit dieser Vorlage." label="Diese Vorlage verwenden" template="manuscript" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Romanmanuskript“: Text und das Design „Buch (Belletristik)“ in einem. Du startest mit einer Titelseite, einem Motto, das du weglassen kannst, und zwei Kapiteln.
::

## Was die Vorlage enthält

- **Titelseite.** Titel, Untertitel („Ein Roman“) und Autorin oder Autor, einzustellen unter **Titelseite** im Dokumentdesign. Der Buchtitel steht ausserdem oben auf den Seiten.
- **Motto.** Ein Zitat allein auf einer Seite, mit der Quelle in einem eigenen Absatz. Du kannst es weglassen.
- **Kapitel.** Jedes Kapitel ist eine Überschrift der obersten Ebene, ohne Nummer. Das Design nummeriert die Kapitel, beginnt jedes auf einer neuen Seite und setzt die ersten Wörter in Kapitälchen. Schreibe `[[toc]]` dorthin, wo das Buch ein Inhaltsverzeichnis braucht.
- **Szenenwechsel.** Eine Zeile mit `* * *` oder `---` innerhalb eines Kapitels wird zu drei Sternchen mit Abstand, und der nächste Absatz beginnt ohne Einzug.
- **Hinweise.** Unter jeder Überschrift steht eine kurze Notiz dazu, wie du ein Kapitel beginnst, wie du es beendest und wie du Dialoge setzt. Es sind Markdown-Kommentare: im Editor und für den KI-Assistenten sichtbar, nie auf der Seite.

## Den Roman in markoto schreiben

- **Kapitel verschieben.** Bitte die KI, zwei Kapitel zu tauschen. Sie verschiebt jedes mit all seinen Szenen, in einer einzigen Änderung, die du rückgängig machen kannst.
- **Wörter und Seiten zählen.** Die Statusleiste zeigt die Zahl der Wörter im Dokument und, in der Vorschau, die Zahl der Seiten.
- **Jeder Entwurf bleibt erhalten.** Jede Änderung wird aufgezeichnet, und du kannst einen früheren Stand wiederherstellen. Im kostenlosen Tarif von markoto.app reicht der Verlauf 30 Tage zurück; eine selbst gehostete Instanz hat keine Begrenzung.
- **Eine Datei, die dir gehört.** Der Text ist eine Markdown-Datei, die du jederzeit herunterladen kannst.

## Was die Vorlage nicht kann

Ein Manuskript ist hier ein einziges Dokument. Es gibt keinen Manuskriptordner, der Kapiteldateien zu einem Buch zusammenfügt, keine Pinnwand und keine Schreibziele. markoto erzeugt ein PDF, eine Markdown-Datei und, wenn du willst, eine veröffentlichte Webseite. Einen ausführlicheren Vergleich mit einem Programm, das eigens fürs Romanschreiben gemacht ist, findest du unter [markoto und Scrivener im Vergleich](/de/compare/scrivener). Mehr zum Thema: [Schreibprogramm für Autorinnen und Autoren](/de/novel-writing-software).

## Fragen

::faq{json-ld}
---
items:
  - q: Beginnt jedes Kapitel auf einer neuen Seite?
    a: Ja. Das Design Buch (Belletristik) beginnt jede Überschrift der obersten Ebene auf einer neuen Seite, nummeriert sie und setzt die ersten Wörter in Kapitälchen.
  - q: Wie markiere ich einen Szenenwechsel?
    a: Setze eine Zeile mit * * * oder --- zwischen die Szenen. Das Design macht daraus drei Sternchen mit Abstand und beginnt den nächsten Absatz ohne Einzug.
  - q: Kann ich jedes Kapitel in einer eigenen Datei führen?
    a: Nicht als ein Buch. Ein Manuskript ist ein Dokument, die Kapitel sind Überschriften. Du kannst Kapitel als einzelne Dokumente in einem Ordner ablegen, aber markoto fügt sie nicht zu einem PDF zusammen.
  - q: Können Testleserinnen und Testleser ein Kapitel kommentieren?
    a: Ja. Wer das Dokument bearbeiten darf, kann eine Textstelle kommentieren, antworten und Kommentare auflösen. Mit einem Link nur zum Lesen können Leute lesen, aber nicht kommentieren.
---
::

::cta{title="Schreib das Buch. Um die Seiten kümmert sich die Vorlage." label="Diese Vorlage verwenden" template="manuscript"}
Kostenlos auf markoto.app, ohne Registrierung.
::
