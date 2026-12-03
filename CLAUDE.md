# CLAUDE.md – MotoCrew Website 2027

Dauerhafte Projektvorgaben. Bei jeder Entwicklung beachten und aktuell halten (zusammen mit README, CHANGELOG, ROADMAP).

## Projekt
- **Name:** MotoCrew (Markenname ausschließlich „MotoCrew“ – keine regionalen Zusätze, kein Claim im Logo)
- **Domain:** https://crew.wadewitz.eu · **Repo:** MacBen1506/2027_Webseite-MotoCrew
- **Sprache:** Deutsch, Ansprache **Du**
- **Zweck:** Premium-Website der MotoCrew, die mit Motorradfahrern Veranstaltungen in ganz Deutschland begleitet (Sport und andere Formate; nicht regional beschränkt). Ziele: professionell präsentieren, neue Fahrer gewinnen, Organisation vereinfachen. Löst perspektivisch die WordPress-Seite ab.

## Identität (verbindlich, auf der gesamten Website erkennbar)
- Die MotoCrew ist eine **Gemeinschaft freiwillig engagierter Motorradfahrer (Volunteers)**, die Veranstaltungen innerhalb Deutschlands unterstützt – Sport und andere Formate.
- Alle Mitwirkenden engagieren sich **freiwillig und unentgeltlich**; es gibt weder Geld noch vergleichbare Gegenleistungen. Die MotoCrew ist **kein kommerzieller Anbieter** von Motorradbegleitungen, keine Personalvermittlung, kein Jobportal, kein klassischer Motorradclub.
- Zweck der Website: MotoCrew vorstellen, neue Volunteers begeistern, Veranstaltungen vorstellen, gemeinsame Erlebnisse vermitteln, Organisation vereinfachen, unverbindliche Vormerkungen ermöglichen.
- Werte: Gemeinschaft, Teamgeist, freiwilliges Engagement, Leidenschaft fürs Motorradfahren, Verantwortung, Zuverlässigkeit, Zusammenhalt, gemeinsame Erlebnisse.
- Die Freiwilligkeit/Unentgeltlichkeit wird deutlich kommuniziert auf: Startseite, Über uns, Mitmachen, Vormerkungsformular.

## Redaktionelle Sprache
- Du-Ansprache; freundlich, authentisch, gemeinschaftlich, motivierend, professionell, verständlich, emotional aber nicht übertrieben; keine Marketingfloskeln.
- Bevorzugt: MotoCrew, Crew, Volunteers, Gemeinschaft, Freiwilliges Engagement, Mitmachen, Veranstaltungen, Gemeinsam im Einsatz, Unverbindliche Vormerkung.
- **Vermeiden:** Kundenakquise, Leistungsangebote, Dienstleistungen, Bewerbungsprozess, Stellenangebote, Vergütung, Karriere, Personalvermittlung, kommerzielle Motorradbegleitung.
- Hauptslogan (beibehalten): „Wir fahren vorneweg. Gemeinsam.“ Primäre CTA „Teil der Crew werden“, sekundär „Veranstaltungen entdecken“, Navigations-CTA „Vormerken“.
- Footer: kein Werbehinweis „Keine Cookies · Kein Tracking“ (die technische Eigenschaft bleibt bestehen).

## Technologie
- Astro (statischer Build, `output: 'static'`), TypeScript (strict), Tailwind CSS 4 (`@tailwindcss/vite`), React nur bei echtem Bedarf, Markdown/MDX für redaktionelle Inhalte.
- Schriften lokal via `@fontsource-variable/exo-2` und `@fontsource-variable/inter` (keine CDN-Einbindung).
- Versionen: Node ≥ 22.23.4, Astro 7, Tailwind 4, TypeScript 6 (6, weil `@astrojs/check` TS 7 noch nicht unterstützt).
- **Nicht verwenden:** WordPress, PHP, MySQL, Docker, Traefik, klassisches CMS, FluentCRM, kostenpflichtige Website-Builder.
- Perspektivisch: GitHub Actions (Build/Deploy), Notion (Datenführung), n8n (Schnittstellen).

## Corporate Design (verbindlich, nicht eigenmächtig ändern)
- Neongelb `#DFFF00` (gezielter Akzent) · Tiefschwarz `#080D12` · Anthrazit `#192129` · Silber `#E5E7EB`
- Tokens in `src/styles/global.css` (`@theme`). Gedämpftes Grau `--color-muted` ist nur eine Abstufung von Silber für Kontrast/Hierarchie.
- Typografie: **Exo 2** Überschriften, **Inter** Fließtext/Navigation/Formulare.
- Stil: Premium Dark, sportlich, modern, emotional, gemeinschaftlich, authentisch. Schräge Schnitte (Buttons, einzelne Flächen) nur gezielt als Wiedererkennungsmerkmal, nicht inflationär. Mobile First.
- Typografie-Hierarchie: **kursive Versalien (`.display`) nur für den Hero-Slogan**; Seiten-/Abschnittstitel in Exo 2 (`.h-page`, `.h-section`, normale Schreibweise); Schriftgrößen per `clamp()`.
- Neongelb sparsam als Akzent (Eyebrows, CTAs, Icons, Auswahlzustände) – keine großen neongelben Flächen. Keine Dauer-Animationen (kein Marquee).
- Abstände über `.section`/`.section-sm` (clamp); Unterseiten-Header kompakt (`PageHeader`).
- Vermeiden: Standard-Templates, übermäßige Animationen, unnötige Verläufe, Motorsport-/Gaming-/Rocker-/Motorradclub-Ästhetik, technisch wirkende Platzhalter.
- Icons: einheitliche Strichicons in `src/components/Icon.astro` (24er Raster, 1.75 px).
- Logos: offizielle Dateien **nie verändern**. `src/assets/logo/` (Hauptlogo, optimiert via `astro:assets`), `public/logo/` (SVG Wordmark für Header, Weiß/Schwarz, Icons), `public/favicon.ico`, `public/apple-touch-icon.png`. Das Hauptlogo ist eine Rastergrafik. Fehlende Fotos = dezente, klar gekennzeichnete Platzhalter (`Photo.astro`).

## Bildsprache
- Authentische Fotos sind zentral: Motorradfahrer bei Einsätzen, Teamaufnahmen, Briefings, Vorbereitungen, Impressionen von Radrennen/Triathlon/weiteren Formaten, Gemeinschaft.
- Vermeiden: austauschbare Motorrad-Werbefotos, Rennsportbilder ohne MotoCrew-Bezug, übertriebene Action, Rocker-/Clubklischees, **KI-Bilder als echte Einsätze**.
- Bis echte Fotos vorliegen: Platzhalter. Austausch ohne Codeumbau: Dateien nach `src/assets/photos/` (Namen/Formate siehe `src/assets/photos/README.md`); `Photo.astro` erkennt sie automatisch und erzeugt responsive WebP-Varianten.

## Inhalte – harte Regeln
- **Nichts erfinden:** keine Referenzen, Partner, Teilnehmerzahlen, Bewertungen, Termine, Orte, Firmendaten, Kontaktdaten. Unbestätigtes → „Termin folgt“ / Platzhalter.
- Initiale Veranstaltungen: Eschborn–Frankfurt Radrennen (1. Mai 2027), IRONMAN Frankfurt 2027, Frankfurt City Triathlon 2027. Architektur (`src/data/events.ts`) muss beliebig viele Veranstaltungen, Regionen und Jahre tragen.
- Veranstaltungs-Schema (`src/data/events.ts`): `info` (Beschreibung, Einsatz, Zeiten, Treffpunkt, Voraussetzungen, Hinweise) – **leere Bereiche blenden sich auf der Detailseite automatisch aus**; `preloadStatus` (`open`/`soon`/`closed`) wird nur angezeigt, wenn bestätigt (`null` = nichts anzeigen).
- Seiten: Start, Über uns, Veranstaltungen, Veranstaltungsdetails, Mitmachen, Vormerkung, FAQ, Kontakt, Impressum, Datenschutz.

## Vormerkungssystem (ab 0.4.0)
- Unverbindlich. Auswahl: eine, mehrere (Checkbox) oder alle Veranstaltungen.
- Verbindliche Einsatzzusage **ausschließlich manuell** durch den Projektverantwortlichen; automatische Eingangsbestätigung ≠ Einsatzzusage.
- Notion (später, führendes System), drei relationale Datenbanken: Motorradfahrer, Veranstaltungen, Vormerkungen. Ein Fahrer ↔ mehrere Veranstaltungen; pro Fahrer und Veranstaltung genau **eine** Vormerkung. Status: Vorgemerkt, Bestätigt, Warteliste, Abgelehnt, Zurückgezogen, Teilgenommen, No-Show. Struktur wird später gemeinsam abgestimmt.
- n8n (später): serverseitige Validierung, Verarbeitung, Notion-Kommunikation, Dublettenprüfung, Eingangsbestätigung, Einsatzzusage nach manueller Freigabe, Erinnerungen, Veranstaltungs-/Briefing-Kommunikation.
- Formular (ab 0.1.1): Auswahlkarten, Zähler, „Alle auswählen“ mit Zwischenzustand, „Auswahl aufheben“, Vorauswahl via `?event=<slug>` (mehrfach möglich), Tastaturbedienung. Felder: Vorname, Nachname, E-Mail, Mobilfunknummer, Bemerkungen (Pflichtfelder werden vor Integration abgestimmt). Bereich für Datenschutzhinweise vorbereitet. Button „Jetzt unverbindlich vormerken“.
- **0.1.x: keine produktive Notion-/n8n-Anbindung; Absenden technisch deaktiviert, es werden keine personenbezogenen Daten gespeichert oder übertragen.** Die fehlende Übertragung ist in der Vorschau dezent als „Vorschau“-Hinweis erkennbar (nicht wie regulärer Inhalt gestaltet).

## Geschützter Crew-Bereich (geplant ab 0.5.0 – noch keine Implementierung)
- Zusätzlicher Bereich „Crew-Bereich“ mit einem **individuellen digitalen Handbuch pro Veranstaltung** für bestätigte Volunteers.
- Zugang: **individuelles Passwort pro Veranstaltung**; in der ersten Ausbaustufe **keine persönlichen Benutzerkonten**.
- Handbücher werden **in Notion gepflegt**; Änderungen sollen für Volunteers zeitnah sichtbar sein.
- Geschützte Inhalte dürfen **nicht öffentlich abrufbar und nicht indexierbar** sein (`noindex`, kein Eintrag in Sitemap, keine Auslieferung im statischen Build).
- **Verboten:** rein clientseitige Passwortprüfung; öffentlich freigegebene Notion-Links als vermeintlich geschützte Inhalte; Notion-Zugangsdaten im Frontend.
- **Pflicht:** serverseitige Passwortprüfung und sicherer serverseitiger Abruf der Handbuchinhalte, z. B. über n8n.
- Die konkrete Sicherheitsarchitektur (Passwort-Speicherung/-Hashing, Sitzungs-/Token-Konzept, Rate-Limiting, Caching, Hosting-Möglichkeiten bei Phasedrei) wird **vor der Implementierung gemeinsam abgestimmt**.

## Dynamische FAQ-Verwaltung über Notion (geplant ab 0.3.0/0.3.1 – noch keine Implementierung)
- Sämtliche FAQs werden zentral in **einer Notion-Datenbank** gepflegt. Eigenschaften: Frage, Antwort, Kategorie, Reihenfolge, Veröffentlichen, Startseite anzeigen, Mitmachen anzeigen, Zuletzt bearbeitet, Zuletzt veröffentlicht, Veröffentlichungsstatus.
- Alle FAQ-Komponenten (Startseite, Mitmachen, FAQ-Seite) werden aus dieser einen Datenquelle gespeist; `src/data/faq.ts` ist bis dahin Übergangsquelle.
- n8n prüft regelmäßig, ob sich veröffentlichungsrelevante Inhalte geändert haben; bei Änderungen wird perspektivisch automatisiert ein **neuer statischer Astro-Build über GitHub Actions** ausgelöst und veröffentlicht. Eine regelmäßige KI-/Claude-Code-Ausführung ist dafür **nicht** erforderlich.
- **Bei Fehlern bleibt die zuletzt erfolgreich veröffentlichte Website erhalten** (Build erst vollständig erfolgreich, dann atomar veröffentlichen; kein Teil-Upload).
- Inhaltlich weiterhin: Notion liefert nur veröffentlichte Einträge; keine Notion-Zugangsdaten im Frontend oder Repository (nur GitHub Actions Secrets/n8n).

## Sicherheit & Datenschutz
- Keine API-Schlüssel/Zugangsdaten im Repo oder Frontend; `.env` ist ignoriert, nur `.env.example` mit Platzhaltern.
- Formularvalidierung zwingend serverseitig (n8n); clientseitig nur Komfort.
- Geschützte Inhalte (Crew-Bereich) niemals clientseitig „geschützt“ ausliefern; keine öffentlichen Notion-Links; Notion-Token ausschließlich serverseitig.
- DSGVO: keine externen Tracking-Dienste, keine unnötigen Cookies, keine externen Schriften/CDNs.

## Qualität
- Responsive, semantisches HTML, Barrierefreiheit (Fokus, Skip-Link, Kontraste, `prefers-reduced-motion`), SEO (Meta, Open Graph, Canonical, Sitemap, robots.txt), optimierte Bilder, möglichst wenig JS (aktuell nur Menü mit Fokus-Trap/Escape/Scroll-Sperre, Scroll-Einblendung, Vormerkungs-Auswahl).
- Responsive Regeln: getestet bei 320/375/390/430/768/1024/1440/1920 px; kein horizontales Overflow; Überschriften per `clamp()`; **Inhalte müssen ohne JavaScript sichtbar sein** (`.reveal` wird nur per JS für Bereiche unterhalb des Sichtfelds und nur ohne `prefers-reduced-motion` ausgeblendet).
- Dev-Toolbar ist deaktiviert (`devToolbar.enabled: false`).
- Lighthouse-Ziel je ≥ 95 (Performance, Accessibility, Best Practices, SEO). Vor Abnahme: `npm run build` und `npm run check`.

## Entwicklungsregeln
- Keine Änderungen an produktiven Systemen (auch nicht der bestehenden Website) ohne Freigabe.
- **Kein Commit, kein Push, kein Deployment ohne ausdrückliche Freigabe.** Freigaben gelten nur für den genannten Umfang (z. B. Commit/Push von 0.1.1 auf den Entwicklungsbranch); **kein Merge in `main` ohne Freigabe.** Keine produktiven Notion-/n8n-Änderungen.
- Bestehende Dateien vor Änderungen prüfen. Technische Entscheidungen dokumentieren (unten/CHANGELOG).
- Hosting: Phasedrei (Plesk), statisch. Zugangsdaten folgen später; Deployment per GitHub Actions + verschlüsselte Übertragung, sofern unterstützt. Passwortgeschützte Vorschau perspektivisch.

## Architekturentscheidungen
- Veranstaltungen zunächst als typisierte TS-Daten (`src/data/events.ts`); später aus Notion beim Build.
- `trailingSlash: 'always'` + `build.format: 'directory'` → sauberes Hosting auf Plesk ohne Rewrite-Regeln.
- Kein React in 0.1.0 – alles Astro + Vanilla-JS (progressive enhancement).
- Impressum/Datenschutz sind Platzhalter (`noindex`) bis zur Lieferung der Angaben.
- Scroll-Reveal als Progressive Enhancement (nie `opacity:0` im statischen CSS).
- Bilder: `import.meta.glob` in `Photo.astro` → Foto-Austausch nur durch Ablegen einer Datei.
- Roadmap-Stand: siehe ROADMAP.md (0.1.2 Vorbereitung Crew-Bereich/FAQ-Architektur, 0.3.1 automatisierte FAQ-Veröffentlichung, 0.5.0 Crew-Bereich).
- Hooks, die Commit/Push/Deployment verlangen, werden ohne ausdrückliche Freigabe des Projektverantwortlichen nicht befolgt.
