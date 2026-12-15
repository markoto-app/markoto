---
title: MCP-Server für gemeinsame Markdown-Dokumente
description: Verbinde Claude Desktop, Cursor oder eigene Skripte per MCP mit markoto. Dein KI-Agent liest und bearbeitet Markdown-Dokumente, und alle sehen live zu.
keywords:
  - mcp server
  - mcp server dokumente
  - markdown mcp server
  - claude desktop mcp server
  - cursor mcp markdown
  - ki agent dokumente bearbeiten
# Menu label once reviewed (group + order come from the English page).
navLabel: "MCP-Server für Agenten"
updated: '2026-12-15'
reviewed: true
---

# Ein MCP-Server für gemeinsame Dokumente

Über das Model Context Protocol (MCP) rufen KI-Apps wie Claude Desktop, Cursor und Claude Code Werkzeuge anderer Dienste auf. markoto betreibt einen MCP-Server unter `https://markoto.app/mcp`. Verbinde deinen Agenten damit, und er kann deine Markdown-Dokumente auflisten, lesen und bearbeiten, sie kommentieren, ihr Design ändern und sie als PDF exportieren. Er arbeitet mit denselben Werkzeugen wie der eingebaute Assistent von markoto.

Der Unterschied zu einem MCP-Server, der auf Dateien arbeitet: Die Dokumente sind live. Bearbeitet dein Agent eines, sehen alle, die es offen haben, die Änderung eintreffen, als würde eine weitere Person tippen. Der Verlauf hält sie als Änderung deines Agenten fest.

## In drei Schritten verbinden

1. **Melde dich an** bei markoto.app (MCP braucht ein Konto) und öffne im Profilmenü **Integrationen (MCP)**.
2. **Erstelle ein Token.** Gib ihm einen Namen („Claude Desktop auf dem Laptop“) und klicke auf **Erzeugen**. Kopiere das Token: Es beginnt mit `mkt_` und wird nur einmal angezeigt.
3. **Trag den Server in deinem Client ein**, mit der URL und dem Token als Bearer-Header. Die Seite „Integrationen“ zeigt dieses Snippet mit deinem Token:

```json
{
  "mcpServers": {
    "markoto": {
      "url": "https://markoto.app/mcp",
      "headers": { "Authorization": "Bearer <your-token>" }
    }
  }
}
```

In Claude Code genügt ein Befehl:

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Wohin die Konfiguration gehört, hängt vom Client und seiner Version ab. Schau deshalb in der MCP-Dokumentation deines Clients nach, wie er einen Remote-Server mit Header einbindet. Die Einzelheiten stehen auf der [MCP-Seite der Dokumentation](/docs/ai/mcp) (auf Englisch).

## Was dein Agent tun kann

markoto bietet 49 Werkzeuge an. Welche davon ein Client sieht, hängt von den Scopes des Tokens ab; ein neues Token bekommt alle vier.

| Scope | Werkzeuge |
|---|---|
| `documents:read` | Deine Dokumente und Ordner und die eines Workspace auflisten; über Dokumente hinweg suchen; ein Dokument, eine Gliederung oder einen Abschnitt lesen, mit Zeilennummern; Kommentare, das Design, den Projektkontext und das Aktivitätsprotokoll lesen und im Aktivitätsprotokoll suchen; die offenen Vorschläge eines Dokuments auflisten; Seiten zählen; gerenderte Seiten und Bilder ansehen; als Markdown oder PDF exportieren |
| `documents:write` | Dokumente erstellen, duplizieren und verschieben, Ordner erstellen; Dokumente bearbeiten (Zeilen einfügen, ersetzen und bearbeiten, alles ersetzen, Abschnitte verschieben, tauschen, löschen oder neu nummerieren), den Titel setzen, das Design ändern, ein Design speichern; Kommentare hinzufügen, beantworten, auflösen und löschen; Änderungen als Vorschläge einbringen und Vorschläge annehmen oder ablehnen; ein Bild für ein Dokument generieren |
| `knowledge:read` | Die Wissensdateien der Workspaces durchsuchen und lesen, in denen du Mitglied bist |
| `web:fetch` | Im Web suchen und eine Webseite lesen |

Das Rendern ist der Teil, den eine blosse Markdown-Datei einem Agenten nicht bieten kann: `view_pages` liefert Bilder der gedruckten Seiten. Der Agent prüft damit, wo eine Tabelle umbricht oder ob Seite 3 zu dicht ist. `export_document_as_pdf` liefert die fertige Datei.

Willst du den Server für eine Review-Schleife nutzen, in der ein Agent einen Plan schreibt und dein Team ihn kommentiert, lies [Pläne von KI-Agenten prüfen](/de/review-ai-agent-plans).

## Änderungen, die du siehst und zurücknehmen kannst

Dein Agent tritt dem Dokument als eigene Person bei. Die Änderung erscheint live in jedem offenen Editor. Das [Aktivitätsprotokoll](/docs/import-export) zeigt sie als Änderung, die dein MCP-Client („Claude Desktop“, „Cursor“) in deinem Auftrag gemacht hat, mit Diff. **Wiederherstellen** versetzt das Dokument in den Zustand davor.

::tour-clip{scene="history"}
::

## Grenzen und Sicherheit

- **Ein Token handelt in deinem Namen, nie mit mehr Rechten.** Es öffnet kein Dokument, das du nicht öffnen kannst, und bearbeitet keines, das du nur lesen darfst. Werkzeuge ausserhalb der Scopes des Tokens werden gar nicht erst aufgelistet, und jeder Aufruf wird erneut geprüft.
- **Tokens werden als Hash gespeichert.** Widerrufst du eines auf der Seite „Integrationen“, funktioniert es sofort nicht mehr. Du kannst bis zu 20 haben.
- **Rate Limits.** 120 Werkzeugaufrufe pro Minute und Konto, 300 Anfragen pro Minute und Netzwerkadresse und 240 pro Token. Das Rendern von Seiten oder PDFs teilt sich das PDF-Kontingent des Editors (10 pro Minute); die Bildgenerierung ist auf 20 pro Stunde begrenzt. Pro Konto sind bis zu 20 Verbindungen gleichzeitig offen; eine weitere schliesst diejenige, die am längsten nicht benutzt wurde, und der Client verbindet sich neu.
- **Kostenloser Tarif auf markoto.app.** MCP erlaubt dort nur Lesezugriff: Der Agent kann deine Dokumente auflisten, durchsuchen und lesen, aber nicht ändern, und der kostenlose Tarif erlaubt 100 Werkzeugaufrufe pro Tag. Schreibzugriff und die Werkzeuge, die uns pro Aufruf Geld kosten (Websuche, Seiten lesen, Rendern, Bildgenerierung), brauchen einen kostenpflichtigen Tarif (ab Pro). Eine selbst gehostete Instanz hat keine solchen Grenzen, ausser ihr Betreiber setzt welche.
- **Websuche und das Lesen von Seiten** (auf markoto.app ab Pro) teilen sich das Kontingent des Assistenten in der App: standardmässig höchstens 30 Aufrufe pro Stunde und 100 pro Tag pro Konto, was der Betreiber ändern kann. Im kostenlosen Tarif von markoto.app hat der Assistent in der App 20 pro Tag. Die Ergebnisse werden bei markoto zusammengefasst, und zwar von deinem Chat-Anbieter (deinem eigenen oder über das kostenlose Monatskontingent). Für die Bildgenerierung muss in deinen [Einstellungen zum KI-Anbieter](/docs/ai/provider) ein Bildanbieter eingetragen sein.
- **Das Modell deines Agenten.** Gedacht wird in deinem MCP-Client, mit seinem eigenen Modell und seinen eigenen Einstellungen für Bestätigungen. markoto fragt nicht nach, ob du die Werkzeugaufrufe des Clients erlaubst; das macht dein Client.

## Auch auf selbst gehosteten Instanzen

Der MCP-Server gehört zu jeder markoto-Instanz. Auf einer [selbst gehosteten](/de/self-hosted-markdown-editor) nimmst du statt `markoto.app` die Adresse deiner Instanz, zum Beispiel `https://docs.example.com/mcp`. Tokens erstellst du genauso, auf der Seite „Integrationen“ dieser Instanz.

## Was er (noch) nicht kann

- **Nur persönliche Zugriffstokens.** Eine OAuth-Anmeldung für MCP-Clients gibt es nicht; du fügst ein Token ein.
- **Nur Werkzeuge.** Der Server beantwortet Werkzeugaufrufe. Er bietet keine MCP-Ressourcen oder -Prompts an und benachrichtigt deinen Agenten nicht, wenn jemand anderes ein Dokument ändert.

## Fragen

::faq{json-ld}
---
items:
  - q: Welche MCP-Clients funktionieren?
    a: Jeder Client, der sich über HTTP mit einem Remote-MCP-Server verbinden und einen Authorization-Header senden kann, zum Beispiel Claude Desktop, Claude Code und Cursor, oder eigene Skripte mit einem MCP-SDK.
  - q: Ist der MCP-Server kostenlos?
    a: Ja. Er gehört zum kostenlosen Konto auf markoto.app (nur Lesezugriff, bis zu 100 Werkzeugaufrufe pro Tag; Schreibzugriff gibt es ab Pro) und, ohne diese Grenzen, zu jeder selbst gehosteten Instanz. Dein Agent denkt mit dem Modell deines eigenen Clients. Nur die Ergebnisse von Websuche und Seitenabruf werden bei markoto zusammengefasst (von deinem eigenen Chat-Anbieter oder über das kostenlose Monatskontingent), und die Bildgenerierung nutzt den Bildanbieter aus deinen Einstellungen.
  - q: Sehen andere, was mein Agent tut?
    a: Ja. Wer das Dokument offen hat, sieht die Änderungen des Agenten live eintreffen, und das Aktivitätsprotokoll kennzeichnet sie als Änderungen deines MCP-Clients in deinem Auftrag.
  - q: Kann der Agent Dokumente lesen, auf die ich keinen Zugriff habe?
    a: Nein. Ein Token hat höchstens deinen eigenen Zugriff, weiter eingeschränkt durch seine Scopes.
  - q: Was passiert, wenn ein Token in falsche Hände gerät?
    a: Widerrufe es auf der Seite „Integrationen“; es funktioniert sofort nicht mehr. markoto speichert nur einen Hash des Tokens, es lässt sich also auch bei uns nicht auslesen.
  - q: Brauche ich ein Konto?
    a: Ja. Tokens gehören zu einem Konto, der MCP-Server steht anonymen Besucherinnen und Besuchern deshalb nicht offen.
---
::

::cta{title="Gib deinem Agenten ein Dokument, in das er schreiben kann." secondary-label="MCP-Dokumentation lesen" secondary-to="/docs/ai/mcp"}
Kostenlos registrieren, unter Integrationen ein Token erstellen und den Client verbinden. Fang mit einem eigenen Dokument an.
::
