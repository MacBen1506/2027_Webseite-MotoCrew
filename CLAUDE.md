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

## Pilotprojekt – wiederverwendbare Architektur
- Die MotoCrew-Website ist Pilotprojekt für künftige Websites. Notion-Anbindung, FAQ-Verwaltung, geschützte Bereiche und automatisierte Veröffentlichung werden **modular, wartbar und projektübergreifend wiederverwendbar** gebaut – **ohne Overengineering**.
- Muster: generische Schnittstelle `ContentSource<T>` (`src/lib/content-source.ts`), je Inhaltstyp ein Modul `src/lib/<typ>.ts` (Typen, Validator, Freigabefilter, Selektoren) und eine lokale Quelle `src/data/<typ>.local.ts`; später ersetzt ein Notion-Adapter nur die Quelle.
- Architekturdokumente: `docs/architecture/` (Automatisierung, Crew-Bereich-Sicherheitsoptionen).

## Hosting-Topologie und Kommunikation (verbindlich)
- **Öffentliche statische Astro-Website:** bleibt bei **Phasedrei** (Plesk, klassisches Webhosting).
- **n8n:** läuft auf dem eigenen **Hetzner-Server „Plattform2026“** (Docker, Traefik, bestehende n8n-Installation).
- **Backend-Dienst für den geschützten Crew-Bereich:** kann grundsätzlich ebenfalls auf Plattform2026 betrieben werden. **Die endgültige Sicherheitsarchitektur wird vor der Implementierung in 0.5.0 gemeinsam abgestimmt**; bis dahin keine Festlegung und keine Implementierung.
- **Volunteer-Kommunikation** – Eingangsbestätigungen, Einsatzzusagen, Absagen, Erinnerungen, Handbuch-Benachrichtigungen – läuft **ausschließlich über Notion und n8n**. Die Website versendet nichts; dafür ist **keine zusätzliche Website-Version** nötig.
- Keine Änderungen an Phasedrei, Hetzner/Plattform2026, Notion, n8n oder DNS ohne ausdrückliche Freigabe.
- Details: `docs/architecture/infrastructure-and-release.md`.

## Release-Gate vor dem Go-live (verbindlich)
- Vor dem produktiven Deployment müssen **sämtliche öffentlich erreichbaren Vorschauseiten und technischen Testzustände entfernt oder zuverlässig ausgeschlossen** werden – im Produktions-Build **nicht erzeugt** (`noindex`/`robots.txt` allein genügen nicht).
- Betroffen (Stand 0.1.2): `/crew/handbuch-vorschau/` samt Beispieldaten und Verweisen, `?zustand=`-Fehlerzustandsvorschau, „Vorschau“-Hinweise, deaktivierte Absenden-Buttons, FAQ-Testeinträge (`test-*`), Platzhalter-Rechtstexte, Test-/Platzhalterdaten. Vollständige Tabelle: `docs/architecture/infrastructure-and-release.md`.
- Vorgesehen: Umgebungsschalter im Build (z. B. `MOTOCREW_ENV=production`) und automatisiertes Release-Gate im Deploy-Workflow (bricht ab, wenn Vorschau-/Testmarker in `dist/` gefunden werden). Einplanung in 0.9.0; Freigabe zum Deployment nur durch den Projektverantwortlichen.
- **Neue Vorschau-/Testartefakte müssen im Inventar des Dokuments ergänzt werden.**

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
- Seiten: Start, Über uns, Crew-Bereich (`/crew/`), Veranstaltungen, Veranstaltungsdetails, Mitmachen, Vormerkung, FAQ, Kontakt, Impressum, Datenschutz.

## Vormerkungssystem (ab 0.4.0)
- Unverbindlich. Auswahl: eine, mehrere (Checkbox) oder alle Veranstaltungen.
- Verbindliche Einsatzzusage **ausschließlich manuell** durch den Projektverantwortlichen; automatische Eingangsbestätigung ≠ Einsatzzusage.
- Kommunikation mit Volunteers (Bestätigungen, Zusagen, Absagen, Erinnerungen, Handbuch-Hinweise) ausschließlich über Notion + n8n; keine Versandlogik in der Website.
- Notion (später, führendes System), drei relationale Datenbanken: Motorradfahrer, Veranstaltungen, Vormerkungen. Ein Fahrer ↔ mehrere Veranstaltungen; pro Fahrer und Veranstaltung genau **eine** Vormerkung. Status: Vorgemerkt, Bestätigt, Warteliste, Abgelehnt, Zurückgezogen, Teilgenommen, No-Show. Struktur wird später gemeinsam abgestimmt.
- n8n (später): serverseitige Validierung, Verarbeitung, Notion-Kommunikation, Dublettenprüfung, Eingangsbestätigung, Einsatzzusage nach manueller Freigabe, Erinnerungen, Veranstaltungs-/Briefing-Kommunikation.
- Formular (ab 0.1.1): Auswahlkarten, Zähler, „Alle auswählen“ mit Zwischenzustand, „Auswahl aufheben“, Vorauswahl via `?event=<slug>` (mehrfach möglich), Tastaturbedienung. Felder: Vorname, Nachname, E-Mail, Mobilfunknummer, Bemerkungen (Pflichtfelder werden vor Integration abgestimmt). Bereich für Datenschutzhinweise vorbereitet. Button „Jetzt unverbindlich vormerken“.
- **0.1.x: keine produktive Notion-/n8n-Anbindung; Absenden technisch deaktiviert, es werden keine personenbezogenen Daten gespeichert oder übertragen.** Die fehlende Übertragung ist in der Vorschau dezent als „Vorschau“-Hinweis erkennbar (nicht wie regulärer Inhalt gestaltet).

## Geschützter Crew-Bereich (Vorbereitung ab 0.1.2, Funktion ab 0.5.0)
- „Crew-Bereich“ mit **individuellem digitalem Handbuch pro Veranstaltung** für bestätigte Volunteers.
- Zugang: **individuelles Passwort pro Veranstaltung**; in der ersten Ausbaustufe **keine persönlichen Benutzerkonten**.
- Handbücher werden **in Notion gepflegt**; Änderungen sollen zeitnah sichtbar sein.
- Geschützte Inhalte dürfen **nicht öffentlich abrufbar und nicht indexierbar** sein.
- **Verboten:** rein clientseitige Passwortprüfung; öffentlich freigegebene Notion-Links; Notion-Zugangsdaten im Frontend; fest hinterlegte Passwörter im Code; echte/vertrauliche Handbuchinhalte im Repository oder statischen Build.
- **Pflicht:** serverseitige Passwortprüfung und sicherer serverseitiger Abruf (z. B. n8n bzw. separater abgesicherter Dienst, ggf. auf Plattform2026). **Die Sicherheitsarchitektur ist noch nicht entschieden** – Optionen und vorläufige Empfehlung stehen in `docs/architecture/crew-area-security-options.md` und werden vor der Implementierung gemeinsam abgestimmt.
- **Stand 0.1.2 (nur visuelle Vorschau, keine Authentifizierung):**
  - Navigation „Crew-Bereich“ mit Schloss-Icon (Desktop, mobil, Footer), `nav` in `src/data/site.ts`.
  - `/crew/` Übersicht („Dein Einsatz. Deine Infos.“) aus der vorhandenen Veranstaltungsquelle `src/data/events.ts` (kein doppelter Datenbestand; öffentlich ist nur `handbookStatus`).
  - `/crew/<slug>/` wiederverwendbare Passwortmaske (`PasswordGate.astro`): Anzeigen/Verbergen, vorbereitete Fehlermeldungen (Vorschau per `?zustand=leer|falsch|gesperrt|nicht-verfuegbar`), Absenden deaktiviert, es wird nichts geprüft oder übertragen.
  - `/crew/handbuch-vorschau/` Darstellung eines Handbuchs (`handbook/Handbook.astro`, Modell `src/lib/handbook.ts`) **ausschließlich mit eindeutig gekennzeichneten Beispieldaten** (`src/data/crew/handbook-sample.ts`).
  - Alle `/crew/*`-Seiten: `noindex`, nicht in der Sitemap. Vorschauseite und Testzustände unterliegen dem **Release-Gate** (siehe oben).
  - **Echte Handbuchinhalte gehören nie in dieses Repository oder den statischen Build.**

## FAQ-Verwaltung über Notion (Architektur ab 0.1.2, Anbindung 0.3.0, Automatisierung 0.3.1)
- Sämtliche FAQs kommen aus **einer zentralen Datenquelle** (`src/lib/faq.ts`, lokal: `src/data/faq.local.ts`). Alle FAQ-Komponenten (Startseite, Mitmachen, FAQ-Seite) nutzen sie über `getFaqs({ placement })` bzw. `getFaqsByCategory()`.
- Modell = Notion-Eigenschaften: ID, Frage, Antwort, Kategorie, Reihenfolge, Veröffentlichen, Startseite anzeigen, Mitmachen anzeigen, Zuletzt bearbeitet, Zuletzt veröffentlicht, Veröffentlichungsstatus (`draft|in-review|published|archived`).
- **Sichtbar ist nur, was `publish === true` UND `status === 'published'` hat.** Platzierung über `showOnHome`/`showOnJoin`. Validierung (`validateFaqs`) bricht den Build bei ungültigen Daten ab.
- Notion-Adapter ersetzt später nur `activeSource()` in `src/lib/faq.ts`. Noch keine produktive Notion-Anbindung.
- Automatisierung (Konzept, `docs/architecture/automation-notion-n8n-github.md`): Notion → n8n (erkennt veröffentlichungsrelevante Änderungen per Hash) → GitHub Actions → statischer Astro-Build → Phasedrei. n8n prüft regelmäßig; bei Änderung wird ein Build ausgelöst und veröffentlicht. **Keine regelmäßige KI-/Claude-Code-Ausführung nötig.** Bei Fehlern bleibt die zuletzt erfolgreich veröffentlichte Website erhalten (Staging-Build, Release-Verzeichnis, atomares Umschalten). Keine Notion-Zugangsdaten im Frontend/Repo (nur GitHub Secrets/n8n-Credentials); keine unnötigen Builds (Hash, Entprellung, concurrency). Noch keine produktiven Workflows.

## Sicherheit & Datenschutz
- Keine API-Schlüssel/Zugangsdaten im Repo oder Frontend; `.env` ist ignoriert, nur `.env.example` mit Platzhaltern.
- Formularvalidierung zwingend serverseitig (n8n); clientseitig nur Komfort.
- Geschützte Inhalte (Crew-Bereich) niemals clientseitig „geschützt“ ausliefern; keine öffentlichen Notion-Links; Notion-Token ausschließlich serverseitig.
- DSGVO: keine externen Tracking-Dienste, keine unnötigen Cookies, keine externen Schriften/CDNs.

## Qualität
- Responsive, semantisches HTML, Barrierefreiheit (Fokus, Skip-Link, Kontraste, `prefers-reduced-motion`), SEO (Meta, Open Graph, Canonical, Sitemap, robots.txt), optimierte Bilder, möglichst wenig JS (aktuell nur Menü mit Fokus-Trap/Escape/Scroll-Sperre, Scroll-Einblendung, Vormerkungs-Auswahl, Anzeigen/Verbergen im Passwortfeld der Vorschau).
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
- Scroll-Reveal **und** Seitenkopf-Einblendung (`.hero-in`) als Progressive Enhancement: nie `opacity:0` im statischen CSS; Animationen nur unter `.js`. Ohne JavaScript ist alles sofort sichtbar.
- Entscheidung zur Sicherheitsarchitektur des Crew-Bereichs ist bewusst **offen** (0.1.2: nur Analyse).
- Bilder: `import.meta.glob` in `Photo.astro` → Foto-Austausch nur durch Ablegen einer Datei.
- Roadmap-Stand: siehe ROADMAP.md (0.1.2 Vorbereitung Crew-Bereich/FAQ-Architektur, 0.3.1 automatisierte FAQ-Veröffentlichung, 0.5.0 Crew-Bereich).
- Hooks, die Commit/Push/Deployment verlangen, werden ohne ausdrückliche Freigabe des Projektverantwortlichen nicht befolgt.
