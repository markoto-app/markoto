---
title: Essay-Vorlage nach APA 7 in Markdown, als PDF
description: Vorlage für Essay und Hausarbeit nach APA 7 in Markdown, mit Titelseite, These, Überschriften, Blockzitaten und Literaturverzeichnis, als PDF.
keywords:
  - essay vorlage
  - apa 7 vorlage
  - apa essay vorlage
  - apa 7 titelseite vorlage
  - hausarbeit vorlage apa
  - essay in markdown schreiben
  - apa essay template
updated: '2026-12-14'
# Menu label once reviewed (group + order come from the English page).
navLabel: "APA-Essay-Vorlage"
reviewed: true
---

# Essay-Vorlage nach APA 7 in Markdown

Ein Essay für eine Lehrveranstaltung muss oft APA 7 folgen: Titelseite mit Name, Institut, Kurs und Dozentin oder Dozent, Text mit doppeltem Zeilenabstand, Überschriften in festgelegtem Stil und ein Literaturverzeichnis mit hängendem Einzug. Die Vorlage setzt das alles für dich, damit deine Zeit in die Argumentation fliesst.

Unten siehst du den Anfang eines Essays im Design **Akademischer Essay (APA)**. Die Titelseite entsteht aus dem Dokumenttitel und den Feldern der Titelseite, der Text beginnt gleich darunter.

::try-it{theme="essay" height="760"}
---
source: |
  # Lernt man mit gedruckten Büchern noch immer besser?

  Viele Studien berichten, dass Menschen gedruckten Text besser verstehen als Text am Bildschirm (Clinton, 2019). Nur wenige fragen, ob der Unterschied bestehen bleibt, wenn die Lesenden an Tablets gewöhnt sind. Dieser Essay vertritt die These, dass es weniger auf das Medium ankommt als auf die Lesegewohnheiten, die es mit sich bringt.

  # Belege aus Experimenten

  Delgado et al. (2018) fassten 54 Studien zusammen und fanden einen kleinen Vorteil für Papier, der mit der Textlänge zunahm.[^1] Der Vorteil verschwand, wenn die Lesenden am Bildschirm Notizen machen konnten.

  > Bildschirme sind nicht schlechter, weil sie Bildschirme sind. Sie sind schlechter, weil wir auf ihnen nur überfliegen.
  > (Fiktiver Autor, 2020, S. 12)

  # Gegenargumente

  Der stärkste Einwand lautet: Überfliegen ist keine Gewohnheit, sondern eine Reaktion auf die Benutzeroberfläche. Trifft das zu, müsste eine bessere Oberfläche den Unterschied aufheben.

  # Fazit

  Das Medium prägt, wie wir lesen. Aber die Lesenden können ändern, wie sie es nutzen.

  # Literaturverzeichnis

  Clinton, V. (2019). Reading from paper compared to screens. *Journal of Research in Reading*, *42*(2), 288-325.

  Delgado, P., Vargas, C., Ackerman, R., & Salmeron, L. (2018). Don't throw away your printed books. *Educational Research Review*, *25*, 23-38.

  [^1]: Die Effektstärke betrug d = 0,21.
---
::

::page-shots{caption="Die erste Seite der Vorlage: die Titelseite mit Name, Institut, Kurs und Dozentin oder Dozent."}
---
pages:
  - src: /template-thumbs/essay.webp
    alt: Titelseite nach APA mit dem Titel der Arbeit, einem Namen, einem Institut einer Universität, einem Kurs und einer Dozentin.
---
::

::cta{title="Starte deinen Essay mit dieser Vorlage." label="Diese Vorlage verwenden" template="essay" secondary-label="Alle Vorlagen" secondary-to="/de/templates"}
Öffnet den Dialog „Neues Dokument“ mit der Vorlage „APA-Essay“: Text und Design in einem. Jeder Abschnitt beginnt mit einem kurzen Hinweis.
::

## Was die Vorlage enthält

- **Titelseite.** Der Titel, dein Name und im Feld für die Zugehörigkeit das Institut und die Universität, Nummer und Name des Kurses sowie die Dozentin oder der Dozent, je in einer eigenen Zeile. Das Datum kommt von der Titelseite. Der Titel steht oben auf Seite 2 noch einmal, die Einleitung braucht deshalb keine Überschrift.
- **Einleitung mit These.** Der Hinweis verlangt einen einzigen Satz, der eine Position bezieht, der man widersprechen könnte.
- **Hauptargumente.** Eine Überschrift pro Argument: eine Behauptung, Belege mit Quellenangaben, und wie die Belege die Behauptung stützen.
- **Gegenargumente.** Der stärkste Einwand, fair wiedergegeben, und deine Antwort darauf.
- **Fazit und Literaturverzeichnis.** Das Literaturverzeichnis beginnt auf einer neuen Seite, mit doppeltem Zeilenabstand und hängendem Einzug.

Die Hinweise unter den Überschriften sind Markdown-Kommentare: Im Editor und für den KI-Assistenten sind sie sichtbar, auf der Seite und im PDF nie.

## Was dir Markdown hier bringt

- **Blockzitate.** Eine Zeile, die mit `>` beginnt, setzt ein Zitat ab 40 Wörtern als Block, ohne Anführungszeichen.
- **Fussnoten** mit `[^1]`, die unten auf der Seite stehen.
- **Überschriften** auf den Ebenen, die APA 7 vorsieht. Das Design setzt sie.

## Was die Vorlage nicht kann

Die Vorlage beginnt mit Quellenangaben im Text, etwa (Autor, Jahr), und einem von Hand geschriebenen Literaturverzeichnis, als Muster. markoto kann beides auch formatieren: Füge deine Quellen im Bereich Literatur hinzu, zitiere sie mit `[@key]` und wähle APA ([Zitieren, Literaturverzeichnis und Querverweise](/docs/writing/citations), auf Englisch). Die APA-Regeln prüft markoto nicht für dich. Weicht ein Layoutdetail im Design von den Vorgaben deines Kurses ab, frag deine Dozentin oder deinen Dozenten. Schriften, Ränder und Kopfzeile änderst du im Dokumentdesign.

## Für wen die Vorlage gedacht ist

Für Studierende, die einen Essay oder eine kurze Hausarbeit nach APA 7 schreiben, auf Deutsch, Englisch, Französisch, Spanisch oder Italienisch (die Vorlage gibt es in allen fünf Sprachen). Teile den Link zum Gegenlesen: Wer das Dokument bearbeiten darf, kann einzelne Stellen kommentieren. Mehr dazu unter [wissenschaftlich schreiben](/de/academic-writing).

## Fragen

::faq{json-ld}
---
items:
  - q: Entspricht das dem APA-7-Format für studentische Arbeiten?
    a: Die Vorlage folgt dem Aufbau einer studentischen Arbeit nach APA 7, mit Titelseite samt Name, Zugehörigkeit, Kurs und Dozentin oder Dozent, Text mit doppeltem Zeilenabstand, Überschriften der Ebene 1 und einem Literaturverzeichnis mit hängendem Einzug. Gleiche die Einzelheiten mit den Vorgaben deines Kurses ab.
  - q: Formatiert markoto meine Quellenangaben?
    a: Ja, wenn du willst. Die Vorlage beginnt mit einem von Hand geschriebenen Literaturverzeichnis, als Muster. Fügst du deine Quellen im Bereich Literatur hinzu und zitierst sie mit [@key], formatiert markoto die Quellenangaben und das Literaturverzeichnis nach APA.
  - q: Können Mitstudierende meinen Entwurf kommentieren?
    a: Ja. Wer das Dokument bearbeiten darf, kann einzelne Stellen kommentieren. Teile den Link mit Bearbeitungsrecht und löse die Kommentare auf, während du sie durchgehst.
  - q: Kann ich den Essay in einer anderen Sprache schreiben?
    a: Ja. Die Vorlage gibt es auf Deutsch, Englisch, Französisch, Spanisch und Italienisch. Die Dokumentsprache wählst du im Dialog „Neues Dokument“.
---
::

::cta{title="Ein APA-Essay, der als fertige Seiten herauskommt." label="Diese Vorlage verwenden" template="essay"}
Kostenlos auf markoto.app, ohne Registrierung.
::
