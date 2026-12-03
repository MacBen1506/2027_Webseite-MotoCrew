# Crew-Bereich – Sicherheitsarchitektur: Optionen (nicht entschieden)

Status: **Analyse auf Konzeptebene (0.1.2).** Es wird noch **keine** Entscheidung getroffen; die Umsetzung (0.5.0) erfolgt erst nach gemeinsamer Abstimmung.
Aktueller Stand in 0.1.2: nur visuelle Vorschau (Übersicht, Passwortmaske, Handbuch-Darstellung mit Beispieldaten). Keine Authentifizierung, keine Passwörter im Code, keine Handbuchinhalte im Build.

## Anforderungen (verbindlich)
Individuelles Passwort pro Veranstaltung · keine persönlichen Konten (Stufe 1) · Handbücher in Notion gepflegt, Änderungen zeitnah sichtbar · nicht öffentlich abrufbar, nicht indexierbar · **keine** rein clientseitige Prüfung · **keine** öffentlichen Notion-Links · **keine** Notion-Zugangsdaten im Frontend · serverseitige Prüfung und sicherer Abruf.

Rahmenbedingungen: statische Website bei Phasedrei (Plesk, klassisches Hosting, kein Docker/Traefik). Projektregel „kein PHP/MySQL“ gilt für die Website; PHP wäre hier nur als isolierte Sonderentscheidung denkbar (siehe Option A). **Bestätigt:** Für n8n steht ein eigener Hetzner-Server „Plattform2026“ bereit (Docker, Traefik, bestehende n8n-Installation). Ein separater Backend-Dienst für den Crew-Bereich kann grundsätzlich ebenfalls dort betrieben werden. Die öffentliche statische Website bleibt bei Phasedrei. Siehe `infrastructure-and-release.md`. Die Volunteer-Kommunikation (Bestätigungen, Zusagen, Absagen, Erinnerungen, Handbuch-Benachrichtigungen) läuft ausschließlich über Notion und n8n – der Crew-Dienst versendet nichts.

## Bausteine (unabhängig von der Option)
| Thema | Anforderung / Empfehlung |
|---|---|
| Passwort-Hashing | Passwörter **nie im Klartext** speichern. Hash mit argon2id (alternativ bcrypt, Kosten ≥ 12), pro Passwort eigenes Salt, Vergleich in konstanter Zeit. Hashes liegen im Secret-Store des prüfenden Dienstes – **nicht in Notion, nicht im Repo**. Passwörter sind zufällig und lang (z. B. ≥ 16 Zeichen oder Passphrase) – das mindert den Bedarf an starker Drosselung, ersetzt sie aber nicht. |
| Sichere Sitzungen | Nach erfolgreicher Prüfung ein **serverseitig signiertes, kurzlebiges Token** (z. B. 6–12 h) als Cookie `HttpOnly; Secure; SameSite=Lax/Strict; Path` pro Veranstaltung (Claim: Event-ID). Kein Token in URL/LocalStorage. Abmelden/Widerruf: Token-Version pro Veranstaltung erhöhen (invalidiert alle Sitzungen, z. B. nach Passwortwechsel). |
| Fehlversuche begrenzen | Pro IP **und** pro Veranstaltung zählen; progressive Verzögerung/temporäre Sperre (z. B. 5 Fehlversuche → 15 min), generische Fehlermeldung (keine Unterscheidung „Event existiert“), Logging ohne Passwort. |
| Dokumente & Bilder | Nie als öffentliche statische Dateien. Auslieferung nur über geprüften Endpunkt (Sitzungstoken) oder **kurzlebige signierte URLs**; `Cache-Control: private, no-store`, `X-Robots-Tag: noindex`. Notion-Dateilinks sind selbst kurzlebig/signiert und **nie** direkt ans Frontend weiterzureichen, sondern über den Dienst zu proxen oder in privaten Speicher zu spiegeln. |
| Direktzugriffe verhindern | Handbuchinhalt ist **nicht Teil des statischen Builds** (automatisierte QA-Prüfung). Serverseitige Autorisierung bei jedem Abruf; Notion-Integration nur auf die Handbuchseiten berechtigt; CORS-Allowlist auf die eigene Domain; Security-Header (CSP, `Referrer-Policy: no-referrer`, `X-Content-Type-Options`); `noindex` + nicht in der Sitemap. |
| Aktualität | Kurzer serverseitiger Cache (1–5 min) mit Invalidierung durch n8n; Notion-API-Limits (~3 Anfragen/s) beachten. |
| Datenschutz | Verarbeitung von IP-Adressen (Rate-Limit) dokumentieren, kurze Speicherdauer; ggf. Auftragsverarbeitung beim Anbieter des Dienstes; Datenschutzerklärung ergänzen. |

## Option A – PHP-Skript auf Phasedrei (serverseitige Authentifizierung)
Ein kleines PHP-Skript prüft das Passwort (Hash in einer Datei/Umgebungsvariable außerhalb des Webroots), setzt eine Sitzung und ruft Notion serverseitig ab.
- **Vorteile:** Läuft im vorhandenen Hosting, eine einzige Domain (Cookies ohne Cross-Site-Thema), keine zusätzliche Infrastruktur, Sitzungen/Rate-Limit mit Dateien/SQLite machbar.
- **Nachteile:** **Widerspricht der Projektregel „kein PHP“** (bräuchte ausdrückliche Ausnahme); Wartung/Sicherheitsupdates von PHP liegen bei Hoster und uns; Notion-Token läge auf dem Webhosting (geteilte Umgebung); Rate-Limiting/Logging aufwendiger; Test-/Deploy-Pfad zusätzlich zur statischen Seite.
- **Bewertung:** Technisch machbar, aber Stilbruch und Verwaltungsaufwand; nur als Notlösung.

## Option B – Plesk-Verzeichnisschutz (HTTP Basic Auth) mit statisch gebauten, privaten Handbüchern
Je Veranstaltung ein geschütztes Verzeichnis (`/crew/<event>/`) mit eigenem Passwort. Handbücher werden zur Build-Zeit aus Notion geholt und als statische Dateien **hinter** dem Schutz abgelegt.
- **Vorteile:** Sehr einfach und robust, serverseitig durch den Webserver erzwungen (auch für Bilder/Dokumente/PDFs, Direktzugriffe sind ausgeschlossen), keine Programmierung, kein Notion-Token auf dem Server, passt zu „ein Passwort pro Veranstaltung“, kein Sitzungs-/Hashing-Code nötig (Plesk speichert Hashes).
- **Nachteile:** Keine eigene Passwortmaske im Corporate Design (Browser-Dialog) bzw. nur mit Tricks; Abmelden/Sitzungssteuerung kaum möglich; Rate-Limiting nur über Fail2ban/Plesk-Schutz (nicht sicher vorhanden); „zeitnah sichtbar“ erfordert **Neu-Build + Deploy** bei jeder Handbuchänderung; **vertrauliche Inhalte würden in Build-Artefakten/Actions-Logs/ggf. Repository** liegen (privates Repo + geschützte Artefakte nötig); Passwortwechsel manuell in Plesk; Basic-Auth-Zugangsdaten werden bei jedem Request gesendet (nur über HTTPS akzeptabel).
- **Bewertung:** Gute, schnelle Interimslösung für Stufe 1, schwächer bei Komfort und Aktualität.

## Option C – n8n als Backend (Webhook prüft Passwort und liefert Inhalte)
Die statische Seite sendet Event + Passwort per HTTPS an einen n8n-Webhook; n8n prüft den Hash, ruft Notion ab und liefert bereinigte JSON-Daten zurück.
- **Vorteile:** Bereits geplante Plattform, Notion-Anbindung nativ, Inhalte bleiben außerhalb des Builds, Änderungen sofort sichtbar (mit Cache), keine Zusatztechnik.
- **Nachteile:** n8n ist **kein gehärteter Authentifizierungsdienst**: kein eingebautes Rate-Limiting, Sitzungs-/Cookie-Handling umständlich, Hashing (bcrypt/argon2) nur über Code-Nodes mit Einschränkungen; öffentlich erreichbarer Webhook vergrößert die Angriffsfläche der **gesamten** n8n-Instanz; Passwörter könnten in Ausführungsprotokollen landen (Speicherung abschalten!); Verfügbarkeit der Website hängt an n8n; Cross-Origin (CORS/Cookies) zwischen `crew.wadewitz.eu` und n8n-Host; Datei-Auslieferung (PDF/Bilder) über n8n unpraktisch.
- **Bewertung:** Für Orchestrierung ideal, als alleiniger Auth-Endpunkt nur mit vorgeschaltetem Schutz (Reverse Proxy/WAF/Rate-Limit) vertretbar.

## Option D – separater, kleiner abgesicherter Dienst (z. B. leichter Node-/Edge-Dienst), Notion serverseitig
Ein schmaler Dienst auf eigener Subdomain (z. B. `api.wadewitz.eu`, gleiche „Site“ wie `crew.wadewitz.eu` → Cookies funktionieren): prüft Passwort (argon2id), vergibt signierte Sitzung, begrenzt Versuche, holt Notion-Inhalte serverseitig, liefert bereinigtes JSON und geschützte Dateien. n8n bleibt für Orchestrierung (Passwortwechsel, Benachrichtigungen, Cache-Invalidierung) zuständig.
- **Vorteile:** Sauberste Trennung und volle Kontrolle über Hashing, Sitzungen, Rate-Limit, Datei-Schutz und Header; kleine, testbare Codebasis; Notion-Token nur im Dienst; Inhalte nie im Build; Website bleibt statisch; wiederverwendbar für Folgeprojekte (Pilotziel).
- **Nachteile:** Zusätzlicher Dienst zu betreiben (Updates, Monitoring, Backups); braucht Hosting außerhalb Phasedrei – **mit Plattform2026 (Hetzner, Docker + Traefik) grundsätzlich vorhanden**, sodass keine zusätzlichen Hosting-Kosten oder Drittanbieter nötig wären; zu klären bleiben Isolation vom produktiven n8n (eigener Container/Netzwerk, getrennte Secrets), TLS/Subdomain über Traefik, Backups, Monitoring und Datenschutz (Standort, AVV, Protokollierung); Entwicklungsaufwand höher als B.
- **Bewertung:** Technisch beste Lösung, mittlerer Aufwand.

## Vergleich (Kurzform)
| Kriterium | A PHP | B Plesk-Schutz | C n8n | D eigener Dienst |
|---|---|---|---|---|
| Serverseitige Prüfung | ✔ | ✔ (Webserver) | ✔ | ✔ |
| Eigene Passwortmaske (CD) | ✔ | ✘ (Browser-Dialog) | ✔ | ✔ |
| Notion-Änderungen „zeitnah“ | ✔ | ✘ (Neu-Build nötig) | ✔ | ✔ |
| Hashing/Sitzung/Rate-Limit | selbst bauen | teils (Plesk) | schwach | ✔ (volle Kontrolle) |
| Schutz von Dokumenten/Bildern | selbst bauen | ✔ (nativ) | schwierig | ✔ (geprüfter Endpunkt) |
| Notion-Token nicht auf Webhosting | ✘ | ✔ | ✔ | ✔ |
| Passt zu Projektregeln | ✘ (PHP) | ✔ | ✔ | ✔ |
| Zusatzaufwand/-betrieb | mittel | gering | gering | mittel |

## Empfehlung (vorläufig, nicht verbindlich; **Entscheidung erst in der Abstimmung vor 0.5.0**)
Durch die bestätigte Verfügbarkeit von Plattform2026 ist Option D noch besser umsetzbar geworden; das ändert nichts daran, dass die endgültige Sicherheitsarchitektur vor der Implementierung gemeinsam abgestimmt wird.
1. **Zielarchitektur: Option D** (kleiner abgesicherter Dienst) mit n8n als Orchestrierung; Website bleibt rein statisch, Passwortmaske im Corporate Design ruft den Dienst auf.
2. **Interim/Fallback: Option B**, falls Stufe 1 schnell und ohne zusätzlichen Dienst starten soll – mit den genannten Einschränkungen (Neu-Build bei Änderungen, privates Repo, kein CD-Login).
3. **Option C allein nicht empfohlen**; **Option A nur als begründete Ausnahme**.

## Offene Punkte zur Abstimmung vor 0.5.0
- ~~Wo kann ein zusätzlicher Dienst betrieben werden?~~ → grundsätzlich auf Plattform2026. Offen: Isolation vom produktiven n8n, Subdomain/TLS, Backups/Monitoring, DSGVO/AVV und Protokollierung.
- Wie werden Passwörter an bestätigte Volunteers verteilt (Kanal, Rotation pro Veranstaltung/Jahr)?
- Welche Handbuchinhalte sind vertraulich (Klassifizierung), welche Dateitypen/-größen?
- Sitzungsdauer, Sperrregeln, Protokollierung/Aufbewahrung.
- Notion-Struktur der Handbücher (Seiten/Blöcke → Modell `src/lib/handbook.ts`), Umgang mit nicht unterstützten Blocktypen.
- Phasedrei: welche Dienste/Header-Konfiguration/Verzeichnisschutz sind tatsächlich verfügbar?

## Hinweise aus der Infrastruktur- und Release-Planung
- Vorschauseiten und technische Testzustände des Crew-Bereichs (z. B. `/crew/handbuch-vorschau/`, Fehlerzustands-Vorschau, „Vorschau“-Hinweise) werden vor dem Go-live **entfernt oder zuverlässig vom Produktions-Build ausgeschlossen** (Release-Gate, siehe `infrastructure-and-release.md`). `noindex` allein genügt nicht.
- Benachrichtigungen an Volunteers (z. B. „Handbuch verfügbar“, Passwortweitergabe-Hinweise) laufen über Notion/n8n, nicht über die Website oder den Crew-Dienst.
