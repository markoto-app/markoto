---
title: Kollaborativer Markdown-Editor für Teams
description: Markdown gemeinsam in Echtzeit schreiben - Live-Cursor, Kommentare, jede Änderung mit Diff und Wiederherstellung, Workspaces mit Rollen. Kostenlos.
keywords:
  - kollaborativer markdown editor
  - markdown gemeinsam bearbeiten
  - gemeinsam schreiben online
  - markdown editor für teams
  - online texteditor
  - google docs alternative
  - etherpad alternative
# Menu label once reviewed (group + order come from the English page).
navLabel: "Gemeinsam bearbeiten"
updated: '2026-12-15'
reviewed: true
---

# Kollaborativer Markdown-Editor: gemeinsam schreiben in Echtzeit

Schick den Link zu einem Dokument weiter, und alle, die ihn öffnen, schreiben gleichzeitig am selben Text. Wer Etherpad kennt, kennt das Prinzip: ein Link, alle tippen mit. Ihr seht gegenseitig eure Cursor und Namen, Änderungen erscheinen beim Tippen, und es gibt weder einen Speichern-Knopf noch Merge-Konflikte. Kommentare, ein lückenloser Verlauf und Workspaces mit Rollen gehören dazu.

::tour-clip{scene="collab"}
::

## Gleichzeitig schreiben

Zwei Personen können im selben Absatz tippen, ohne einander zu überschreiben: markoto führt die Änderungen laufend zusammen. Die Leiste oben zeigt, wer gerade im Dokument ist, und jede Person hat einen Cursor in ihrer eigenen Farbe. Das geht auch ohne Konto: Ein anonymes Dokument können alle bearbeiten, die den Link haben.

::flow-strip{id="two-writers-one-document" frames="07,10"}
---
captions:
  - Ein Absatz, den eine zweite Person tippt, erscheint im Editor der ersten. Die Avatare oben zeigen, wer im Dokument ist.
  - Ein Kommentar der zweiten Person erscheint in der Seitenleiste, verankert an der Zeile, um die es geht.
---
::

## In Kommentaren diskutieren

Markiere eine Textstelle und schreib einen Kommentar dazu. Der Thread hängt an diesen Wörtern und wandert mit, wenn sich der Text darum herum ändert. Andere antworten darunter, und in einem Workspace erwähnst du Mitglieder mit `@`. Ein aufgelöster Thread verschwindet aus dem Blickfeld, bleibt aber lesbar. Ist der KI-Assistent eingerichtet, bittest du ihn mit `@markoto` in einem Kommentar um eine Antwort oder um die Änderung selbst.

::flow-strip{id="have-a-discussion" frames="11,15"}
---
captions:
  - Eine Antwort erscheint unter dem Kommentar, sobald sie abgeschickt ist.
  - Aufgelöste Threads wandern in einen eigenen Bereich und bleiben dort lesbar.
---
::

## Jede Änderung, mit Diff

Der Tab „Aktivität“ führt jede Bearbeitung auf: wer sie gemacht hat, wann, und wie viele Zeilen sich geändert haben. Öffne einen Eintrag, und du siehst den Diff. Kommentare, Änderungen an Titel und Design und die Bearbeitungen der KI stehen in derselben Liste. **Wiederherstellen** setzt das Dokument für alle auf den Stand direkt vor einer Änderung zurück. Auch die Wiederherstellung steht danach in der Liste und lässt sich also ebenfalls rückgängig machen. Im kostenlosen Tarif von markoto.app reicht der Tab „Aktivität“ 30 Tage zurück; kostenpflichtige Tarife und selbst gehostete Installationen haben keine Begrenzung.

::flow-strip{id="see-what-changed-in-past-edits" frames="05" caption="Ein geöffneter Eintrag im Tab „Aktivität“ mit seinem Diff: neue Zeilen grün, entfernte rot."}
::

::flow-strip{id="restore-an-earlier-version" frames="09" caption="Nach einer Wiederherstellung: Der Text ist zurück, und die Wiederherstellung steht wie jede andere Änderung im Tab „Aktivität“."}
::

Mehr dazu in der Dokumentation (auf Englisch): [Änderungen ansehen](/docs/import-export/see-changes) und [eine frühere Version wiederherstellen](/docs/import-export/restore).

## Workspaces und Rollen

In einem Workspace liegen die Dokumente eines Teams. Du lädst Leute per E-Mail ein, und sie sind dabei, sobald sie die Einladung annehmen. Es gibt drei Rollen: **Admins** verwalten die Mitglieder und den Workspace, **Bearbeiter** schreiben und kommentieren, **Betrachter** lesen. Ein Workspace hat immer mindestens einen Admin.

::flow-strip{id="roles-inside-a-workspace" frames="08" caption="Die Mitgliederliste: Jede Person hat eine Rolle, und ein Admin ändert sie über das Feld neben dem Namen."}
::

Dokumente ausserhalb eines Workspace teilst du per Link. Die Eigentümerin oder der Eigentümer wählt eine von vier Einstellungen: privat, alle mit dem Link können bearbeiten, alle mit dem Link können lesen, oder mit Passwort geschützt. Mehr dazu in der Dokumentation zum [Teilen](/docs/sharing) und zu [Workspaces](/docs/workspaces).

## Vorschlagen statt bearbeiten

Wechsle von **Bearbeiten** zu **Vorschlagen**, und deine Änderungen erscheinen als Vorschläge: Ergänzungen unterstrichen, Löschungen durchgestrichen. Wer das Dokument bearbeitet, nimmt jeden Vorschlag an oder lehnt ihn ab, und zu jedem Vorschlag kann es einen kurzen Antwort-Thread geben. Die Eigentümerin oder der Eigentümer kann von allen Vorschläge verlangen, etwa wenn eine Kundin oder ein Betreuer einen Entwurf prüft. Mehr dazu in der Dokumentation (auf Englisch): [Änderungen vorschlagen und prüfen](/docs/collaborate/suggestions).

## Die KI schreibt sichtbar mit

Wenn der KI-Assistent ein Dokument bearbeitet, kommt er dazu wie eine weitere Person: Sein Cursor und seine Änderungen erscheinen live bei allen, im Rot von markoto, und seine Bearbeitungen stehen im Verlauf wie die aller anderen. Was er geändert hat, kannst du wiederherstellen. Für die KI brauchst du ein Konto. Auf markoto.app läuft sie mit einem kleinen Monatskontingent oder mit [deinem eigenen KI-Anbieter](/docs/ai/provider).

## Was markoto nicht kann

- **Kein Offline-Modus.** Um ein Dokument zu öffnen, brauchst du eine Verbindung. Eine kurze Unterbrechung beim Tippen schadet nicht: Deine Änderungen werden synchronisiert, sobald du wieder online bist.
- **Markdown, keine Textverarbeitung.** Alle bearbeiten den Markdown-Quelltext; die Seitenvorschau steht daneben.

## Für dein Team selbst betreiben

markoto läuft auch auf deinem eigenen Server, mit Anmeldung über den Identity Provider deiner Firma. Mehr dazu unter [markoto selbst hosten](/de/self-hosted-markdown-editor).

Du vergleichst gerade Werkzeuge oder suchst eine Google-Docs-Alternative? So schneidet markoto im Vergleich mit [HackMD](/de/compare/hackmd), [HedgeDoc](/de/compare/hedgedoc) und [Google Docs](/de/compare/google-docs) ab. Was der kostenlose Tarif umfasst, steht auf der [Preisseite](/de/pricing).

## Fragen

::faq{json-ld}
---
items:
  - q: Ist die Zusammenarbeit in Echtzeit kostenlos?
    a: Ja. Gleichzeitiges Bearbeiten, Kommentare und der Verlauf gehören auf markoto.app zum kostenlosen Tarif, und anonyme Dokumente lassen sich ohne Konto gemeinsam bearbeiten.
  - q: Wie viele Personen können ein Dokument gleichzeitig bearbeiten?
    a: Pro Dokument gibt es keine Obergrenze. Mitmachen können alle, die einen Link zum Bearbeiten haben oder im Workspace die Rolle Bearbeiter haben. Im kostenlosen Tarif von markoto.app fasst ein Workspace bis zu 3 Personen (Mitglieder plus offene Einladungen); kostenpflichtige Tarife erlauben mehr, und eine selbst gehostete Installation hat keine solche Begrenzung.
  - q: Brauchen die anderen ein Konto?
    a: Nicht für ein Dokument, das per Link zum Bearbeiten oder Lesen geteilt ist. Wer einem Workspace beitreten will, braucht ein Konto mit der eingeladenen E-Mail-Adresse.
  - q: Sehe ich, wer was geändert hat?
    a: Ja. Der Tab Aktivität führt jede Änderung mit Person und Zeitpunkt auf, zeigt den Diff und kann das Dokument auf den Stand vor einer beliebigen Änderung zurücksetzen (30 Tage zurück im kostenlosen Tarif von markoto.app).
  - q: Gibt es einen Vorschlagsmodus oder „Änderungen nachverfolgen“?
    a: Ja. Im Modus Vorschlagen erscheinen deine Änderungen als Vorschläge, und die Personen, die das Dokument bearbeiten, nehmen jeden einzeln an oder lehnen ihn ab. Die Eigentümerin oder der Eigentümer kann auch verlangen, dass alle Vorschläge machen, statt direkt zu bearbeiten. Zudem bewahrt der Verlauf jede Version auf, sodass sich jede Änderung nachträglich prüfen und rückgängig machen lässt.
  - q: Können wir markoto selbst hosten?
    a: Ja. markoto wird mit Docker Compose und einem einzigen Skript auf einem Linux-Server installiert, mit Anmeldung über deinen eigenen OpenID-Connect-Anbieter.
---
::

::cta{title="Schreibt ab sofort gemeinsam." secondary-label="Dokumentation zur Zusammenarbeit" secondary-to="/docs/collaborate/live-collab"}
Erstelle ein Dokument und verschick den Link. Dein Gegenüber braucht kein Konto.
::
