import { ContentValidationError, isIsoDate, type ContentSource } from './content-source';
import { localFaqs } from '../data/faq.local';

/**
 * FAQ-Modell – entspricht 1:1 den vorgesehenen Notion-Eigenschaften:
 * Frage, Antwort, Kategorie, Reihenfolge, Veröffentlichen, Startseite anzeigen,
 * Mitmachen anzeigen, Zuletzt bearbeitet, Zuletzt veröffentlicht, Veröffentlichungsstatus.
 */
export type FaqStatus = 'draft' | 'in-review' | 'published' | 'archived';

export interface FaqItem {
  id: string;                  // stabile, eindeutige ID (Notion-Seiten-ID oder Slug)
  question: string;            // Frage
  answer: string;              // Antwort (Klartext; Markdown wäre eine spätere Erweiterung)
  category: string;            // Kategorie
  order: number;               // Reihenfolge (aufsteigend)
  publish: boolean;            // Veröffentlichen (redaktioneller Schalter)
  showOnHome: boolean;         // Startseite anzeigen
  showOnJoin: boolean;         // Mitmachen anzeigen
  lastEdited: string;          // Zuletzt bearbeitet (ISO)
  lastPublished: string | null;// Zuletzt veröffentlicht (ISO)
  status: FaqStatus;           // Veröffentlichungsstatus
}

export type FaqPlacement = 'home' | 'join' | 'faq';

const STATUSES: FaqStatus[] = ['draft', 'in-review', 'published', 'archived'];

/** Datenvalidierung: dieselbe Funktion prüft später auch Notion-Daten. */
export function validateFaqs(items: FaqItem[], source = 'faq'): FaqItem[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  items.forEach((f, i) => {
    const at = `#${i} (${f.id ?? '?'})`;
    if (!f.id || !/^[a-z0-9-]+$/.test(f.id)) problems.push(`${at}: ID fehlt oder ungültig (a-z, 0-9, -)`);
    else if (ids.has(f.id)) problems.push(`${at}: ID doppelt vergeben`);
    ids.add(f.id);
    if (!f.question?.trim()) problems.push(`${at}: Frage fehlt`);
    if (!f.answer?.trim()) problems.push(`${at}: Antwort fehlt`);
    if (!f.category?.trim()) problems.push(`${at}: Kategorie fehlt`);
    if (!Number.isFinite(f.order)) problems.push(`${at}: Reihenfolge ungültig`);
    if (!STATUSES.includes(f.status)) problems.push(`${at}: Status ungültig (${f.status})`);
    if (!isIsoDate(f.lastEdited)) problems.push(`${at}: "Zuletzt bearbeitet" ungültig`);
    if (f.lastPublished !== null && !isIsoDate(f.lastPublished)) problems.push(`${at}: "Zuletzt veröffentlicht" ungültig`);
    if (f.status === 'published' && f.publish && !f.lastPublished) problems.push(`${at}: veröffentlicht, aber "Zuletzt veröffentlicht" fehlt`);
  });
  if (problems.length) throw new ContentValidationError(source, problems);
  return items;
}

/** Nur freigegebene Einträge: Schalter „Veröffentlichen“ UND Status „published“. */
export const isPublished = (f: FaqItem) => f.publish && f.status === 'published';

/** Lokale Datenquelle (Version 0.1.2). Später ersetzbar durch einen Notion-Adapter. */
export const localFaqSource: ContentSource<FaqItem> = { name: 'local', load: async () => localFaqs };

/** Zentrale Stelle, an der die aktive Quelle gewählt wird. */
function activeSource(): ContentSource<FaqItem> {
  // 0.3.0: hier `notionFaqSource` einsetzen (Abruf zur Build-Zeit, Token nur als Secret).
  return localFaqSource;
}

let cache: Promise<FaqItem[]> | undefined;
async function loadAll(): Promise<FaqItem[]> {
  cache ??= (async () => {
    const src = activeSource();
    return validateFaqs(await src.load(), src.name);
  })();
  return cache;
}

export interface FaqQuery { placement?: FaqPlacement; category?: string; limit?: number }

/** Liefert ausschließlich veröffentlichte, sortierte und (optional) gefilterte FAQs. */
export async function getFaqs({ placement = 'faq', category, limit }: FaqQuery = {}): Promise<FaqItem[]> {
  let list = (await loadAll()).filter(isPublished);
  if (placement === 'home') list = list.filter((f) => f.showOnHome);
  if (placement === 'join') list = list.filter((f) => f.showOnJoin);
  if (category) list = list.filter((f) => f.category === category);
  list.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  return limit ? list.slice(0, limit) : list;
}

/** Gruppiert nach Kategorie; Kategorienreihenfolge = niedrigste Reihenfolge einer FAQ der Kategorie. */
export async function getFaqsByCategory(): Promise<{ category: string; items: FaqItem[] }[]> {
  const groups = new Map<string, FaqItem[]>();
  for (const f of await getFaqs({ placement: 'faq' })) groups.set(f.category, [...(groups.get(f.category) ?? []), f]);
  return [...groups].map(([category, items]) => ({ category, items }));
}
