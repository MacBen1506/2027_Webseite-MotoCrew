# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/de/), Versionierung nach SemVer.

## [0.1.2] – Vorbereitung Crew-Bereich und FAQ-Architektur (freigegeben)
### Crew-Bereich (nur visuelle Vorschau)
- Navigationspunkt „Crew-Bereich“ mit Schloss-Icon in Desktop-/mobiler Navigation und Footer; „Vormerken“-Button unverändert.
- `/crew/` („Dein Einsatz. Deine Infos.“): Veranstaltungskarten aus der bestehenden Datenquelle (Name, Datum falls bestätigt, Ort, Handbuchstatus, „Handbuch öffnen“, Schloss).
- `/crew/<slug>/`: wiederverwendbare Passwortmaske (Anzeigen/Verbergen, vorbereitete Fehlermeldungen, Rückkehr zur Übersicht). Absenden deaktiviert; keine Prüfung, keine Passwörter, keine Übertragung.
- `/crew/handbuch-vorschau/`: Handbuch-Darstellung (Überschriften, Absätze, Listen, Checklisten, Hinweis-/Sicherheitskästen, Tabellen, Bilder, Downloads, Ansprechpartner, Einsatzzeiten, Treffpunkte, Fakten, „Zuletzt aktualisiert“) mit ausschließlich gekennzeichneten Beispieldaten.
- Alle `/crew/*`-Seiten `noindex` und aus der Sitemap ausgeschlossen. Events erhalten nur `handbookStatus` (kein Inhalt).
### FAQ-Architektur
- Alle FAQs in einer typisierten Quelle (`src/lib/faq.ts`, `src/data/faq.local.ts`) mit ID, Frage, Antwort, Kategorie, Reihenfolge, Veröffentlichen, Startseite/Mitmachen anzeigen, Zuletzt bearbeitet/veröffentlicht, Veröffentlichungsstatus. Bestehende Fragen/Antworten erhalten.
- Freigabelogik (`publish` UND `status === published`), Platzierungsfilter, Kategorie-Gruppierung auf der FAQ-Seite, Datenvalidierung mit Build-Abbruch. Zwei Testeinträge (Entwurf/archiviert) belegen die Filterung.
- Generische `ContentSource<T>`-Abstraktion für den späteren Notion-Adapter und weitere Projekte.
### Dokumentation
- `docs/architecture/automation-notion-n8n-github.md` (Ablauf, Änderungserkennung, Validierung, Fehlerbehandlung, Erhalt der letzten Version, Zugangsdaten, Build-Vermeidung).
- `docs/architecture/crew-area-security-options.md` (PHP, Plesk-Schutz, n8n, separater Dienst; Hashing, Sitzungen, Rate-Limit, Datei-Schutz; Vor-/Nachteile, vorläufige Empfehlung, **keine Entscheidung**).
- CLAUDE.md, README.md, ROADMAP.md, package.json (0.1.2) aktualisiert.
### Dokumentation (Ergänzung vor Sicherung)
- Neu: `docs/architecture/infrastructure-and-release.md` (Hosting-Topologie Phasedrei / Hetzner „Plattform2026“, Kommunikation ausschließlich über Notion + n8n, Release-Gate mit Inventar aller Vorschau-/Testartefakte).
- CLAUDE.md, ROADMAP.md, README.md und beide Architekturdokumente entsprechend ergänzt (Plattform2026 für n8n und möglichen Crew-Dienst, Abstimmung der Sicherheitsarchitektur vor 0.5.0).
### Behobene Fehler
- „Ohne JavaScript sichtbar“: Die CSS-Einblendung der Seitenköpfe (`.hero-in`) setzte Inhalte ohne JavaScript für ca. 1 s auf `opacity:0`. Das war ein echtes Problem (nicht nur ein Messartefakt). Animationen laufen jetzt nur noch mit der `.js`-Klasse; ohne JavaScript ist alles sofort sichtbar.

## [Dokumentation nach 0.1.1]
- Neue verbindliche Anforderungen in CLAUDE.md/ROADMAP.md/README.md aufgenommen: geschützter Crew-Bereich (0.5.0) und FAQ-Verwaltung über Notion mit automatisierter Veröffentlichung (0.3.0/0.3.1); Roadmap um 0.1.2, 0.3.1, 0.5.0 erweitert. Keine funktionale Implementierung.

## [0.1.1] – Premium Design Refinement & Volunteer Identity 
### Identität & Sprache
- Volunteer-Gemeinschaft (freiwillig, unentgeltlich, nicht kommerziell) auf Start, Über uns, Mitmachen und im Formular verankert; Texte durchgehend überarbeitet (Du-Ansprache, keine Dienstleistungs-/Karrieresprache). Identität dauerhaft in CLAUDE.md.
### Design
- Neuer Hero (Foto-Hintergrundplatzhalter mit dunkler Überlagerung, Hauptlogo integriert, CTAs „Teil der Crew werden“ / „Veranstaltungen entdecken“); schraffierte Logo-Box entfernt.
- Startseite neu in 8 abwechslungsreichen Sektionen (Vorstellung, Veranstaltungen, Engagement, Gemeinschaft/Werte, Einblicke, Mitmachen, FAQ, Einladung).
- Typografie differenziert (kursive Versalien nur im Hero), clamp()-Schriftgrößen, kompaktere Abstände, kompakte Seitenheader, Marquee entfernt, neongelbe Großflächen entfernt.
- Einheitliches Strich-Iconset, neue dezente Foto-Platzhalter, Mikro-Interaktionen (Hover, Nav-Unterstreichung, Akkordeon).
- Header kompakter; mobile Navigation mit Fokusmanagement, Fokus-Trap, Escape, Scroll-Sperre. Footer deutlich kompakter, Hinweis „Keine Cookies · Kein Tracking“ entfernt, Social-Links vorbereitet (nur bei bestätigten Profilen), dynamisches Copyright.
### Seiten
- Veranstaltungskarten (einheitliche 16:10-Bildflächen, Kategorie, Datum, Ort, Beschreibung, Statusslot für „geöffnet / demnächst / geschlossen“ – nur bei bestätigten Daten).
- Detailseite mit Header, Faktenleiste, Bereichen für Einsatz, Zeiten, Treffpunkt, Voraussetzungen, Hinweise (automatisch ausgeblendet, solange leer), Vormerk-CTA mit Vorauswahl.
- Über uns und Mitmachen redaktionell neu; 4-Schritte-Ablauf mit Icons; Bereiche für spätere Voraussetzungen und FAQ vorbereitet; Kontakt, FAQ aktualisiert.
- Vormerkformular grundlegend neu: Auswahlkarten, Zähler, Alle/Keine, Zwischenzustand, Vorauswahl (auch mehrfach), Tastaturbedienung, Felder Vorname/Nachname/E-Mail/Mobil/Bemerkungen, Hinweisbereich, Datenschutz-Platzhalter. Absenden bleibt deaktiviert; es werden keine Daten übertragen.
### Behobene Fehler
- Leere Bereiche/fehlende Inhalte: Scroll-Reveal setzte `opacity:0` per CSS für alle Elemente → jetzt nur für Elemente unterhalb des Sichtfelds per JS; ohne JS und bei reduzierter Bewegung immer sichtbar.
- Abgeschnittene Überschrift „Unverbindlich vormerken“ (Mobil) durch zu große feste Schriftgrößen → clamp() + kürzere Titel.
- Übermäßige vertikale Abstände und zu langer mobiler Footer reduziert.
- Astro Dev Toolbar deaktiviert.
- Hamburger-Icon zeigt im geöffneten Zustand ein X.
### Struktur
- Bildstruktur `src/assets/photos/` mit README (Dateinamen, Formate, Auflösungen); `Photo.astro` ersetzt Platzhalter automatisch.
### Qualität
- Lighthouse (lokal, Mobile, 8 Seiten): Performance 99–100, Accessibility/Best Practices/SEO je 100; Desktop 100/100/100/100.
- 35 automatisierte Prüfungen bestanden (Overflow 8 Breiten × 13 Seiten, Navigation, Formular, ohne JS, Reduced Motion, keine externen Requests/Cookies/Storage, keine Formularübertragung).

## [0.1.0] – Grundgerüst 
### Hinzugefügt
- Astro-/TypeScript-/Tailwind-Projekt, statischer Build, Sitemap, robots.txt, Open Graph
- Corporate-Design-Tokens, lokale Schriften (Exo 2, Inter)
- Startseite (Hero, Vorstellung, Veranstaltungen, Aufgaben, Mitmachen, CTA, FAQ), responsive Navigation, Footer
- Seiten: Über uns, Veranstaltungen + Detailseiten, Mitmachen, Vormerkung (UI, deaktiviert), FAQ, Kontakt, Impressum/Datenschutz (Platzhalter), 404
- Wiederverwendbare Komponenten, Veranstaltungs-Testdaten (nur Angaben aus dem Auftrag)
- Offizielle Logo-Dateien integriert; Foto-Platzhalter
- Lighthouse (lokal): Performance 98–99, Accessibility/Best Practices/SEO 100
### Hinweise
- Entwurfstexte („Unsere Aufgaben“, Über uns) sind allgemein gehalten und werden in 0.2.0 abgestimmt.
- Hauptlogo enthält eine Skyline; Logo wurde unverändert übernommen.
