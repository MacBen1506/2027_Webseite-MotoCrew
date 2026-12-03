/**
 * Generische Abstraktion für redaktionelle Datenquellen (projektübergreifend wiederverwendbar).
 * Heute: lokale TS-Daten. Später: Notion-Adapter, der dieselbe Schnittstelle erfüllt und
 * seine Daten VOR dem Build abruft und mit denselben Validatoren prüft.
 */
export interface ContentSource<T> {
  /** Technischer Name der Quelle, z. B. "local" oder "notion" (für Logs/Fehlermeldungen) */
  readonly name: string;
  load(): Promise<T[]>;
}

/** Wird bei ungültigen Daten geworfen → der Build bricht ab, die zuletzt veröffentlichte Website bleibt unberührt. */
export class ContentValidationError extends Error {
  constructor(source: string, public readonly problems: string[]) {
    super(`[${source}] Ungültige Inhalte:\n - ${problems.join('\n - ')}`);
    this.name = 'ContentValidationError';
  }
}

export const isIsoDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}(T[\d:.]+Z?)?$/.test(v) && !Number.isNaN(Date.parse(v));
