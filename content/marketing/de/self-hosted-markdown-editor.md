---
title: Markdown-Editor selbst hosten (Self-Hosted)
description: 'markoto mit Docker Compose und einem Installationsskript auf dem eigenen Linux-Server: Container, RAM und Speicher, OIDC-Anmeldung, eigene KI-Modelle, Backups.'
keywords:
  - self-hosted markdown editor
  - markdown editor selbst hosten
  - kollaborativer markdown editor self hosted
  - hackmd alternative self hosted
  - docker markdown editor
  - digitale souveränität
updated: '2026-12-14'
reviewed: true
---

# Ein Markdown-Editor zum Selbsthosten

markoto läuft mit Docker Compose auf deinem eigenen Linux-Server. Eine selbst gehostete Instanz nutzt denselben Code und dieselben Images wie markoto.app: gemeinsames Schreiben in Echtzeit, Seitenvorschau und PDF-Export, Kommentare und Verlauf, Workspaces, die Wissensdatenbank, den MCP-Server und den KI-Assistenten mit den Anbietern, die du auswählst. Installiert wird mit einem Skript. Für alle, denen digitale Souveränität wichtig ist: Die Dokumente liegen auf deinem Server.

```sh
git clone https://github.com/markoto-app/markoto.git markoto
cd markoto
./install.sh
```

Das Installationsskript fragt nach einer Domain (HTTPS mit Let's Encrypt) oder einem Port für einfaches HTTP, nach den E-Mail-Adressen der Admins und auf Wunsch nach Schlüsseln für Anmeldung und KI. Es erzeugt alle Secrets, schreibt die Konfiguration, startet den Stack und wartet, bis die App fehlerfrei läuft. Du kannst es gefahrlos erneut ausführen: Deine Secrets bleiben erhalten.

## Was du brauchst

- Einen Linux-Server mit Docker Engine und dem **Compose-Plugin 5.0 oder neuer**. Ältere Compose-Versionen lehnen die Compose-Dateien ab.
- **Rund 6 GB RAM** für eine kleine Instanz und 15 GB Speicherplatz für die Images, dazu der Platz für deine Daten.
- Für HTTPS: eine Domain, die auf den Server zeigt, und die offenen Ports 80 und 443. Ohne Domain läuft markoto über einfaches HTTP auf einem Port deiner Wahl, im lokalen Netz oder hinter deinem eigenen Reverse Proxy.

## Was läuft

markoto ist schwergewichtiger als ein Editor, der in einem einzigen Container läuft. Im Stack hat jede Aufgabe ihren Container:

- **app**: die Web-App und die API
- **sync**: Zusammenarbeit in Echtzeit über WebSocket
- **renderer**: Headless-Chromium, das die PDFs erzeugt
- **markitdown**: wandelt importierte Word-, PDF-, PowerPoint-, Excel-, HTML- und EPUB-Dateien um
- **postgres** und **valkey**: Daten, Dokumentverlauf, Rate Limits und Sperren
- **seaweedfs**: S3-kompatibler Speicher für Bilder und Backups
- **litellm**: das Gateway zu deinen KI-Anbietern
- **traefik** mit einem Docker-Socket-Proxy, der nur lesen darf: der einzige veröffentlichte Port
- **backup**: ein täglicher verschlüsselter Datenbank-Dump, dazu zwei Container, die nur einmal zur Einrichtung laufen

Alle Container laufen ohne Linux-Capabilities, die meisten als Nicht-Root-Benutzer auf einem schreibgeschützten Dateisystem. Vorschau und PDF-Export brauchen keinen Internetzugang: Skripte, Styles und Schriften liefert die Instanz selbst aus. Sie funktioniert deshalb auch in einem abgeschotteten Netz.

## Anmeldung

Deine Nutzerinnen und Nutzer melden sich über **deinen eigenen OpenID-Connect-Anbieter** an, zum Beispiel Authentik, Keycloak, Authelia, Pocket ID, Zitadel oder Dex, und/oder über GitHub und Google. Ist nichts davon eingerichtet, läuft die Instanz rein anonym: Man kann Dokumente erstellen, teilen und exportieren, aber niemandem gehören Dokumente, und Workspaces und KI stehen nicht zur Verfügung.

## KI nach deinen Regeln

Die KI ist komplett optional. Jede Person kann ihren eigenen OpenAI-kompatiblen Anbieter für Chat, Bilder und Spracheingabe verbinden. Als Betreiberin oder Betreiber legst du Standardwerte für die Instanz fest, auch ein lokales Modell über Ollama. An einen KI-Anbieter geht nur etwas, wenn jemand eine KI-Funktion benutzt. Die Wissensdatenbank braucht einen Anbieter für Embeddings (standardmässig Mistral, möglich ist jeder andere, auch ein lokaler).

::tour-clip{scene="yours"}
::

## Backups und Upgrades

Der Backup-Container sichert die Datenbank einmal am Tag, verschlüsselt den Dump und behält die neuesten 14 Kopien. Standardmässig liegen sie im Speicher der Instanz, also auf derselben Festplatte wie die Daten. Kopiere sie deshalb an einen anderen Ort oder leite sie in einen anderen S3-Bucket um. `./install.sh upgrade` holt die neue Version und startet den Stack neu. Datenbankmigrationen laufen beim Start und gehen nur vorwärts: Mach vorher ein Backup.

## Die Lizenz

markoto ist **source-available**: Der Quellcode ist einsehbar und steht unter der Functional Source License (FSL-1.1-ALv2). Du darfst ihn für jeden Zweck nutzen, ändern und weitergeben, ausser für ein konkurrierendes kommerzielles Produkt oder einen konkurrierenden kommerziellen Dienst. Als ausdrücklich erlaubt nennt die Lizenz den internen Einsatz in deiner Organisation, nicht kommerzielle Bildung und nicht kommerzielle Forschung. Jede Version wechselt zwei Jahre nach ihrer Veröffentlichung zur Apache-2.0-Lizenz. Die FSL ist keine von der OSI anerkannte Open-Source-Lizenz.

## Was du nicht bekommst

- **Kein Leichtgewicht.** Suchst du einen kleinen Notizserver für eine kleine Maschine, passt ein schlankerer Editor wie HedgeDoc vielleicht besser. Siehe [markoto und HedgeDoc im Vergleich](/de/compare/hedgedoc).
- **Eine Maschine.** Unterstützt wird Docker Compose auf einem einzelnen Host. Ein Kubernetes-Chart gibt es nicht.
- **Du betreibst die Instanz.** Um Backups, Updates und die rechtlichen Seiten deiner Instanz kümmerst du dich selbst.

## Fragen

::faq{json-ld}
---
items:
  - q: Ist Self-Hosting kostenlos?
    a: Ja, für jede Nutzung ausser einem konkurrierenden kommerziellen Dienst. Auf einer selbst gehosteten Instanz gibt es keine Tarife und keine Zahlungen; die Limits legst du fest.
  - q: Ist markoto Open Source?
    a: Nein. markoto ist source-available unter der Functional Source License. Du bekommst den Quellcode, und jede Version wechselt nach zwei Jahren zu Apache-2.0, aber die FSL ist keine von der OSI anerkannte Open-Source-Lizenz.
  - q: Wie viel RAM braucht markoto?
    a: Rund 6 GB für eine kleine Instanz, dazu 15 GB Speicherplatz für die Images und den Platz für deine Daten.
  - q: Welche Version von Docker Compose ist nötig?
    a: Das Compose-Plugin 5.0 oder neuer. Ältere Versionen lehnen die Compose-Dateien ab.
  - q: Kann ich das Single Sign-on meiner Firma verwenden?
    a: Ja, über OpenID Connect, zum Beispiel mit Keycloak, Authentik, Authelia oder Zitadel. Die Anmeldung mit GitHub und Google wird ebenfalls unterstützt.
  - q: Läuft markoto ohne Internetzugang?
    a: Schreiben, Zusammenarbeit, Vorschau und PDF-Export funktionieren in einem abgeschotteten Netz. Nur die Anmeldung mit GitHub oder Google, externe KI-Anbieter und E-Mail brauchen Zugang nach aussen.
---
::

::cta{title="Installiere markoto auf deinem Server." label="Installationsanleitung lesen" to="/docs/self-hosting" secondary-label="Preise ansehen" secondary-to="/de/pricing"}
Die Anleitung (auf Englisch) behandelt Voraussetzungen, Konfiguration, Backups, Upgrades und Fehlersuche.
::
