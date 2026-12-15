---
title: Angebotsvorlage in Markdown, als PDF
description: Angebotsvorlage in Markdown mit Titelseite, Zusammenfassung, Vorgehen in Phasen, Zeitplan, Preistabelle, Bedingungen und Unterschriftenfeld, als PDF.
keywords:
  - angebot vorlage
  - angebot erstellen
  - angebot schreiben
  - offerte vorlage
  - angebot vorlage pdf
  - proposal template markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Angebotsvorlage"
updated: '2026-12-14'
reviewed: true
---

# Angebotsvorlage in Markdown

Ein Angebot muss die Fragen des Einkaufs in fester Reihenfolge beantworten: Für wen ist es, was ist das Problem, was machst du, bis wann, für wie viel und zu welchen Bedingungen? Diese Angebotsvorlage hat für jede Frage einen Abschnitt, dazu eine Titelseite, eine Preistabelle, die wie eine Rechnung aussieht, und ein Unterschriftenfeld zum Ausdrucken oder Unterschreiben.

Unten siehst du den Anfang eines Angebots für einen erfundenen Kunden, im Design **Kundenangebot**.

::try-it{theme="proposal" height="760"}
---
source: |
  # Website-Relaunch für Harbourline

  | | |
  |---|---|
  | **Erstellt für** | Harbourline AG, Mara Keller |
  | **Erstellt von** | Northlight Studio, Sam Weber |
  | **Datum** | 19.11.2026 |
  | **Gültig bis** | 31.12.2026 |

  # Zusammenfassung

  Die Website von Harbourline verliert auf dem Handy Besucherinnen und Besucher, und jede Aktualisierung dauert eine Woche. Wir schlagen vor, sie in **10 Wochen** für **38.400 EUR** neu aufzubauen, damit euer Team Änderungen noch am selben Tag veröffentlichen kann.

  # Unser Vorgehen

  ## Phase 1: Inhalt und Struktur (Wochen 1-3)

  - Bestandsaufnahme aller Seiten und ihrer Zugriffe.
  - Neue Sitemap, mit euch abgestimmt.

  ## Phase 2: Umsetzung (Wochen 4-10)

  - Seitenvorlagen, Migration und Livegang.

  # Investition

  | Position | Tage | Tagessatz | Betrag |
  |---|---:|---:|---:|
  | Inhalt und Struktur | 12 | 1.200 | 14.400 |
  | Umsetzung | 20 | 1.200 | 24.000 |
  | **Gesamtsumme (EUR)** | | | **38.400** |

  # Annahme

  Mit ihrer Unterschrift nehmen beide Parteien dieses Angebot und seine Bedingungen an.

  | Harbourline AG | Northlight Studio |
  |---|---|
  | | |
  | Ort, Datum | Ort, Datum |
---
::

::page-shots{caption="Die erste Seite der Angebotsvorlage: die Titelseite mit Titel, Kunde und deiner Firma."}
---
pages:
  - src: /template-thumbs/proposal.webp
    alt: Titelseite der Angebotsvorlage mit einem Titel, dem Namen des Kunden und der Firma, die das Angebot verfasst hat.
---
::

::cta{title="Starte dein Angebot mit dieser Vorlage." label="Diese Vorlage verwenden" template="proposal" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Angebotsvorlage: Text und das Design „Kundenangebot“ in einem. Jeder Abschnitt beginnt mit einem kurzen Hinweis.
::

## Was die Vorlage enthält

- **Titelseite und Eckdaten.** Der Titel, „Erstellt für ...“ und deine Firma auf der Titelseite, dazu eine Tabelle mit Kunde, Verfasserin oder Verfasser, Referenz, Datum und Gültigkeit.
- **Zusammenfassung.** Eine halbe Seite für die Person, die entscheidet: das Problem, dein Vorschlag, die Dauer und der Preis.
- **Ausgangslage und Ziele.** Die Probleme des Kunden in seinen eigenen Worten, dann drei bis fünf Ergebnisse, die sich am Ende überprüfen lassen.
- **Vorgehen, Zeitplan und Investition.** Ein Abschnitt pro Phase mit ihren Lieferergebnissen, eine Termintabelle und eine Preistabelle mit rechtsbündigen Beträgen, Zwischensumme und einer Gesamtsumme unter einer Linie. Optionale Positionen stehen in einer eigenen Tabelle, damit der Hauptpreis vergleichbar bleibt.
- **Bedingungen und Annahme.** Nummerierte Klauseln und ein Unterschriftenfeld mit einer Linie für jede Partei.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: im Editor und für den KI-Assistenten sichtbar, nie auf der Seite oder im PDF.

## Von der Vorlage zum Angebot fürs ganze Team

Ein Angebot musst du nur einmal von Grund auf erstellen, danach verwendest du es wieder. Mit einem Konto duplizierst du ein fertiges Angebot als Ausgangspunkt für das nächste. Müssen in einem Team alle Angebote gleich aussehen, kann ein Workspace ein Angebot als Vorlage bereithalten, die Mitglieder kopieren, und das Workspace-Design sperren; siehe [Angebote für Beratungen und Agenturen](/de/proposal-software-for-consultants).

## Was die Vorlage nicht kann

markoto hat keine elektronische Signatur und keine Zahlungsfunktion: Das Unterschriftenfeld ist zum Ausdrucken da oder zum Unterschreiben auf einer Kopie. Preise tippst du in eine Tabelle; sie rechnet keine Summen aus. Prüfe die Beträge, bevor du das Angebot verschickst.

## Fragen

::faq{json-ld}
---
items:
  - q: Rechnet die Preistabelle die Gesamtsumme aus?
    a: Nein. Tabellen sind reines Markdown, du tippst die Beträge und die Gesamtsumme also selbst. Das Design formatiert sie wie eine Rechnung, mit einer Gesamtsumme unter einer Linie.
  - q: Kann der Kunde in markoto unterschreiben?
    a: Nein. markoto hat keine elektronische Signatur. Exportiere das PDF und unterschreibe es auf Papier oder mit einem Signaturwerkzeug, das du schon nutzt.
  - q: Kann ich mein Logo einfügen?
    a: Ja, mit einem Konto, denn ein Logo ist ein Upload. Titelseite und Kopfzeile haben einen Platz dafür.
  - q: Kann ich dem Kunden einen Link statt eines PDFs schicken?
    a: Ja. Teile das Dokument nur zum Lesen oder veröffentliche es als Webseite. Ein Link lässt sich auch mit einem Passwort schützen, und wo dein Tarif Link-Einstellungen enthält, kann er ein Ablaufdatum bekommen.
---
::

::cta{title="Ein Angebot, das aussieht, als käme es von deiner Firma." label="Diese Vorlage verwenden" template="proposal"}
Kostenlos auf markoto.app, ohne Registrierung.
::
