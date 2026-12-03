import type { Handbook } from '../../lib/handbook';

/**
 * AUSSCHLIESSLICH BEISPIELDATEN zur Darstellung. Keine echten oder vertraulichen Informationen,
 * keine realen Personen, Orte, Zeiten oder Telefonnummern. Echte Handbuchinhalte gehören nie in dieses Repository.
 */
export const sampleHandbook: Handbook = {
  title: 'Beispiel-Handbuch',
  eventName: 'Beispiel-Veranstaltung',
  lastUpdated: '2000-01-01',
  sample: true,
  blocks: [
    { type: 'callout', variant: 'info', title: 'Beispieldaten', text: 'Dieser Text ist ein Platzhalter. Er zeigt, wie ein Hinweiskasten im Handbuch aussehen wird.' },
    { type: 'heading', level: 2, text: 'Überblick' },
    { type: 'paragraph', text: 'Beispieltext: Hier steht später eine kurze Beschreibung des Einsatzes. Dieser Absatz enthält keine echten Informationen.' },
    { type: 'list', items: ['Beispiel-Punkt eins', 'Beispiel-Punkt zwei', 'Beispiel-Punkt drei'] },
    { type: 'heading', level: 2, text: 'Einsatzzeiten' },
    { type: 'times', items: [{ label: 'Beispiel: Briefing', time: '00:00 Uhr' }, { label: 'Beispiel: Einsatzbeginn', time: '00:00 Uhr' }, { label: 'Beispiel: Einsatzende', time: '00:00 Uhr' }] },
    { type: 'heading', level: 2, text: 'Treffpunkt' },
    { type: 'meetingpoint', name: 'Beispiel-Treffpunkt', address: 'Beispielstraße 0, 00000 Beispielstadt', notes: 'Beispielhinweis zur Anfahrt und Parkmöglichkeit.' },
    { type: 'image', src: null, alt: 'Beispielbild: Lageplan', caption: 'Beispiel: Lageplan (Platzhalter)' },
    { type: 'heading', level: 2, text: 'Vorbereitung' },
    { type: 'checklist', title: 'Beispiel-Checkliste', items: [{ text: 'Beispiel-Aufgabe eins', done: true }, { text: 'Beispiel-Aufgabe zwei' }, { text: 'Beispiel-Aufgabe drei' }] },
    { type: 'heading', level: 2, text: 'Organisatorisches' },
    { type: 'facts', items: [{ label: 'Beispiel-Feld', value: 'Beispiel-Wert' }, { label: 'Weiteres Feld', value: 'Weiterer Wert' }] },
    { type: 'table', caption: 'Beispiel-Tabelle', head: ['Beispiel-Spalte A', 'Beispiel-Spalte B', 'Beispiel-Spalte C'], rows: [['Beispiel 1', 'Beispiel 2', 'Beispiel 3'], ['Beispiel 4', 'Beispiel 5', 'Beispiel 6']] },
    { type: 'heading', level: 2, text: 'Sicherheit' },
    { type: 'callout', variant: 'safety', title: 'Beispiel: Sicherheitshinweis', text: 'Platzhaltertext. Hier stehen später die verbindlichen Sicherheitsinformationen zum Einsatz.' },
    { type: 'callout', variant: 'warning', title: 'Beispiel: Wichtiger Hinweis', text: 'Platzhaltertext für eine hervorgehobene Warnung.' },
    { type: 'heading', level: 2, text: 'Ansprechpartner' },
    { type: 'contacts', items: [{ name: 'Beispiel Ansprechpartner/in', role: 'Beispiel-Rolle', phone: '000 0000000', email: 'beispiel@example.invalid' }] },
    { type: 'heading', level: 2, text: 'Dokumente' },
    { type: 'downloads', items: [{ label: 'Beispiel-Dokument.pdf', href: null, meta: 'Beispiel · PDF · nicht verfügbar' }] },
  ],
};
