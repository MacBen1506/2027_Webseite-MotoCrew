/**
 * TESTDATEN (Version 0.1.1)
 * Nur Angaben aus dem Projektauftrag. Unbestätigtes bleibt leer/`null` –
 * Termine, Orte, Zeiten, Treffpunkte etc. werden nicht erfunden.
 * Ab 0.3.0 wird diese Quelle durch Notion (Datenbank "Veranstaltungen") ersetzt.
 * Das Schema trägt beliebig viele Veranstaltungen, Jahre, Formate und Regionen.
 */
export type EventCategory = 'Radrennen' | 'Triathlon' | 'Sonstiges' | (string & {});

/** Vormerkungsstatus – wird nur angezeigt, wenn bestätigte Daten vorliegen (`null` = nichts anzeigen). */
export type PreloadStatus = 'open' | 'soon' | 'closed';

export const preloadStatusLabel: Record<PreloadStatus, string> = {
  open: 'Vormerkung geöffnet',
  soon: 'Vormerkung demnächst möglich',
  closed: 'Vormerkung geschlossen',
};

/** Optionale Detailbereiche. Leere/fehlende Bereiche werden auf der Detailseite automatisch ausgeblendet. */
export interface EventInfo {
  description?: string[];
  engagement?: string[];
  times?: string[];
  meetingPoint?: string;
  requirements?: string[];
  notes?: string[];
}

/**
 * Handbuch-Status je Veranstaltung. Öffentlich ist ausschließlich dieser Status –
 * Handbuch-Inhalte (Notion) sind nie Teil des statischen Builds (siehe docs/architecture).
 */
export type HandbookStatus = 'planned' | 'in-preparation' | 'available';
export const handbookStatusLabel: Record<HandbookStatus, string> = {
  planned: 'Handbuch folgt',
  'in-preparation': 'Handbuch in Vorbereitung',
  available: 'Handbuch verfügbar',
};

export interface MotoEvent {
  slug: string;
  title: string;
  year: number;
  category: EventCategory;
  /** ISO-Datum (YYYY-MM-DD) oder null, solange nicht bestätigt */
  date: string | null;
  location: string | null;
  region: string | null;
  summary: string;
  info: EventInfo;
  /** Bestätigter Vormerkungsstatus; null = (noch) nicht anzeigen */
  preloadStatus: PreloadStatus | null;
  /** Im Vormerkungsformular wählbar? */
  selectable: boolean;
  /** Status des digitalen Handbuchs (Crew-Bereich) */
  handbookStatus: HandbookStatus;
}

export const events: MotoEvent[] = [
  {
    slug: 'eschborn-frankfurt-2027',
    title: 'Eschborn–Frankfurt Radrennen',
    year: 2027,
    category: 'Radrennen',
    date: '2027-05-01',
    location: 'Eschborn – Frankfurt',
    region: null,
    summary: 'Radsport-Klassiker am 1. Mai 2027. Die Details zum Einsatz der MotoCrew folgen.',
    info: {},
    preloadStatus: null,
    selectable: true,
    handbookStatus: 'planned',
  },
  {
    slug: 'ironman-frankfurt-2027',
    title: 'IRONMAN Frankfurt',
    year: 2027,
    category: 'Triathlon',
    date: null,
    location: 'Frankfurt',
    region: null,
    summary: 'Langdistanz-Triathlon 2027. Termin und Einsatzdetails sind noch nicht bestätigt.',
    info: {},
    preloadStatus: null,
    selectable: true,
    handbookStatus: 'planned',
  },
  {
    slug: 'frankfurt-city-triathlon-2027',
    title: 'Frankfurt City Triathlon',
    year: 2027,
    category: 'Triathlon',
    date: null,
    location: 'Frankfurt',
    region: null,
    summary: 'Triathlon in der Stadt 2027. Termin und Einsatzdetails sind noch nicht bestätigt.',
    info: {},
    preloadStatus: null,
    selectable: true,
    handbookStatus: 'planned',
  },
];

const fmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function formatDate(e: MotoEvent): string {
  return e.date ? fmt.format(new Date(e.date + 'T00:00:00Z')) : 'Termin folgt';
}

/** Bestätigte Termine zuerst (aufsteigend), danach unbestätigte. */
export function sortedEvents(list: MotoEvent[] = events): MotoEvent[] {
  return [...list].sort((a, b) => {
    if (a.date && b.date) return a.date.localeCompare(b.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a.title.localeCompare(b.title, 'de');
  });
}

/** Hat die Veranstaltung irgendwelche befüllten Detailbereiche? */
export function hasInfo(i: EventInfo): boolean {
  return Object.values(i).some((v) => (Array.isArray(v) ? v.length > 0 : !!v));
}
