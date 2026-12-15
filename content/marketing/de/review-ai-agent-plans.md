---
title: "Pläne von KI-Agenten im Team reviewen"
description: Claude Code, Cursor oder ein anderer MCP-Agent schreibt seinen Plan in markoto. Dein Team kommentiert die gerenderte Seite, der Agent liest die Kommentare.
keywords:
  - ki agenten pläne prüfen
  - claude code plan review
  - cursor plan review
  - mcp dokument review
  - ki spezifikation kommentieren
  - review ai agent plans
# Menu label once reviewed (group + order come from the English page).
navLabel: "Agenten-Pläne prüfen"
updated: '2026-12-14'
reviewed: true
---

# Pläne und Specs von KI-Agenten im Team reviewen

Ein Coding-Agent schreibt einen Plan, eine Spezifikation oder einen Entwurf in eine Markdown-Datei in deinem Repository. Dort liest das sonst niemand. markoto gibt dem Plan einen Ort, an dem Menschen ihn lesen können: Der Agent schreibt ihn über MCP in ein Dokument, dein Team liest ihn als gerenderte Seite und kommentiert die Sätze, mit denen es nicht einverstanden ist. Der Agent liest die Kommentare und überarbeitet den Plan.

## Der Ablauf

1. **Der Agent schreibt den Plan.** Über den MCP-Server legt er ein Dokument mit dem Markdown als Inhalt an und gibt dir den Link.
2. **Das Team liest die Seite.** Das Markdown erscheint als Seite mit Überschriften, Tabellen, Aufgabenlisten und Diagrammen, nicht als Quelltext. Sie öffnet sich im Browser, ohne Installation.
3. **Das Team kommentiert.** Satz markieren, kommentieren, eine Kollegin oder einen Kollegen erwähnen. Mehrere Reviewer können das gleichzeitig tun; jeder Kommentar hängt an der Stelle, um die es geht.
4. **Der Agent liest die Kommentare.** Du sagst dem Agenten, er soll im Dokument nachsehen. Er liest jeden Thread samt dem Zeilenbereich, an dem er hängt, den Antworten und der Angabe, ob er aufgelöst ist.
5. **Der Agent überarbeitet und antwortet.** Er schreibt die betroffenen Abschnitte neu, antwortet im Thread und löst die Threads auf, die er erledigt hat. Seine Änderungen siehst du im offenen Dokument ankommen, gekennzeichnet mit deinem MCP-Client, und du kannst die frühere Fassung wiederherstellen.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Ein Kommentar an der Stelle, um die es geht.
  - Eine Antwort darunter, sichtbar, sobald sie abgeschickt ist. In diesem Ablauf kann sie von deinem Agenten kommen.
---
::

## Welche Werkzeuge der Agent verwendet

Der MCP-Server von markoto stellt für diesen Ablauf die folgenden Werkzeuge bereit. Welche davon dein Client sieht, hängt von den Scopes des Tokens ab.

| Schritt | Werkzeug | Scope |
|---|---|---|
| Plan schreiben | `create_document` (mit dem Markdown als Anfangstext), `insert_markdown` | `documents:write` |
| Langen Plan lesen | `outline`, `read_section`, `view_document` | `documents:read` |
| Feedback lesen | `read_comments`: Thread-IDs, Zeilenbereich, Status (aufgelöst oder nicht), Texte und Antworten | `documents:read` |
| Überarbeiten | `replace_section`, `edit_lines`, `replace_text`, `move_section` | `documents:write` |
| Antworten | `reply_to_comment`, `resolve_comment`, `create_comment` | `documents:write` |
| Layout prüfen | `view_pages` (Bilder der Druckseiten), `export_document_as_pdf` | `documents:read` |

`replace_section` fasst nur die geänderten Wörter an. Kommentare zu Text, den der Agent stehen lässt, bleiben deshalb an ihrem Platz. Das Werkzeug kann eine Änderung auch ablehnen, wenn der Abschnitt sich geändert hat, seit der Agent ihn gelesen hat.

## Deinen Agenten verbinden

In Claude Code genügt ein Befehl. Dazu brauchst du ein persönliches Zugriffstoken; du erstellst es im Profilmenü unter **Integrationen (MCP)**:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Cursor und andere Clients verwenden dieselbe URL und denselben Header. Die Einzelheiten stehen auf der Seite zum [MCP-Server](/de/mcp-document-server) und in der [MCP-Dokumentation](/docs/ai/mcp) (auf Englisch). Ein Token handelt in deinem Namen und darf nie mehr als du: Ein Dokument, das du nicht öffnen kannst, kann auch das Token nicht öffnen.

## Was du vorher wissen solltest

- **Schreiben setzt Schreibzugriff voraus.** Im kostenlosen Tarif von markoto.app kann der MCP-Server nur lesen (100 Werkzeugaufrufe pro Tag): Ein Agent kann ein Dokument und seine Kommentare lesen, aber weder den Plan anlegen noch antworten. Schreibzugriff über MCP gehört zu den kostenpflichtigen Tarifen (ab Pro). Auf einer selbst gehosteten Instanz funktioniert der ganze Ablauf schon heute, ohne Tageslimit.
- **Der Agent wird nicht benachrichtigt.** Der MCP-Server beantwortet Werkzeugaufrufe und schickt von sich aus nichts. Sag dem Agenten, er soll die Kommentare lesen, wenn das Review abgeschlossen ist.
- **Wer kommentieren will, braucht Bearbeitungsrechte.** Teile das Dokument mit einem Workspace oder über einen Link mit Bearbeitungsrechten. Mit einem Link nur zum Lesen lässt sich der Plan lesen, aber nicht kommentieren.
- **Das Modell des Agenten ist deine Sache.** Der Agent denkt in deinem MCP-Client, mit dessen eigenen Einstellungen für Bestätigungen. markoto fragt nicht bei jedem Werkzeugaufruf nach.
- **Alles wird festgehalten.** Der Tab „Aktivität“ zeigt, was dein MCP-Client geändert hat, mit Diff und der Schaltfläche „Wiederherstellen“.

## Warum ein Dokument und keine Datei

- **Eine Seite, die sich reviewen lässt.** Tabellen, Aufgabenlisten, Formeln und Mermaid-Diagramme werden dargestellt. Das Review findet auf der Seite statt, nicht im rohen Markdown.
- **Kommentare zu einzelnen Sätzen.** Reviewer diskutieren eine bestimmte Zeile, und der Thread bleibt daran hängen, auch wenn der Agent den Text darum herum umschreibt.
- **Live.** Du siehst die Änderungen des Agenten, während sie ankommen, wie bei jeder anderen Person im Dokument.
- **Verlauf.** Stelle den Plan so wieder her, wie er vor der Überarbeitung durch den Agenten war.
- **PDF oder Webseite.** Exportiere den fertigen Plan als PDF oder veröffentliche ihn als Webseite nur zum Lesen.

Wenn du mit einer festen Struktur anfangen willst: Die Vorlage **[Designdokument / RFC](/de/templates/design-doc)** hat einen Statuskopf, Ziele, Alternativen, Entscheidungen und Risiken. Sag dem Agenten, er soll das Dokument mit `create_document` und der ID der Vorlage daraus anlegen.

## Was markoto nicht kann

- **Keine Git-Synchronisierung.** Der Plan liegt in markoto. Wenn er fertig ist, lädst du ihn als Markdown herunter und committest die Datei.
- **Keine Freigaben.** Du kannst im Dokument eine Statuszeile setzen, einen Freigabe-Workflow gibt es aber nicht.
- **Kein Push an den Agenten.** Er liest die Kommentare, wenn du ihn dazu aufforderst.
- **Nur persönliche Zugriffstoken.** Eine Anmeldung per OAuth gibt es für MCP-Clients nicht.

## Fragen

::faq{json-ld}
---
items:
  - q: Kann mein Agent die Kommentare meines Teams lesen?
    a: Ja. Das Werkzeug read_comments liefert jeden Thread eines Dokuments mit dem Zeilenbereich, an dem er hängt, dem Status (aufgelöst oder nicht), den Kommentartexten und den Antworten. Es braucht den Scope documents:read.
  - q: Kann der Agent auf einen Kommentar antworten und ihn auflösen?
    a: Ja, mit reply_to_comment und resolve_comment; beide brauchen documents:write. Auf markoto.app kann MCP im kostenlosen Tarif nur lesen. Zum Schreiben brauchst du also einen kostenpflichtigen Tarif (ab Pro) oder eine selbst gehostete Instanz.
  - q: Welche Agenten funktionieren?
    a: Jeder MCP-Client, der sich über HTTP mit einem Authorization-Header mit einem Remote-Server verbinden kann, zum Beispiel Claude Code, Claude Desktop und Cursor, oder deine eigenen Skripte.
  - q: Erfährt der Agent, wenn jemand kommentiert?
    a: Nein. Der Server beantwortet Werkzeugaufrufe und verschickt keine Benachrichtigungen. Bitte den Agenten, die Kommentare zu lesen, wenn das Review abgeschlossen ist.
  - q: Sieht das Team, was der Agent geändert hat?
    a: Ja. Seine Änderungen erscheinen live bei allen, die das Dokument offen haben. Der Tab „Aktivität“ ordnet sie deinem MCP-Client zu, mit Diff und der Schaltfläche „Wiederherstellen“.
  - q: Wird mit einem Git-Repository synchronisiert?
    a: Nein. markoto hat keine Git-Integration. Lade den fertigen Plan als Markdown herunter und füge ihn selbst zu deinem Repository hinzu.
---
::

::cta{title="Gib deinem Agenten einen Ort zum Schreiben, den dein Team reviewen kann." secondary-label="MCP-Server für Dokumente" secondary-to="/de/mcp-document-server"}
Registriere dich, erstelle unter „Integrationen“ ein Token und verbinde deinen Client. Auf einer selbst gehosteten Instanz funktioniert der ganze Ablauf schon heute.
::
