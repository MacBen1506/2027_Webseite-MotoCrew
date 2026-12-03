# MotoCrew Website 2027

Premium-Website der MotoCrew (https://crew.wadewitz.eu). Astro · TypeScript · Tailwind CSS · statischer Build.

**Stand:** Version 0.1.1 (Premium Design Refinement & Volunteer Identity, Designrichtung freigegeben). Als Nächstes: 0.1.2 – Vorbereitung Crew-Bereich und FAQ-Architektur. Die MotoCrew ist eine Gemeinschaft freiwilliger Motorradfahrer (Volunteers). Siehe [ROADMAP](ROADMAP.md), [CHANGELOG](CHANGELOG.md), Projektvorgaben in [CLAUDE.md](CLAUDE.md).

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
src/data         Seiten-/Navigationsdaten, Veranstaltungen (Testdaten), FAQ
src/pages        Seiten (Start, Über uns, Veranstaltungen, Vormerkung …)
src/styles       Design-Tokens & Komponentenklassen
src/assets/logo  Offizielle Logos (nicht verändern)
src/assets/photos Echte Fotos hier ablegen – siehe README dort (Dateinamen/Formate)
public           robots.txt, Icons, OG-Bild, SVG-Logos
```
Hosting: statisches `dist/` auf Phasedrei (Plesk). Deployment folgt in 0.9.0 nach Freigabe. Konfiguration: `.env.example` (keine Geheimnisse committen).

## Geplante Erweiterungen (noch nicht implementiert)
- **FAQ aus Notion** (0.3.0/0.3.1): zentrale Notion-Datenbank → n8n erkennt Änderungen → statischer Astro-Build per GitHub Actions. Bei Fehlern bleibt die letzte erfolgreiche Version online.
- **Crew-Bereich** (0.5.0): geschützte digitale Handbücher je Veranstaltung (Passwort pro Veranstaltung, serverseitige Prüfung, Notion-Inhalte, nicht indexierbar). Sicherheitsarchitektur wird vorab abgestimmt.

Details: [CLAUDE.md](CLAUDE.md) und [ROADMAP.md](ROADMAP.md).
