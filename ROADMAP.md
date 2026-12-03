# Roadmap
Die Roadmap dient der Orientierung; Änderungen erfolgen nach gemeinsamer Abstimmung.

| Version | Inhalt | Status |
|---|---|---|
| 0.1.0 | Technisches Grundgerüst und erstes Design | fertig |
| 0.1.1 | Premium Design Refinement & Volunteer Identity | fertig, Designrichtung freigegeben |
| 0.1.2 | Vorbereitung Crew-Bereich und FAQ-Architektur | nächster Schritt |
| 0.2.0 | Authentische Inhalte und Fotos | geplant |
| 0.3.0 | Notion-Datenbanken und Schnittstellen | geplant |
| 0.3.1 | Automatisierte FAQ-Veröffentlichung | geplant |
| 0.4.0 | Vormerkungssystem und n8n | geplant |
| 0.5.0 | Geschützter Crew-Bereich und digitale Handbücher | geplant |
| 0.9.0 | Geschützte Vorschau und Abnahme | geplant |
| 1.0.0 | Go-live | geplant |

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

## Offen für 0.2.0
- Echte Fotos (siehe `src/assets/photos/README.md`), redaktionelle Texte (Über uns, Einsatzbeschreibungen), bestätigte Termine/Orte, Impressum, Datenschutz, Kontaktdaten, ggf. Social-Profile und Teilnahmevoraussetzungen.
