---
title: Lebenslauf-Vorlage in Markdown, auf einer Seite
description: Lebenslauf-Vorlage in Markdown mit Drucklayout, auf einer Seite. Im Browser bearbeiten, die Seite in der Live-Vorschau prüfen und als PDF herunterladen.
keywords:
  - lebenslauf vorlage
  - lebenslauf vorlage markdown
  - lebenslauf als pdf
  - cv vorlage
  - lebenslauf eine seite
  - markdown resume template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Lebenslauf-Vorlage"
updated: '2026-12-14'
reviewed: true
---

# Lebenslauf-Vorlage in Markdown, auf einer Seite

Ein Lebenslauf in Markdown ist reiner Text: Du legst ihn in einen Ordner, fügst ihn in eine E-Mail ein oder stellst ihn unter Versionskontrolle. Was meist fehlt, ist die Seite. In markoto zeigt die Vorschau den Lebenslauf schon beim Tippen als A4-Seite. Du siehst, wann er zu lang wird, und das PDF hat genau diese Seite.

So öffnet sich die Lebenslauf-Vorlage. Ändere links den Text; die Seite rechts zieht mit.

::try-it{theme="resume" height="760"}
---
source: |
  # Alex Morgan

  **Produktdesignerin** · Hamburg · alex.morgan@example.com · +49 40 1234 5678 · linkedin.com/in/alexmorgan

  <!-- Ein Beispiel-Lebenslauf für eine erfundene Person: Ersetze jede Zeile durch deine eigenen Angaben. Bleibe bei einer Seite; die Vorschau zeigt, wo die Seite endet. -->

  ## Profil

  <!-- Zwei oder drei Sätze: was du machst, für wen, und was du als Nächstes suchst. -->
  Produktdesignerin mit acht Jahren Erfahrung in Unternehmenssoftware für Logistik und Handel. Ich mache aus komplizierten Abläufen Werkzeuge, die Menschen jeden Tag nutzen, und arbeite eng mit Entwicklung und Support zusammen. Ich suche eine leitende Rolle in einem kleinen Produktteam.

  ## Berufserfahrung

  <!-- Neueste Stelle zuerst. Rolle und Firma, dann Ort und Zeitraum, dann zwei bis vier Ergebnisse, mit Zahlen, wo du welche hast. -->

  **Senior Product Designer · Harbourline Software**\
  Hamburg · 2022 – heute

  - Redesign der Buchungs-App für 9000 Lkw-Fahrer geleitet; die Buchungsfehler sanken um ein Drittel.
  - Das Designsystem aufgebaut, das vier Produktteams teilen: 120 Komponenten, dokumentiert in Markdown.
  - Führe jährlich 40 Interviews mit Lagerpersonal und fasse sie jedes Quartal in einem Forschungsbericht zusammen.

  **Product Designer · Northwind Retail**\
  Berlin · 2019 – 2022

  - Den Self-Checkout für 140 Filialen gestaltet; die Kassierzeit sank im Schnitt von 3:10 auf 2:05 Minuten.
  - Usability-Tests vor jedem Release eingeführt und drei Designer darin geschult.

  **UX-Designerin · Studio Kranich**\
  Leipzig · 2017 – 2019

  - Websites und Apps für 12 Kunden umgesetzt, vom Nahverkehr bis zur Regionalbank.

  ## Ausbildung

  - **M.A. Interaction Design**, HAW Hamburg, 2017. Masterarbeit über Fehlermeldungen in Lagersoftware.
  - **B.A. Kommunikationsdesign**, Universität Leipzig, 2015.

  ## Kenntnisse

  - **Design:** Figma, Prototyping, Designsysteme, Barrierefreiheit (WCAG 2.2)
  - **Forschung:** Interviews, Usability-Tests, Umfragen, Journey Maps
  - **Zusammenarbeit mit der Entwicklung:** HTML und CSS, Git, Spezifikationen in Markdown

  ## Sprachen

  Deutsch (Muttersprache) · Englisch (fliessend, C2) · Französisch (gut, B1)
---
::

::cta{title="Starte deinen Lebenslauf mit dieser Seite." label="Diese Vorlage verwenden" template="resume" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Lebenslauf-Vorlage. Das Design „Lebenslauf“ ist dabei.
::

## Was die Vorlage enthält

- **Name und Kontaktzeile.** Dein Name als Überschrift, dann Rolle, Ort, E-Mail, Telefon und ein Link in einer einzigen Zeile.
- **Profil.** Zwei oder drei Sätze dazu, was du machst und was du suchst.
- **Berufserfahrung.** Ein Block pro Stelle, die neueste zuerst: Rolle und Firma, Ort und Zeitraum, dann zwei bis vier Ergebnisse mit Zahlen.
- **Ausbildung, Kenntnisse und Sprachen.** Kurze Listen, damit die Seite Platz für die Berufserfahrung hat.

In jedem Abschnitt steht im Quelltext ein grauer Hinweis, was dorthin gehört. Die Hinweise erscheinen nie auf der Seite oder im PDF. Die Person in der Vorlage ist erfunden; ersetze jede Zeile.

## Für wen die CV-Vorlage gedacht ist

Für alle, die ihren Lebenslauf lieber als Text schreiben, als mit dem Layout einer Textverarbeitung zu kämpfen: Designerinnen, Entwickler, Forschende und alle, die sich in einem Bereich bewerben, in dem ein sauberer einseitiger Lebenslauf erwartet wird. Die Vorlage passt auch, wenn du mehrere Fassungen führst, eine pro Bewerbung, jede als eigenes Dokument.

## So bleibt der Lebenslauf auf einer Seite

Zur Vorlage gehört das Design **Lebenslauf**: Inter in 10 pt, kleine Überschriften mit einer Linie darunter, 16 mm Rand auf A4, ohne Kopfzeile, Seitenzahl oder Titelseite. Damit füllt das Beispiel den grössten Teil der Seite und lässt Platz für ein paar weitere Zeilen.

- **Behalte die Seitenzahl im Auge.** Die Vorschau zeigt, wie viele Seiten das Dokument hat. Steht dort 2, streiche eine oder zwei Zeilen.
- **Verkleinere die Schrift ein wenig.** Stelle im Dokumentdesign den Fliesstext auf 9,5 pt oder den Rand auf 12 mm.
- **Letter statt A4.** Ändere das Seitenformat im Design. Letter ist kürzer als A4, prüfe die Seitenzahl also noch einmal.
- **Eine Seite pro Stellenanzeige.** Dupliziere das Dokument (mit einem Konto) und kürze jede Kopie für die Stelle, auf die du dich bewirbst.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann ich den Lebenslauf als PDF herunterladen?
    a: Ja. Datei › Exportieren › PDF erzeugt das PDF auf dem Server, mit derselben Seite wie in der Vorschau. Du kannst auch die Markdown-Datei herunterladen.
  - q: Brauche ich ein Konto?
    a: Nein. Ohne Konto ist der Lebenslauf ein anonymes Dokument, das alle mit dem Link bearbeiten können und das nach 30 Tagen ohne Änderung gelöscht wird. Mit einem kostenlosen Konto gehört er dir und bleibt privat.
  - q: Kann ich ein Foto einfügen?
    a: Nur mit einem Konto, denn Bilder sind Uploads. Füge das Bild an der gewünschten Stelle ein und lege seine Grösse mit der Syntax für Bildgrössen fest, zum Beispiel eine Breite von 120 Pixeln.
  - q: Kann ich einen zweispaltigen Lebenslauf machen?
    a: Das Design kann das ganze Dokument in zwei Spalten setzen, ein Layout mit Seitenleiste neben der Hauptspalte gibt es aber nicht. Die Vorlage ist bewusst einspaltig; so liest sie sich gut auf Papier und in Bewerbermanagementsystemen.
  - q: Gibt es die Vorlage in anderen Sprachen?
    a: Ja. Wähle die Dokumentsprache im Dialog „Neues Dokument“. Die Lebenslauf-Vorlage gibt es auf Englisch, Deutsch, Französisch, Spanisch, Italienisch, Japanisch und Chinesisch.
---
::

::cta{title="Schreibe deinen Lebenslauf als Text, drucke ihn als Seite." label="Diese Vorlage verwenden" template="resume"}
Kostenlos auf markoto.app, ohne Registrierung.
::
