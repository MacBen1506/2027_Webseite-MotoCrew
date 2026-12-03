/**
 * Typisiertes Modell für digitale Handbücher (Crew-Bereich).
 * In 0.1.2 nur für die Darstellung mit eindeutig gekennzeichneten Beispieldaten.
 * Später liefert ein serverseitiger Dienst (nach Passwortprüfung) Daten in genau dieser Form
 * aus Notion – sie sind NIE Teil des öffentlichen statischen Builds.
 */
export type HandbookBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'checklist'; title?: string; items: { text: string; done?: boolean }[] }
  | { type: 'callout'; variant: 'info' | 'warning' | 'safety'; title?: string; text: string }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'image'; src: string | null; alt: string; caption?: string }
  | { type: 'downloads'; title?: string; items: { label: string; href: string | null; meta?: string }[] }
  | { type: 'contacts'; title?: string; items: { name: string; role: string; phone?: string; email?: string }[] }
  | { type: 'times'; title?: string; items: { label: string; time: string }[] }
  | { type: 'meetingpoint'; name: string; address?: string; notes?: string }
  | { type: 'facts'; title?: string; items: { label: string; value: string }[] };

export interface Handbook {
  title: string;
  eventName: string;
  /** ISO-Datum der letzten Aktualisierung */
  lastUpdated: string;
  /** true = Beispieldaten ohne echten Inhalt */
  sample: boolean;
  blocks: HandbookBlock[];
}

export const slugify = (t: string) =>
  t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
