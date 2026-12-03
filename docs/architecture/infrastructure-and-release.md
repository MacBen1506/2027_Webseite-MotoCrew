# Infrastruktur, Kommunikation und Release-Gate

Status: **verbindlicher Rahmen (ab 0.1.2-Dokumentation)**. Keine Änderungen an Phasedrei, Hetzner, Notion, n8n oder DNS durch dieses Dokument.

## 1. Hosting-Topologie

| Komponente | Ort | Hinweis |
|---|---|---|
| Öffentliche statische Astro-Website (`crew.wadewitz.eu`) | **Phasedrei** (klassisches Webhosting, Plesk) | bleibt dort; rein statisch, kein Docker/Traefik/PHP/MySQL |
| n8n (Automatisierungen, Schnittstellen) | **Hetzner-Server „Plattform2026“** | bereits vorhanden; Docker, Traefik und eine bestehende n8n-Installation laufen dort |
| Zukünftiger separater Backend-Dienst für den Crew-Bereich | **grundsätzlich ebenfalls auf „Plattform2026“ möglich** | nur nach abgestimmter Sicherheitsarchitektur (0.5.0); keine Festlegung |
| Operative Daten und Handbücher | **Notion** | führendes System; nie öffentlich freigegeben |
| Build/Deployment | **GitHub Actions** → Phasedrei | perspektivisch (0.3.1/0.9.0) |

Folgen für die Planung:
- Die Frage „Wo kann ein zusätzlicher Dienst laufen?“ ist grundsätzlich beantwortet (Plattform2026, Docker + Traefik). Offen bleibt, **ob** und **wie** (siehe Sicherheitsarchitektur, Abstimmung vor 0.5.0).
- Bei einem Dienst auf Plattform2026 sind eigene Subdomain, TLS über Traefik, Isolation vom produktiven n8n (separater Container/Netzwerk, keine geteilten Secrets) und Backups zu klären. Ein Kompromiss der n8n-Instanz darf nicht automatisch Zugriff auf Passwort-Hashes oder Sitzungsschlüssel des Crew-Dienstes bedeuten.
- Datenschutz: Standort/Region des Servers, Auftragsverarbeitung und Protokollierung (IP-Adressen für Rate-Limiting) vor der Implementierung dokumentieren.
- Die Website bleibt unabhängig von Plattform2026 auslieferbar (statisch). Ein Ausfall von n8n/Backend darf die öffentliche Website nicht beeinträchtigen.

## 2. Volunteer-Kommunikation ausschließlich über Notion und n8n

- Die **gesamte Kommunikation mit Volunteers** läuft ausschließlich über **Notion und n8n**:
  - Eingangsbestätigungen
  - Einsatzzusagen
  - Absagen
  - Erinnerungen
  - Benachrichtigungen zu Handbüchern
- Hierfür ist **keine zusätzliche Website-Version und keine Versandfunktion der Website** erforderlich. Die Website nimmt (ab 0.4.0) höchstens die Vormerkung entgegen und reicht sie an n8n weiter; sie versendet nichts selbst.
- Notion ist die Steuerzentrale (Status je Vormerkung: Vorgemerkt, Bestätigt, Warteliste, Abgelehnt, Zurückgezogen, Teilgenommen, No-Show); n8n reagiert auf Statusänderungen und versendet. **Verbindliche Einsatzzusagen bleiben ausschließlich manuell freigegeben** – eine automatische Eingangsbestätigung ist keine Einsatzzusage.
- Die genaue Zuordnung Status → Nachricht, Textbausteine, Versandkanal (E-Mail/andere) und Absenderdomain werden in 0.3.0/0.4.0 gemeinsam abgestimmt (offen).
- Konsequenz für die Website: Texte wie „Du erhältst eine Eingangsbestätigung“ beschreiben den Prozess, benötigen aber keine eigene Logik oder Seiten.

## 3. Release-Gate: Vorschauseiten und technische Testzustände vor dem Go-live

**Regel:** Vor dem produktiven Deployment müssen sämtliche öffentlich erreichbaren Vorschauseiten und technischen Testzustände **entfernt oder zuverlässig ausgeschlossen** sein. „Zuverlässig ausgeschlossen“ heißt: im Produktions-Build **nicht erzeugt** (nicht bloß `noindex` oder per `robots.txt` versteckt).

Aktuelles Inventar (Stand 0.1.2), das vor dem Go-live entfernt/ausgeschlossen/ersetzt werden muss:

| Artefakt | Ort | Vorgehen vor Go-live |
|---|---|---|
| Handbuch-Darstellungsvorschau mit Beispieldaten | `/crew/handbuch-vorschau/`, `src/data/crew/handbook-sample.ts`, Verweise auf `/crew/` und Passwortmaske | Seite und Verweise aus dem Produktions-Build entfernen; Beispieldaten nur in Entwicklung |
| Fehlerzustands-Vorschau der Passwortmaske | `?zustand=…`-Skript in `PasswordGate.astro` | entfernen; echte Fehlerzustände kommen aus der serverseitigen Prüfung |
| „Vorschau“-Hinweise (Zugang/Absenden nicht aktiv) | Crew-Übersicht, Passwortmaske, Vormerkformular | entfernen, sobald die Funktion real ist (0.4.0/0.5.0) |
| Deaktivierte Absenden-Buttons / Formular ohne Funktion | Vormerkformular, Passwortmaske | durch echte Funktion ersetzen oder Seite bis dahin nicht ausliefern |
| FAQ-Testeinträge | `test-entwurf`, `test-archiviert` in `src/data/faq.local.ts` | entfernen (Notion-Daten ersetzen die lokale Quelle) |
| Platzhalter-Rechtstexte | Impressum, Datenschutz (`noindex`) | durch geprüfte Inhalte ersetzen; `noindex` entfernen |
| Test-/Beispiel-Veranstaltungsdaten und Foto-Platzhalter | `src/data/events.ts`, `Photo.astro` | durch bestätigte Daten/Fotos ersetzen (0.2.0/0.3.0) |
| Crew-Übersicht und Passwortmasken | `/crew/**` | endgültige Veröffentlichung/Ausschluss gemäß abgestimmter Sicherheitsarchitektur |

Umsetzungsvorgabe (für 0.9.0 einzuplanen, **noch nicht implementiert**):
1. **Umgebungsschalter** im Build (z. B. `MOTOCREW_ENV=production`): Vorschau-/Testrouten liefern im Produktions-Build keine Pfade (`getStaticPaths() → []`) und Testdaten werden nicht geladen.
2. **Automatisiertes Release-Gate** in GitHub Actions: Der Deploy-Schritt bricht ab, wenn `dist/` nicht erlaubte Routen oder Marker enthält (z. B. `handbuch-vorschau`, `Vorschau:`, `TESTDATEN`, `example.invalid`, `Beispiel-`, `?zustand`, `noindex`-Platzhalterseiten, `localhost`).
3. Gate-Ergebnis wird im Abnahmeprotokoll (0.9.0) dokumentiert; Freigabe zum Deployment ausschließlich durch den Projektverantwortlichen.
4. Dasselbe Gate gilt für die geschützte Vorschauumgebung vor dem Go-live (dort sind Vorschauzustände erlaubt, aber als solche gekennzeichnet).
