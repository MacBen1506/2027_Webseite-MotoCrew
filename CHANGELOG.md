# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/de/), Versionierung nach SemVer.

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
