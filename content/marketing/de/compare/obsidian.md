---
title: 'markoto vs. Obsidian: Notiz-App oder Dokument?'
description: 'markoto und Obsidian nebeneinander: lokale Dateien oder Browser, Sync und Publish, gemeinsames Schreiben, PDF-Export, Plugins und Preise. Geprüfte Fakten.'
keywords:
  - markoto vs obsidian
  - obsidian alternative
  - obsidian zusammenarbeit
  - obsidian publish alternative
  - obsidian gemeinsam bearbeiten
# The German hub lists the pages of this group in this order (ItemList JSON-LD).
navGroup: compare
navLabel: markoto vs. Obsidian
navOrder: 50
updated: '2026-12-14'
reviewed: true
---

# markoto vs. Obsidian

In beiden schreibst du Markdown, aber sie lösen verschiedene Aufgaben.

**Obsidian** ist eine persönliche Wissensdatenbank. Deine Notizen sind einfache Markdown-Dateien auf deinem eigenen Gerät, untereinander verknüpft, und sie funktionieren offline. Mit Tausenden Plugins und Themes aus der Community lässt sich fast alles daran anpassen. Obsidian Sync und Obsidian Publish sind kostenpflichtige Zusatzdienste, um zwischen Geräten zu synchronisieren und Notizen auf eine Website zu stellen.

**markoto** ist für Dokumente gemacht, die mehrere Personen gemeinsam schreiben und aus denen am Ende Seiten werden: Berichte, Paper, Angebote, Handouts. Es läuft im Browser, mehrere Personen bearbeiten denselben Text gleichzeitig, und die Vorschau zeigt Druckseiten, mit denen das PDF übereinstimmt.

Viele nutzen beides: Obsidian für die eigenen Notizen, markoto, wenn aus einer Notiz ein Dokument wird, das jemand anderes lesen, bearbeiten oder drucken muss.

## Funktionen im Vergleich

::compare-facts{competitor="obsidian"}
::

## Wo Obsidian besser ist

- **Deine Dateien, auf deinem Gerät.** Obsidian speichert Notizen als einfache Markdown-Dateien in einem Ordner, der dir gehört. Du kannst sie sichern, in Git ablegen oder in jedem Editor öffnen. markoto speichert Dokumente auf einem Server; für eine Datei lädst du das Markdown herunter.
- **Offline.** Obsidian funktioniert auf dem Desktop und auf Mobilgeräten ohne Verbindung. markoto braucht eine; es behält nur Änderungen aus einer kurzen Unterbrechung.
- **Canvas und lokale Vault-Plugins.** Obsidian bietet Canvas für freie Boards und tausende Plugins aus der Community. markoto enthält Workspace-`[[Wikilinks]]`, Rückverweise sowie einen lokalen und einen Workspace-Graphen, hat aber kein Canvas und kein Plugin-System.
- **Plugins.** Tausende Plugins und Themes aus der Community bringen Aufgaben, Kalender, Spaced Repetition, weitere Exportformate und vieles mehr. markoto hat kein Plugin-System; das Aussehen eines Dokuments änderst du mit Designs und eigenem CSS.
- **Ende-zu-Ende-verschlüsselte Synchronisation.** Obsidian Sync verschlüsselt deinen Vault Ende-zu-Ende, und du kannst Frankfurt als Region wählen. markoto verschlüsselt bei der Übertragung und im Speicher, aber seine Server können Dokumente lesen.
- **Kostenlos für jeden Zweck, auch ohne offenen Quellcode.** Die Obsidian-App kostet nichts, auch beruflich; die kommerzielle Lizenz ist freiwillig.

## Wo markoto besser ist

- **Gemeinsames Schreiben in Echtzeit.** Mehrere Personen tippen gleichzeitig im selben Dokument und sehen die Cursor der anderen. Die geteilten Vaults von Obsidian synchronisieren Dateien zwischen bis zu 20 Personen und führen Änderungen zusammen; laut Obsidian wird das gleichzeitige Bearbeiten derselben Datei in Echtzeit noch nicht unterstützt.
- **Nichts zu installieren, kein Konto zum Mitmachen.** Ein markoto-Dokument lässt sich in jedem Browser öffnen. Wer den Link hat, kann es bearbeiten, ohne sich zu registrieren, wenn die Eigentümerin oder der Eigentümer es erlaubt.
- **Seiten und PDF.** markoto zeigt beim Tippen Seiten in A4 oder Letter, mit Designs für den Druck, Titelseite, Kopf- und Fusszeilen, Seitenzahlen und einem Inhaltsverzeichnis mit Seitenzahlen. Der eingebaute PDF-Export von Obsidian legt Seitengrösse und Ränder fest; für Kopf- und Fusszeilen und Seitenzahlen brauchst du Plugins, und auf Mobilgeräten exportiert er nicht.
- **Kommentare und Verlauf für alle im Dokument.** Threads, die am Text verankert sind, und jede Bearbeitung mit Diff und Wiederherstellen (30 Tage zurück im kostenlosen Tarif auf markoto.app, unbegrenzt, wenn du selbst hostest). Obsidian bewahrt Dateiversionen mit Sync auf (1 oder 12 Monate).
- **KI-Assistent.** Der Assistent von markoto bearbeitet das Dokument, antwortet in Kommentaren und kann Dateien nutzen, die in einen Workspace hochgeladen wurden. Er läuft über deinen eigenen KI-Anbieter oder über ein kleines Monatskontingent auf markoto.app.
- **Selbsthosten.** markoto ist source-available und wird mit Docker Compose auf deinem eigenen Server installiert. Obsidian Sync und Publish sind von Obsidian gehostete Dienste.

## Preise

Auf markoto.app kostet der kostenlose Tarif nichts, hat aber Limits (zum Beispiel 30 Tage Verlauf und 3 Mitglieder pro Workspace); Pro hebt sie für 9 Euro oder Schweizer Franken im Monat auf (90 im Jahr), und Team und Business kosten für einen Workspace 12 und 20 pro Platz und Monat ([Preise](/de/pricing)). Selbst gehostete Instanzen haben keine Tariflimits. Die App von Obsidian ist kostenlos; Sync kostet 4 $ pro Person und Monat bei jährlicher Abrechnung (5 $ bei monatlicher), Sync Plus 8 $ (10 $ bei monatlicher) und Publish 8 $ pro Website und Monat bei jährlicher Abrechnung (10 $ bei monatlicher). Die Preise wurden am unten genannten Datum geprüft.

## Wer was wählen sollte

Nimm **Obsidian** für deine eigenen Notizen und deine Wissensdatenbank, vor allem, wenn du lokale Dateien, Offline-Nutzung, Links zwischen Notizen oder Plugins willst.

Nimm **markoto**, wenn mehrere Personen gleichzeitig an einem Dokument schreiben, wenn das Ergebnis ein sauber gesetztes PDF sein muss oder wenn die Leute, mit denen du arbeitest, nichts installieren sollen.

## Zwischen beiden wechseln

Beide nutzen Markdown, eine Notiz nimmst du also per Kopieren und Einfügen mit, oder du importierst die `.md`-Datei in markoto mit **Datei › Importieren**. Überschriften, Listen, Tabellen, Fussnoten, Formeln zwischen Dollarzeichen, Mermaid-Diagramme und `[[Wiki-Links]]` kommen mit (Wikilinks verbinden Dokumente im Workspace und erscheinen im PDF als reiner Text). Obsidian-eigene Einbettungen (`![[Notiz]]`) erscheinen in markoto als reiner Text. Callouts wie `> [!NOTE]` werden als Hinweisboxen dargestellt, wenn sie keinen eigenen Titel haben. Für den Weg zurück lädst du das Dokument als Markdown herunter.

## Fragen

::faq{json-ld}
---
items:
  - q: Können mehrere Personen gleichzeitig eine Obsidian-Notiz bearbeiten?
    a: Nicht in Echtzeit. Obsidian Sync kann einen Vault mit bis zu 20 Personen teilen und führt deren Änderungen zusammen, aber Obsidian gibt an, dass das gleichzeitige Bearbeiten derselben Datei in Echtzeit noch nicht unterstützt wird. markoto ist für gemeinsames Schreiben in Echtzeit gebaut.
  - q: Ersetzt markoto Obsidian?
    a: Für gemeinsame Workspaces ja: markoto bietet `[[Wikilinks]]`, Rückverweise sowie einen lokalen und Workspace-Graphen zusammen mit Live-Bearbeitung und druckfertigen PDFs. Wenn du lokale Offline-Dateien, Canvas oder Community-Plugins brauchst, bleibt Obsidian die bessere Wahl für deinen persönlichen Vault.
  - q: Kann ich meinen Obsidian-Vault in markoto öffnen?
    a: Nicht als Vault. Du kannst einzelne Markdown-Dateien importieren oder ihren Text in ein Dokument einfügen.
  - q: Ist markoto kostenlos?
    a: Ja. markoto.app hat einen kostenlosen Tarif, einschliesslich Zusammenarbeit in Echtzeit und PDF-Export. Kostenpflichtige Tarife (Pro für eine Person, Team und Business pro Platz für einen Workspace) heben die Limits an. Selbsthosten ist ebenfalls kostenlos.
  - q: Ist markoto Open Source?
    a: markoto ist source-available unter der Functional Source License (FSL-1.1). Jede Version wechselt zwei Jahre nach ihrer Veröffentlichung zu Apache-2.0. Obsidian ist proprietär.
---
::

::cta{title="Mach aus einer deiner Notizen ein geteiltes Dokument." secondary-label="Alle Vergleiche" secondary-to="/de/compare"}
Füge das Markdown in ein neues Dokument ein, verschick den Link und sieh es dir als Seiten an. Ohne Registrierung.
::

<!-- Sources for our own periodic fact checks (content/compare/obsidian.yml), not shown on the page:
::compare-sources{competitor="obsidian"}
::
-->

::compare-note{competitor="obsidian"}
::
