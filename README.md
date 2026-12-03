# MotoCrew Website 2027

Premium-Website der MotoCrew (https://crew.wadewitz.eu). Astro · TypeScript · Tailwind CSS · statischer Build.

**Stand:** Version 0.1.2 – Vorbereitung Crew-Bereich und FAQ-Architektur (aufbauend auf 0.1.1, Commit `4a40609`). Die MotoCrew ist eine Gemeinschaft freiwilliger Motorradfahrer (Volunteers). Siehe [ROADMAP](ROADMAP.md), [CHANGELOG](CHANGELOG.md), Projektvorgaben in [CLAUDE.md](CLAUDE.md).

## Entwicklung
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # statischer Build nach dist/
npm run preview   # Build lokal ansehen
npm run check     # Typ-/Astro-Check
```
Voraussetzung: Node ≥ 22.23.4.

## Struktur
```
src/layouts      Basislayout (SEO, OG, Skip-Link)
src/components   Header, Footer, Photo, Icon, EventCard, Steps, FaqList, InviteBand …
src/data         Seiten-/Navigationsdaten, Veranstaltungen (Testdaten), faq.local.ts, crew/ (Beispieldaten)
src/lib          content-source.ts, faq.ts (Modell/Validierung/Filter), handbook.ts (Handbuch-Modell)
docs/architecture  Automatisierungskonzept, Sicherheitsoptionen Crew-Bereich
src/pages        Seiten (Start, Über uns, Veranstaltungen, Vormerkung …)
src/styles       Design-Tokens & Komponentenklassen
src/assets/logo  Offizielle Logos (nicht verändern)
src/assets/photos Echte Fotos hier ablegen – siehe README dort (Dateinamen/Formate)
public           robots.txt, Icons, OG-Bild, SVG-Logos
```
Hosting: statisches `dist/` auf Phasedrei (Plesk). Deployment folgt in 0.9.0 nach Freigabe. Konfiguration: `.env.example` (keine Geheimnisse committen).

## Crew-Bereich und FAQ (Stand 0.1.2)
- **Crew-Bereich** (`/crew/`): visuelle Vorschau – Übersicht, Passwortmaske, Handbuch-Darstellung mit Beispieldaten. **Keine Authentifizierung, keine echten Inhalte.** Seiten sind `noindex` und nicht in der Sitemap. Sicherheitsarchitektur noch nicht entschieden: [Optionen](docs/architecture/crew-area-security-options.md).
- **FAQ**: eine zentrale typisierte Quelle (`src/lib/faq.ts`, Daten in `src/data/faq.local.ts`); nur Einträge mit „Veröffentlichen“ und Status „published“ erscheinen. Später ersetzt ein Notion-Adapter die Quelle.
- **Automatisierung** (Konzept, nichts eingerichtet): [Notion → n8n → GitHub Actions → Astro → Phasedrei](docs/architecture/automation-notion-n8n-github.md).

- **Infrastruktur:** Website statisch bei Phasedrei; n8n (und ggf. ein späterer Crew-Dienst) auf dem Hetzner-Server „Plattform2026“. Volunteer-Kommunikation ausschließlich über Notion + n8n. **Release-Gate:** Vorschauseiten/Testzustände werden vor dem Go-live entfernt bzw. ausgeschlossen – [Details](docs/architecture/infrastructure-and-release.md).

Weitere Details: [CLAUDE.md](CLAUDE.md) und [ROADMAP.md](ROADMAP.md).
