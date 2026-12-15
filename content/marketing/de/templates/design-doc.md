---
title: Design-Doc-Vorlage und RFC-Vorlage in Markdown
description: Design-Doc-Vorlage in Markdown mit Statuskopf, Zielen, Vorschlag mit Diagramm, Alternativen, Entscheidungen, Rollout. Mit Kommentaren prüfen, PDF exportieren.
keywords:
  - design doc vorlage
  - rfc vorlage
  - designdokument vorlage
  - technisches konzept vorlage
  - design doc template
  - rfc template markdown
# Menu label once reviewed (group + order come from the English page).
navLabel: "Design-Doc-Vorlage"
updated: '2026-12-15'
reviewed: true
---

# Design-Doc-Vorlage und RFC-Vorlage in Markdown

Ein Design Doc, also ein technisches Konzept, schlägt genau eine Änderung vor. Wer es prüft, kann Abschnitt für Abschnitt zustimmen oder widersprechen. Diese Design-Doc-Vorlage hat die Abschnitte, die dafür nötig sind: Statuskopf, Motivation, Ziele und Nicht-Ziele, den Vorschlag, die geprüften Alternativen, die Entscheidungen, die du brauchst, einen Rollout-Plan, Risiken und offene Fragen.

Unten siehst du ein kurzes Design Doc für eine erfundene Änderung. Das Diagramm ist ein Mermaid-Block, der im Quelltext getippt ist.

::try-it{theme="design-doc" height="760"}
---
source: |
  # E-Mail-Versand über eine Queue

  | | |
  |---|---|
  | **Status** | In Review |
  | **Autorin** | Priya |
  | **Reviewer** | Jonas (Plattform) |
  | **Entscheidung bis** | 2. Dezember 2026 |

  # Zusammenfassung

  Weil wir E-Mails innerhalb des Requests versenden, ist der Checkout langsam, und bei einem Timeout des Anbieters gehen E-Mails verloren. Wir schlagen vor, E-Mails in eine Queue zu stellen und von einem Worker versenden zu lassen.

  # Ziele

  - Checkout-Latenz unter 300 ms im 95. Perzentil.
  - Keine verlorene E-Mail, wenn der Anbieter bis zu einer Stunde ausfällt.

  ## Nicht-Ziele

  - Den E-Mail-Anbieter wechseln.

  # Vorschlag

  ```mermaid
  flowchart LR
    A[Checkout] --> B[(Queue)]
    B --> C[E-Mail-Worker]
    C --> D[Anbieter]
  ```

  # Geprüfte Alternativen

  | | A: Im Request senden | **B: Queue (Vorschlag)** | C: Nichts tun |
  |---|---|---|---|
  | Aufwand | Keiner | 2 Wochen | Keiner |
  | Risiko | Verlorene E-Mails | Gering | Verlorene E-Mails |

  # Entscheidungen

  **E1.** Wir nutzen die bestehende Job-Queue, keinen neuen Dienst.

  # Offene Fragen

  - [ ] Versuchen wir es 24 oder 72 Stunden lang erneut? (Zuständig: Jonas)
---
::

::page-shots{caption="Die erste Seite der Design-Doc-Vorlage: Titelblock und Statuskopf."}
---
pages:
  - src: /template-thumbs/design-doc.webp
    alt: Erste Seite der Design-Doc-Vorlage mit einem Titelblock, einer Statustabelle und dem Abschnitt Zusammenfassung.
---
::

::cta{title="Starte dein Design Doc mit dieser Vorlage." label="Diese Vorlage verwenden" template="design-doc" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „Designdokument / RFC“: Text und das Design „Designdokument / RFC“ in einem. Jeder Abschnitt beginnt mit einem kurzen Hinweis.
::

## Was die Vorlage enthält

- **Statuskopf.** Eine Tabelle mit Status (Entwurf, In Review, Angenommen, Abgelehnt, Ersetzt), Autorinnen und Autoren, Reviewern, Datumsangaben, Tracking-Issue und der Frist für die Entscheidung.
- **Zusammenfassung und Motivation.** Ein Absatz für alle, die sonst nichts lesen, dann der heutige Stand, die Belege und die Rahmenbedingungen.
- **Ziele und Nicht-Ziele.** Ergebnisse, die sich nach dem Rollout überprüfen lassen, und was du bewusst weglässt.
- **Vorschlag.** Ein Überblick mit Diagramm, dann ein Abschnitt pro Teil des Entwurfs: Datenmodell, API, Migration, Fehlerbehandlung.
- **Geprüfte Alternativen.** Eine Vergleichstabelle mit der vorgeschlagenen Variante in Fettschrift, „nichts tun“ eingeschlossen.
- **Entscheidungen.** Die Entscheidungen, denen die Reviewer zustimmen sollen, bezeichnet mit E1, E2, damit Kommentare darauf verweisen können.
- **Rollout, Risiken und offene Fragen.** Phasen mit Abschlusskriterien, eine Risikotabelle und eine Aufgabenliste mit Fragen und Zuständigen.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: im Editor und für den KI-Assistenten sichtbar, nie auf der Seite oder im PDF.

## Das technische Konzept dort prüfen, wo es entsteht

- **Kommentare zu einer Textstelle.** Reviewer markieren einen Satz und kommentieren ihn; du antwortest oder löst den Kommentar an derselben Stelle auf. Die Kommentare bleiben am Text, auch wenn er sich ändert.
- **Gleichzeitig bearbeiten.** Mehrere Autorinnen und Autoren schreiben zur selben Zeit und sehen die Cursor der anderen.
- **Verlauf.** Das Aktivitätsprotokoll zeigt, wer was wann geändert hat, und jeder frühere Stand lässt sich wiederherstellen. Im kostenlosen Tarif von markoto.app reicht der Verlauf 30 Tage zurück; eine selbst gehostete Installation hat keine Begrenzung.
- **Code und Diagramme.** Codeblöcke mit Syntaxhervorhebung, dazu Mermaid für Flussdiagramme, Sequenzdiagramme und mehr, gezeichnet direkt auf der Seite.
- **PDF.** Exportiere ein PDF mit Seiten für das Review-Meeting oder fürs Archiv.

## Fragen

::faq{json-ld}
---
items:
  - q: Können Reviewer einzelne Sätze kommentieren?
    a: Ja. Wer das Dokument bearbeiten darf, kann eine Textstelle markieren und kommentieren, antworten und Kommentare auflösen. Die Kommentare bleiben am Text, auch wenn sich das Dokument ändert.
  - q: Kann ich Diagramme zeichnen?
    a: Ja, mit Mermaid in einem Codeblock. Flussdiagramme, Sequenzdiagramme, Zustandsdiagramme, Gantt-Diagramme und mehr werden auf der Seite gezeichnet, in der Vorschau und im PDF.
  - q: Gibt es eine Synchronisation mit Git oder GitHub?
    a: Nein. Das Dokument liegt in markoto. Du kannst es als Markdown-Datei herunterladen und diese committen.
  - q: Kann ich Entscheidungen festhalten?
    a: Der Abschnitt „Entscheidungen“ und der Statuskopf gehören zum Dokument, und das Aktivitätsprotokoll zeichnet jede Änderung auf. Setze den Status auf „Angenommen“, sobald die Entscheidung gefallen ist, und bewahre das Dokument als Beleg auf.
---
::

::cta{title="Schlag die Änderung in einem Dokument vor, das sich prüfen lässt." label="Diese Vorlage verwenden" template="design-doc"}
Kostenlos auf markoto.app, ohne Registrierung.
::
