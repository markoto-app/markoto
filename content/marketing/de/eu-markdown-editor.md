---
title: Markdown-Editor aus Europa, gehostet in der EU
description: markoto.app speichert Dokumente in Frankreich, nutzt KI-Anbieter in der EU und nur notwendige Cookies. Betreiber, Dienstleister, DSGVO und Self-Hosting.
keywords:
  - markdown editor dsgvo
  - markdown editor europa
  - europäische alternativen
  - google docs alternative
  - digitale souveränität
  - dsgvo konformer editor
  - etherpad alternative
  - cryptpad alternative
# Menu label once reviewed (group + order come from the English page).
navLabel: "Gehostet in der EU"
updated: '2026-12-15'
# Legal facts follow content/legal/privacy/de.md (version 8).
reviewed: true
---

# Ein Markdown-Editor aus Europa, gehostet in der EU

markoto ist ein kollaborativer Markdown-Editor, den ein Schweizer Unternehmen betreibt. Auf markoto.app liegen deine Dokumente, Bilder und Backups in der EU (Frankreich), und die KI-Funktionen nutzen Anbieter mit Sitz in der EU. Wenn du eine europäische Alternative zu Google Docs suchst, zeigt dir diese Seite, wohin deine Daten gehen und was wir nicht versprechen. So kannst du markoto an deinen eigenen Anforderungen messen. Verbindlich ist die [Datenschutzerklärung](/legal/privacy): Weicht diese Seite davon ab, gilt die Erklärung.

## Wer markoto betreibt

markoto.app wird von der **LatentSpace Labs GmbH** in Zürich (Schweiz) betrieben. Die Datenschutzerklärung ist auf das Schweizer Datenschutzgesetz (DSG) und auf die Datenschutz-Grundverordnung der EU (DSGVO) ausgerichtet. Die Schweiz und die EU erkennen das Datenschutzniveau der jeweils anderen Seite als angemessen an. Daten dürfen deshalb ohne zusätzliche Garantien zwischen beiden fliessen.

## Wo deine Daten liegen

- **Dokumente, Kommentare, Verlauf und Kontodaten**: in einer verwalteten PostgreSQL-Datenbank von OVHcloud in Frankreich.
- **Bilder und die täglichen Datenbank-Backups**: im Object Storage von OVHcloud in Frankreich. Die Backups sind verschlüsselt und werden rund 30 Tage aufbewahrt.
- **Dateien für die Wissensdatenbank**, die du in einen Workspace hochlädst: Unsere eigenen Server wandeln sie in Text um, danach wird die Originaldatei gelöscht. Gespeichert bleiben nur der Text und sein Suchindex.

## Wer sonst Daten erhält

Diese Dienstleister (Unterauftragsverarbeiter) setzt markoto.app heute ein. Die Liste stammt aus derselben Quelle wie die [Seite zu den Unterauftragsverarbeitern](/legal/sub-processors):

::sub-processors
::

Kurz gesagt: Der Speicher und alle KI-Anbieter befinden sich in der EU. Anbieter mit Sitz in den USA übernehmen nur eng begrenzte Aufgaben:

- **Google und GitHub** nur, wenn du dich über einen dieser Dienste anmeldest. markoto liest dann deinen Namen, deine bestätigte E-Mail-Adresse und deine Konto-ID, sonst nichts aus diesen Konten.
- **Resend** stellt die wenigen E-Mails zu, die markoto verschickt, zum Beispiel Einladungen und Bestätigungen einer Kontolöschung.
- **Stripe** wickelt die kostenpflichtigen Tarife ab: Es führt die Abonnement- und Zahlungsunterlagen, und beim Kauf selbst ist Link (ein Unternehmen von Stripe) die Verkäuferin. markoto sieht deine Kartendaten nicht.
- **Google Ads** erhält die Klick-ID einer Anzeige, wie unten im Abschnitt „Keine Tracking-Cookies“ beschrieben, und nur, wenn die Conversion-Messung für Anzeigen eingeschaltet ist.
- **Sentry** erhält Fehlerberichte. Gespeichert werden sie in der EU-Region von Sentry (Frankfurt); das US-Unternehmen kann für Support und Betrieb darauf zugreifen.

Diese Übermittlungen stützen sich auf das EU-U.S. und das Swiss-U.S. Data Privacy Framework, mit Standardvertragsklauseln als Absicherung. Die Datenschutzerklärung beschreibt das im Detail.

## KI-Funktionen

Schreibassistent, Spracheingabe, Websuche, das Abrufen von Webseiten und die Bildgenerierung laufen über das eigene KI-Gateway von markoto zu Anbietern in der EU: Mistral AI (Frankreich; Rechenzentren in der EU und in EFTA-Staaten) für Text, Sprache und die Suche in der Wissensdatenbank, Staan (Frankreich) für die Websuche und das Lesen von Webseiten, Black Forest Labs für Bilder (auf eine EU-Region festgelegt).

- **Nichts geht an einen KI-Anbieter, solange du keine KI-Funktion nutzt.** Für die KI brauchst du ein Konto; anonyme Besucherinnen und Besucher können sie nicht verwenden.
- **Kein Training mit deinen Inhalten.** markoto trainiert keine Modelle. Staan erklärt, Anfragedaten nicht zum Training zu verwenden; bei Mistral AI und Black Forest Labs hat markoto dem Training widersprochen (Opt-out).
- **Dein eigener Anbieter, deine Entscheidung.** Verbindest du unter Einstellungen › KI-Anbieter einen eigenen KI-Anbieter, gehen deine KI-Anfragen an ihn, und es gilt deine eigene Vereinbarung mit ihm. Er ist dann kein Unterauftragsverarbeiter von markoto. Wo er Daten verarbeitet, hängt davon ab, welchen Anbieter du wählst.
- **Prompts und Tool-Aufrufe** werden 90 Tage für die Missbrauchsprüfung aufbewahrt und dann gelöscht.

::flow-strip{id="use-your-own-ai-provider" frames="06" caption="Einstellungen › KI-Anbieter: Der Schreibassistent ist mit einem selbst gewählten Anbieter verbunden."}
::

## Keine Tracking-Cookies

markoto.app speichert nur, was für den Betrieb zwingend nötig ist: die Anmeldesitzung, deine Sprache und einige Schlüssel für anonyme Dokumente. Besuche auf den öffentlichen Seiten wie dieser zählen wir mit einem Statistik-Tool, das wir selbst betreiben, ohne Cookies und ohne etwas auf deinem Gerät zu speichern. Dokumente werden nie gezählt. Es gibt keine Sitzungsaufzeichnung, keine Werbung im Produkt und kein seitenübergreifendes Tracking, also auch kein Cookie-Banner.

Hat der Betreiber die Conversion-Messung für markotos eigene Google-Anzeigen eingeschaltet, gilt Folgendes: Kommt ein Besuch über eine dieser Anzeigen und führt er zu einer Registrierung oder einem ersten Dokument, halten wir das auf unserem Server zusammen mit der Klick-ID der Anzeige fest und geben es an Google Ads weiter, ohne Name, E-Mail-Adresse oder IP-Adresse und für höchstens 90 Tage. Grundlage ist unser berechtigtes Interesse, nicht eine Einwilligung. Dabei wird kein Skript und kein Cookie von Google geladen und nichts auf deinem Gerät gespeichert. Browser, die Global Privacy Control oder Do Not Track senden, bleiben aussen vor. Die Messung ist aus, solange der Betreiber sie nicht aktiviert. Die Datenschutzerklärung führt jedes Cookie und jeden Speicherschlüssel auf und erklärt die Statistik und die Anzeigenmessung.

Suchmaschinen indexieren keine Dokumente: Jede Dokumentseite sendet eine `noindex`-Anweisung. Ein Link lässt sich trotzdem weitergeben. Behandle einen geteilten Link deshalb als öffentlich.

## Für Schulen, Teams und Unternehmen

- **Auftragsverarbeitungsvertrag.** Sobald du einen Workspace erstellst, ist markoto dein Auftragsverarbeiter für die Inhalte, die dein Team dort ablegt. Grundlage ist der [Auftragsverarbeitungsvertrag (Data Processing Addendum)](/legal/dpa). Du nimmst ihn an, wenn du deinen ersten Workspace erstellst.
- **Export.** Alle Nutzerinnen und Nutzer können in ihrem Profil eine ZIP-Datei mit allem herunterladen, was markoto über sie gespeichert hat: Dokumente als Markdown, Kommentare, Einstellungen, Protokolle.
- **Löschung.** Ein Konto wird nach einer Frist von 30 Tagen gelöscht; bis dahin kannst du die Löschung abbrechen. Danach werden deine Dokumente, die Workspaces, in denen du das einzige Mitglied bist, und die KI-Aufzeichnungen gelöscht. Deine Kommentare in Dokumenten anderer werden anonymisiert.
- **Neue Unterauftragsverarbeiter** kündigen wir den Inhaberinnen und Inhabern von Workspaces mindestens 30 Tage im Voraus an.

::flow-strip{id="data-export" frames="06" caption="Der Datenexport auf der Profilseite: Das Archiv steht zum Herunterladen bereit."}
::

## Was markoto nicht verspricht

- **Keine Zertifizierung.** Ein „DSGVO-Zertifikat“ für ein Produkt gibt es nicht, und markoto hat keine eigene Sicherheitszertifizierung (weder ISO 27001 noch SOC 2). Der Speicheranbieter veröffentlicht seine eigenen Zertifizierungen.
- **Keine Ende-zu-Ende-Verschlüsselung.** Die Server von markoto können deine Dokumente lesen. Das müssen sie, um Seiten darzustellen, PDFs zu erzeugen und die KI auszuführen. Bei der Übertragung und im Speicher sind die Daten verschlüsselt. Soll der Server deine Inhalte gar nicht lesen können, nimm stattdessen ein Werkzeug mit Ende-zu-Ende-Verschlüsselung.
- **Keine Rechtsberatung.** Ob markoto die Pflichten deiner Organisation erfüllt, entscheidest du oder eure Datenschutzbeauftragten. Die Datenschutzerklärung, der Auftragsverarbeitungsvertrag und die Liste der Unterauftragsverarbeiter sind dazu da, diese Prüfung möglich zu machen.

## Digitale Souveränität: markoto selbst betreiben

Dürfen deine Daten die eigene Infrastruktur nicht verlassen, kannst du [markoto selbst hosten](/de/self-hosted-markdown-editor). Eine selbst gehostete Instanz läuft mit demselben Code wie markoto.app, per Docker Compose auf deinem eigenen Server. Die Anmeldung läuft über deinen eigenen Identity Provider (OpenID Connect), und die KI nutzt nur Anbieter, die du einrichtest, lokale Modelle eingeschlossen. Vorschau und PDF-Export laden nichts von Dritten, deshalb funktioniert eine Instanz auch in einem abgeschotteten Netz. Auf deiner eigenen Instanz bist du Betreiber und Verantwortlicher; die Dienstleister von markoto.app sind nicht beteiligt.

## Fragen

::faq{json-ld}
---
items:
  - q: Wo werden meine Dokumente gespeichert?
    a: Auf markoto.app bei OVHcloud in Frankreich, in einer verwalteten PostgreSQL-Datenbank. Bilder und die verschlüsselten täglichen Backups liegen im Object Storage von OVHcloud, ebenfalls in Frankreich.
  - q: Ist markoto DSGVO-konform?
    a: markoto.app wird so betrieben, dass es die DSGVO und das Schweizer DSG einhält; die Datenschutzerklärung erklärt, wie. Eine offizielle DSGVO-Zertifizierung für Produkte gibt es nicht, deshalb beansprucht markoto auch keine. Prüfe die Datenschutzerklärung, den Auftragsverarbeitungsvertrag und die Liste der Unterauftragsverarbeiter anhand deiner eigenen Anforderungen.
  - q: Bekommen US-Unternehmen meine Dokumente?
    a: Nein. Dokumente werden in der EU gespeichert, und die KI-Anbieter sitzen in der EU. Anbieter aus den USA übernehmen die Anmeldung mit Google oder GitHub (wenn du sie wählst), Zahlungen und Abonnementunterlagen für kostenpflichtige Tarife (Stripe, mit Link als Verkäuferin), Transaktions-E-Mails und Fehlerberichte.
  - q: Trainiert markoto mit meinen Dokumenten eine KI?
    a: Nein. markoto trainiert keine Modelle und hat dem Training bei den KI-Anbietern widersprochen, die einen solchen Widerspruch anbieten.
  - q: Gibt es einen Auftragsverarbeitungsvertrag?
    a: Ja, für alle, die einen Workspace besitzen. markoto verarbeitet die Inhalte in deinem Workspace als Auftragsverarbeiter nach seinem Auftragsverarbeitungsvertrag (Data Processing Addendum), den du beim Erstellen eines Workspace annimmst.
  - q: Ist markoto Ende-zu-Ende-verschlüsselt?
    a: Nein. Der Server muss Dokumente lesen können, um Seiten und PDFs zu erzeugen. Bei der Übertragung und im Speicher sind die Daten verschlüsselt.
  - q: Kann ich markoto selbst hosten?
    a: Ja. markoto ist source-available (Quellcode einsehbar) und lässt sich mit Docker Compose auf deinem eigenen Linux-Server installieren. Dann gehen gar keine Daten an markoto.app.
---
::

::cta{title="Schreibe in einem Editor, der in der EU gehostet ist." secondary-label="Datenschutzerklärung lesen" secondary-to="/legal/privacy"}
Kostenlos auf markoto.app. Für dein erstes Dokument brauchst du keine Registrierung.
::
