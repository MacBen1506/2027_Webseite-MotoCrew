# Roadmap
Die Roadmap dient der Orientierung; Änderungen erfolgen nach gemeinsamer Abstimmung.

| Version | Inhalt | Status |
|---|---|---|
| 0.1.0 | Technisches Grundgerüst und erstes Design | fertig |
| 0.1.1 | Premium Design Refinement & Volunteer Identity | fertig, freigegeben und gesichert (Commit `4a40609`) |
| 0.1.2 | Vorbereitung Crew-Bereich und FAQ-Architektur | fertig und freigegeben |
| 0.2.0 | Authentische Inhalte und Fotos | geplant |
| 0.3.0 | Notion-Datenbanken und Schnittstellen | geplant |
| 0.3.1 | Automatisierte FAQ-Veröffentlichung | geplant |
| 0.4.0 | Vormerkungssystem und n8n | geplant |
| 0.5.0 | Geschützter Crew-Bereich und digitale Handbücher | geplant |
| 0.9.0 | Geschützte Vorschau und Abnahme (inkl. Release-Gate: Vorschau-/Testartefakte entfernen bzw. ausschließen) | geplant |
| 1.0.0 | Go-live (nur nach bestandenem Release-Gate und ausdrücklicher Freigabe) | geplant |

## Verbindliche Anforderung A – Geschützter Crew-Bereich (0.5.0)
- Bereich „Crew-Bereich“ mit individuellem digitalem Handbuch je Veranstaltung für bestätigte Volunteers.
- Individuelles Passwort pro Veranstaltung; keine persönlichen Benutzerkonten in der ersten Ausbaustufe.
- Handbücher werden in Notion gepflegt; Änderungen zeitnah sichtbar.
- Nicht öffentlich abrufbar, nicht indexierbar. Keine rein clientseitige Passwortprüfung, keine öffentlich freigegebenen Notion-Links, keine Notion-Zugangsdaten im Frontend.
- Serverseitige Passwortprüfung und sicherer Abruf der Inhalte, z. B. über n8n.
- Die Sicherheitsarchitektur wird **vor der Implementierung gemeinsam abgestimmt** (offen: Passwort-Speicherung, Sitzungs-/Token-Konzept, Rate-Limiting, Caching/Aktualität, Hosting-Möglichkeiten bei Phasedrei).

## Verbindliche Anforderung B – FAQ aus Notion (0.3.0 / 0.3.1)
- Zentrale Notion-Datenbank mit: Frage, Antwort, Kategorie, Reihenfolge, Veröffentlichen, Startseite anzeigen, Mitmachen anzeigen, Zuletzt bearbeitet, Zuletzt veröffentlicht, Veröffentlichungsstatus.
- Alle FAQ-Komponenten werden aus dieser Quelle gespeist (0.1.2 bereitet die Architektur vor, 0.3.0 bindet an, 0.3.1 automatisiert).
- n8n prüft regelmäßig auf veröffentlichungsrelevante Änderungen und löst bei Bedarf einen statischen Astro-Build über GitHub Actions samt Veröffentlichung aus. Keine regelmäßige KI-/Claude-Code-Ausführung nötig.
- Bei Fehlern bleibt die zuletzt erfolgreich veröffentlichte Website erhalten.

## Infrastruktur und Rahmen (verbindlich)
- Öffentliche statische Astro-Website: **Phasedrei**. n8n: **Hetzner-Server „Plattform2026“** (Docker, Traefik, bestehende n8n-Installation). Ein Backend-Dienst für den Crew-Bereich kann grundsätzlich ebenfalls dort laufen; **endgültige Sicherheitsarchitektur wird vor der Implementierung in 0.5.0 abgestimmt**.
- Volunteer-Kommunikation (Eingangsbestätigungen, Einsatzzusagen, Absagen, Erinnerungen, Handbuch-Benachrichtigungen) **ausschließlich über Notion und n8n**; keine zusätzliche Website-Version nötig.
- **Release-Gate (0.9.0 → 1.0.0):** Vor dem produktiven Deployment werden alle öffentlich erreichbaren Vorschauseiten und technischen Testzustände entfernt oder zuverlässig vom Produktions-Build ausgeschlossen; automatisierte Prüfung im Deploy-Workflow. Inventar: `docs/architecture/infrastructure-and-release.md`.

## Stand 0.1.2 (vorbereitet, nicht funktional)
- Crew-Bereich: Navigation, Übersicht, Passwortmaske (Vorschau), Handbuch-Darstellung mit Beispieldaten; Sicherheitsoptionen dokumentiert, **Entscheidung offen** (`docs/architecture/crew-area-security-options.md`).
- FAQ: zentrale, typisierte Datenquelle mit Freigabelogik und Validierung; Notion-Adapter folgt in 0.3.0.
- Automatisierungskonzept Notion → n8n → GitHub Actions → Astro → Phasedrei (`docs/architecture/automation-notion-n8n-github.md`).

## Offene Entscheidungen
- Sicherheitsarchitektur Crew-Bereich (Option B als Interim, Option D als Zielarchitektur empfohlen; vor 0.5.0 abzustimmen; Plattform2026 als Betriebsort grundsätzlich möglich).
- Deploy-Weg und Möglichkeiten bei Phasedrei; Backup/Isolation/Datenschutz auf Plattform2026; Passwortverteilung an Volunteers; Zuordnung Status → Nachricht und Versandkanal in n8n.

## Offen für 0.2.0
- Echte Fotos (siehe `src/assets/photos/README.md`), redaktionelle Texte (Über uns, Einsatzbeschreibungen), bestätigte Termine/Orte, Impressum, Datenschutz, Kontaktdaten, ggf. Social-Profile und Teilnahmevoraussetzungen.
