# Bildstruktur – echte Fotos austauschen

Lege Fotos einfach unter dem **exakten Dateinamen** ab (Endung `.jpg`, `.jpeg`, `.png`, `.webp` oder `.avif`).
Sobald eine Datei existiert, ersetzt sie automatisch den Platzhalter – kein Codeumbau nötig.
Astro erzeugt daraus responsive, optimierte WebP-Varianten.

| Datei | Verwendung | Format / Mindestgröße |
|---|---|---|
| `hero/hero.jpg` | Startseite, Hero-Hintergrund (Motiv mit ruhiger linker Hälfte für Text) | 16:9, ≥ 2400 × 1350 px |
| `about/intro.jpg` | Startseite „Die MotoCrew“ und Über uns | 4:5 hochkant, ≥ 1200 × 1500 px |
| `einsatz/einsatz-1.jpg` … `einsatz-4.jpg` | Einblicke in unsere Einsätze (Startseite, Über uns) | 4:3, ≥ 1600 × 1200 px |
| `team/team-1.jpg` … `team-3.jpg` | Teamfotos (Über uns) | 4:3, ≥ 1600 × 1200 px |
| `events/<slug>.jpg` | Veranstaltungskarte und Detailseite, z. B. `events/eschborn-frankfurt-2027.jpg` | 16:10, ≥ 1600 × 1000 px |

Hinweise
- Nur authentische MotoCrew-Fotos verwenden; keine KI-generierten Bilder als echte Einsätze ausgeben.
- Dateigröße vor dem Ablegen auf < 2 MB reduzieren (Qualität ~80 %).
- Personen auf Fotos: Einwilligung vorab klären (DSGVO / Recht am eigenen Bild).
- Der Slug entspricht dem `slug` in `src/data/events.ts`.
