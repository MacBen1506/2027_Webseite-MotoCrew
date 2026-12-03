# Automatisierung: Notion → n8n → GitHub Actions → Astro Build → Phasedrei

Status: **Konzept (0.1.2)** – keine Workflows, keine Deployments, keine Zugangsdaten eingerichtet.
Gilt zunächst für die FAQ-Veröffentlichung (0.3.0/0.3.1) und später für weitere redaktionelle Inhalte.
Ziel: projektübergreifend wiederverwendbar (MotoCrew ist Pilotprojekt) – ohne Overengineering.

## 0. Infrastruktur und Zuständigkeiten
- **n8n** läuft auf dem Hetzner-Server „Plattform2026“ (Docker, Traefik). **GitHub Actions** baut, **Phasedrei** hostet die statische Website. Details: `infrastructure-and-release.md`.
- **Volunteer-Kommunikation** (Eingangsbestätigungen, Einsatzzusagen, Absagen, Erinnerungen, Handbuch-Benachrichtigungen) wird **ausschließlich über Notion und n8n** organisiert. Die Website versendet nichts und braucht dafür keine zusätzliche Version.
- Vor dem Go-live greift das **Release-Gate**: Vorschauseiten/Testzustände werden aus dem Produktions-Build entfernt bzw. zuverlässig ausgeschlossen; der Deploy-Workflow prüft das automatisch (siehe `infrastructure-and-release.md`, Abschnitt 3).

## 1. Gesamtablauf

```
Notion (FAQ-Datenbank, Redaktion)
   │  ① n8n fragt regelmäßig (z. B. alle 15–30 min) NUR Metadaten ab
   ▼
n8n  ── erkennt veröffentlichungsrelevante Änderung? ──nein──► Ende (kein Build)
   │ ja
   │  ② repository_dispatch (minimal berechtigtes Token) mit Grund/Hash, ohne Inhalte
   ▼
GitHub Actions  (concurrency-Gruppe, nur ein Build zur Zeit)
   │  ③ Daten aus Notion abrufen (Token nur als GitHub-Secret), validieren
   │  ④ astro build (statisch) in Staging-Ordner
   │  ⑤ Prüfungen (Check, Build, optional Smoke-Test der Ausgabe)
   ▼
Phasedrei (Plesk)  ⑥ verschlüsselte Übertragung (SFTP/SSH) in ein NEUES Release-Verzeichnis,
                      danach atomares Umschalten (Symlink/Verzeichnis-Rename)
```

**Empfehlung zur Rollenverteilung:** n8n entscheidet nur *ob/wann* gebaut wird (Trigger); die Inhalte
holt der Build selbst (eine einzige Datenstrecke, dieselben Validatoren wie lokal). So liegen die
Inhalte nie in Zwischenspeichern, und Lokal-/CI-Build verhalten sich identisch.
Alternative (nicht empfohlen): n8n liefert die Daten als JSON per Dispatch-Payload → zweite
Datenstrecke, Payload-Größenlimits, mehr Angriffsfläche.

## 2. Erkennung veröffentlichungsrelevanter Änderungen
- Relevant sind ausschließlich Einträge mit **Veröffentlichen = ja** UND **Veröffentlichungsstatus = published**.
- n8n bildet pro relevantem Eintrag `id + last_edited_time` und daraus einen **Gesamt-Hash** (sortiert).
  Der zuletzt veröffentlichte Hash liegt in n8n (Static Data) bzw. wird vom Workflow nach erfolgreichem Deploy zurückgemeldet.
- Änderung = Hash weicht ab. Das erfasst: neue/geänderte Einträge, Reihenfolge-/Platzierungsänderungen,
  Kategoriewechsel, sowie **Entfernen/Deaktivieren/Archivieren** (der Eintrag fällt aus der Menge → Hash ändert sich).
- Reine Änderungen an nicht freigegebenen Entwürfen verändern den Hash nicht → **kein Build**.
- „Zuletzt veröffentlicht“ wird erst nach erfolgreichem Deploy zurück nach Notion geschrieben (separater, schreibberechtigter Schritt mit eigenem minimalem Token) – oder bewusst nur in n8n geführt, wenn Notion read-only bleiben soll (Entscheidung offen).

## 3. Ausschließlich freigegebene Inhalte
- Filter bereits in der Notion-Abfrage (Filter auf Veröffentlichen/Status) **und** erneut im Code (`isPublished`, siehe `src/lib/faq.ts`) – doppelt abgesichert.
- Nicht freigegebene Einträge verlassen Notion nie in Richtung Build-Artefakt.

## 4. Datenvalidierung
- Dieselbe Funktion `validateFaqs` (Pflichtfelder, eindeutige IDs, Datumsformate, erlaubte Status, Konsistenz Veröffentlicht/„zuletzt veröffentlicht“) prüft lokale und Notion-Daten.
- Bei Fehlern wirft der Build eine `ContentValidationError` → **Build bricht ab, es wird nichts deployt.**
- Optional: Mindestanzahl-Plausibilitätsprüfung (z. B. „nicht plötzlich 0 FAQs“), um versehentliches Leerräumen der Seite zu verhindern.

## 5. Gelöschte oder deaktivierte FAQs
- Löschen/Archivieren/Entziehen der Freigabe → Eintrag fällt aus der freigegebenen Menge → Hash-Änderung → neuer Build ohne den Eintrag.
- Notion-Papierkorb/Archiv werden wie „nicht vorhanden“ behandelt. IDs sind stabil; ein wiederhergestellter Eintrag erscheint wieder.
- Sicherheitsnetz: Plausibilitätsgrenze (siehe 4) und manuelles Gegenzeichnen bei Änderung > X % der Einträge (optional).

## 6. Fehlerbehandlung und Erhalt der letzten Version
- Build läuft vollständig in einem **Staging-Verzeichnis**; erst nach grünem Ergebnis wird übertragen.
- Übertragung in ein **neues Release-Verzeichnis**, danach **atomares Umschalten** (Symlink/Rename). Schlägt irgendein Schritt fehl, bleibt die produktive Website unverändert.
- Aufbewahrung der letzten N Releases → schneller Rollback per Symlink.
- Fehlerfall: Workflow schlägt fehl → Benachrichtigung (n8n/E-Mail), **kein automatischer Retry-Sturm** (max. 2 Wiederholungen mit Wartezeit), danach Sperre bis zur nächsten echten Änderung/manuellem Start.
- Hinweis: Hängt davon ab, was Plesk bei Phasedrei zulässt (SSH/SFTP, Symlinks). Falls nur FTP/SFTP ohne Symlinks: Upload in Nachbarordner + Rename.

## 7. Schutz von Zugangsdaten
- Notion-Token: nur als **GitHub Actions Secret** (Build) und in der **n8n-Credential-Verwaltung** (Abfrage). Nie im Repo, nie im Frontend, nie in Logs.
- Notion-Integration mit **minimalen Rechten**: nur lesen, nur die FAQ-Datenbank freigeben (keine Workspace-weite Freigabe).
- GitHub-Dispatch-Token: fein granular, nur dieses Repository, nur Berechtigung zum Auslösen des Workflows.
- Deploy-Zugang: dedizierter SFTP/SSH-Nutzer, **nur Schlüssel**, auf das Zielverzeichnis beschränkt (Chroot/Plesk-Unterabonnement), Schlüssel als Secret; Host-Key-Pinning.
- n8n: Speicherung von Ausführungsdaten auf „nur bei Fehler“, damit Inhalte/Tokens nicht dauerhaft in Logs liegen.
- n8n auf Plattform2026: Webhooks nur für benötigte Pfade öffentlich erreichbar, Zugriff auf die n8n-Oberfläche beschränken, Credentials ausschließlich im n8n-Credential-Store, regelmäßige Updates und Backups.
- Branch-Schutz: Deployment-Workflow nur von `main`; keine Secrets für Pull-Requests aus Forks.

## 8. Vermeidung unnötiger Builds
- Hash-Vergleich (Abschnitt 2) – nur bei echter Änderung wird ausgelöst.
- **Entprellen:** Änderung muss z. B. 5–10 min stabil sein, bevor ausgelöst wird (Redakteure bearbeiten oft mehrfach).
- `concurrency` in GitHub Actions: laufender Build wird nie parallel gestartet; höchstens ein wartender.
- Mindestabstand zwischen Deployments (z. B. 10 min), manueller Override möglich.
- Kein Cron-Build „auf Verdacht“; Abfrage ist billig (Metadaten), Build nur bei Änderung.
- Ausdrücklich: **keine regelmäßige KI-/Claude-Code-Ausführung** erforderlich.

## 9. Lokale Abstraktion (bereits in 0.1.2 umgesetzt)
- `src/lib/content-source.ts`: generische Schnittstelle `ContentSource<T>` + `ContentValidationError`.
- `src/lib/faq.ts`: Modell (alle vorgesehenen Eigenschaften), Validator, Freigabe-Filter, Selektoren (`getFaqs`, `getFaqsByCategory`).
- `src/data/faq.local.ts`: aktuelle lokale Quelle. In 0.3.0 kommt ein `notionFaqSource`, der dieselbe Schnittstelle erfüllt; Komponenten bleiben unverändert.
- Für weitere Projekte kopierbar: `content-source.ts` + Muster `lib/<typ>.ts` + `data/<typ>.local.ts`.

## 10. Offene Entscheidungen (gemeinsam abzustimmen)
1. ~~Wo läuft n8n?~~ → Hetzner-Server „Plattform2026“ (Docker, Traefik, bestehende n8n-Installation). Offen: Backup, Erreichbarkeit der Webhooks (nur nötige Pfade öffentlich), Trennung von Secrets/Workflows je Projekt.
2. Wird „Zuletzt veröffentlicht“ nach Notion zurückgeschrieben oder nur in n8n geführt?
3. Deploy-Weg bei Phasedrei: SSH/SFTP/FTPS verfügbar? Symlinks erlaubt? Git/Node auf dem Server nicht nötig (Build in GitHub Actions).
4. Abfrageintervall und Entprellzeit.
5. Benachrichtigungskanal bei Fehlern.
6. Repository-Sichtbarkeit (privat/öffentlich) – relevant für Actions-Logs und Secrets.
