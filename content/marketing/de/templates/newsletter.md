---
title: Newsletter-Vorlage in Markdown mit PDF-Export
description: Newsletter-Vorlage zum Drucken in Markdown, mit Zeitungskopf, zwei Spalten, Aufmacher, Zitat, Termintabelle und Kurzmeldungen. Als PDF für Vereine und Schulen.
keywords:
  - newsletter vorlage
  - newsletter vorlage pdf
  - vereinszeitung vorlage
  - schulzeitung vorlage
  - newsletter zum ausdrucken
  - newsletter template markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Newsletter-Vorlage"
updated: '2026-12-14'
reviewed: true
---

# Newsletter-Vorlage in Markdown

Ein Newsletter für einen Verein, eine Schule oder eine Nachbarschaft wird oft gedruckt oder als PDF verschickt. Diese Newsletter-Vorlage setzt eine Ausgabe wie eine kleine Zeitung: ein Zeitungskopf mit dem Namen des Newsletters, eine Ausgabezeile, ein Aufmacher mit hervorgehobenem Zitat, eine Termintabelle und eine Reihe von Kurzmeldungen, alles in zwei Spalten.

Unten siehst du eine Ausgabe im Design **Newsletter**. Ändere den Text, und die Spalten werden neu umbrochen.

::try-it{theme="newsletter" height="760"}
---
source: |
  # Der Lindenhof-Bote

  **Ausgabe 4 · November 2026 · Herausgegeben vom Dorfverein Lindenhof**

  ---

  # Die Bäckerei öffnet im März

  Nach zwei Jahren ohne Bäcker gibt es in Lindenhof bald wieder Brot. Die Genossenschaft hat letzte Woche ihr Ziel von 400 Genossenschaftsanteilen erreicht, und der Mietvertrag für die alte Molkerei wurde am Montag unterschrieben.

  > „Wir backen an sechs Tagen pro Woche.“

  Mitglied werden kann man noch bis zum Jahresende. Ein Anteil kostet 450 Euro.

  # Termine zum Vormerken

  | Datum | Zeit | Veranstaltung | Ort |
  |---|---|---|---|
  | Sa, 14. Nov. | 10:00 | Apfelpressen | Dorfplatz |
  | Mi, 18. Nov. | 19:30 | Mitgliederversammlung | Gemeindesaal |

  > [!NOTE]
  > Der Gemeindesaal ist wegen Reparaturen bis zum 16. November geschlossen; die Versammlung findet in der Schule statt.

  # Kurz gemeldet

  - **Müllabfuhr:** Ab Dezember wird dienstags abgeholt.
  - **Chor:** Neue Mitglieder sind am Donnerstagabend willkommen.

  ---

  *Der Lindenhof-Bote erscheint viermal im Jahr. Beiträge an bote@example.org.*
---
::

::page-shots{caption="Die erste Seite der Newsletter-Vorlage: Zeitungskopf, Ausgabezeile und ein Aufmacher in zwei Spalten."}
---
pages:
  - src: /template-thumbs/newsletter.webp
    alt: Erste Seite der Newsletter-Vorlage mit Zeitungskopf, Ausgabezeile und einem zweispaltig gesetzten Aufmacher.
---
::

::cta{title="Starte deine nächste Ausgabe mit dieser Vorlage." label="Diese Vorlage verwenden" template="newsletter" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Newsletter-Vorlage: Text und das Design „Newsletter“ in einem.
::

## Was die Vorlage enthält

- **Zeitungskopf und Ausgabezeile.** Der Dokumenttitel wird zum Namen des Newsletters. Die fette Zeile darunter nennt Nummer, Monat und Herausgeber, und die Linie darunter schliesst den Kopf ab.
- **Aufmacher.** 250 bis 400 Wörter, mit einem Zitat, das einen kurzen Satz aus dem Beitrag in grosser Schrift wiederholt.
- **Zweiter Beitrag.** Ein kürzerer Text, der damit endet, wie die Leserinnen und Leser mitmachen können.
- **Termine zum Vormerken.** Eine Tabelle der Veranstaltungen nach Datum und eine Hinweisbox für eine praktische Mitteilung.
- **Kurz gemeldet.** Kurzmeldungen, die mit einem fetten Stichwort beginnen.
- **Fusszeile.** Wer den Newsletter schreibt, wie oft er erscheint und wohin Beiträge gehen.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: im Editor sichtbar, nie im PDF.

## Was dir Markdown hier bringt

- **Fotos.** Setze mit `![Bildunterschrift.](bild){width=100%}` ein Bild direkt unter eine Schlagzeile. Um Bilder hochzuladen, brauchst du ein Konto.
- **Zwei Spalten**, vom Design vorgegeben, mit der Schlagzeile jedes Artikels über beide Spalten.
- **Mehrere schreiben mit.** Die Kassenwartin trägt die Termine ein, der Redakteur schreibt den Aufmacher, alle gleichzeitig im selben Dokument.

## Den Newsletter verteilen

Lade das PDF herunter und drucke es oder verschicke es per E-Mail. Oder veröffentliche die Ausgabe als Webseite: eine Momentaufnahme unter eigener Adresse, die alle im Browser lesen können, auch auf dem Handy. markoto verschickt keine E-Mails; es erstellt die Ausgabe, verteilen musst du sie selbst.

## Fragen

::faq{json-ld}
---
items:
  - q: Verschickt markoto den Newsletter per E-Mail?
    a: Nein. markoto erstellt die Ausgabe als PDF oder als Webseite. Das PDF oder die Adresse der Seite verschickst du selbst.
  - q: Können mehrere Personen an einer Ausgabe schreiben?
    a: Ja. Alle mit dem Link bearbeiten dasselbe Dokument live und sehen die Cursor der anderen. Kommentare und der Änderungsverlauf sind dabei.
  - q: Kann ich Fotos einfügen?
    a: Ja, mit einem Konto. Ziehe ein Bild ins Dokument oder verwende die Markdown-Syntax für Bilder mit einer Breite. Ohne Konto kannst du keine Bilder hochladen.
  - q: Kann ich dasselbe Layout für die nächste Ausgabe verwenden?
    a: Ja. Dupliziere mit einem Konto die letzte Ausgabe und ersetze den Text, oder behalte das Layout der Vorlage als gespeichertes Design.
---
::

::cta{title="Ein Vereins-Newsletter, der gedruckt wie einer aussieht." label="Diese Vorlage verwenden" template="newsletter"}
Kostenlos auf markoto.app, ohne Registrierung.
::
