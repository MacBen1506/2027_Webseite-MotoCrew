import type { FaqItem } from '../lib/faq';

/**
 * Lokale FAQ-Datenquelle (Version 0.1.2) – Übergang bis zur Notion-Anbindung (0.3.0/0.3.1).
 * Die Struktur entspricht den vorgesehenen Notion-Eigenschaften. Nur allgemeine Aussagen
 * aus dem Projektauftrag; nichts erfunden. Die beiden letzten Einträge sind reine
 * Testdaten für die Freigabe-Filterung und erscheinen NIE auf der Website.
 */
const D = '2026-12-03';
const base = { publish: true, status: 'published', lastEdited: D, lastPublished: D } as const;

export const localFaqs: FaqItem[] = [
  { ...base, id: 'wer-ist-die-motocrew', order: 10, category: 'Die MotoCrew', showOnHome: true, showOnJoin: true,
    question: 'Wer ist die MotoCrew?',
    answer: 'Eine Gemeinschaft freiwillig engagierter Motorradfahrer. Als Volunteers unterstützen wir unterschiedliche Veranstaltungen in ganz Deutschland.' },
  { ...base, id: 'verguetung', order: 20, category: 'Mitmachen', showOnHome: true, showOnJoin: true,
    question: 'Bekomme ich für meinen Einsatz Geld?',
    answer: 'Nein. Alle Volunteers engagieren sich freiwillig und unentgeltlich. Es gibt weder Geld noch vergleichbare Gegenleistungen.' },
  { ...base, id: 'vormerkung-verbindlich', order: 30, category: 'Vormerkung', showOnHome: true, showOnJoin: true,
    question: 'Ist die Vormerkung verbindlich?',
    answer: 'Nein. Die Vormerkung ist ausdrücklich unverbindlich. Sie verpflichtet weder dich noch uns und hilft uns bei der Planung.' },
  { ...base, id: 'einsatzzusage', order: 40, category: 'Vormerkung', showOnHome: true, showOnJoin: true,
    question: 'Wann bekomme ich eine Einsatzzusage?',
    answer: 'Eine verbindliche Einsatzzusage erfolgt separat und manuell durch die Organisation, sobald die Einsatzplanung abgeschlossen ist. Die automatische Eingangsbestätigung ist keine Einsatzzusage.' },
  { ...base, id: 'mehrere-veranstaltungen', order: 50, category: 'Vormerkung', showOnHome: true, showOnJoin: false,
    question: 'Kann ich mich für mehrere Veranstaltungen vormerken lassen?',
    answer: 'Ja. Du kannst eine, mehrere oder alle verfügbaren Veranstaltungen auswählen.' },
  { ...base, id: 'region-und-formate', order: 60, category: 'Die MotoCrew', showOnHome: false, showOnJoin: false,
    question: 'Gibt es Veranstaltungen nur in einer Region oder nur im Sport?',
    answer: 'Nein. Wir sind in ganz Deutschland im Einsatz – bei Sportveranstaltungen ebenso wie bei anderen Veranstaltungsformaten.' },
  { ...base, id: 'daten', order: 70, category: 'Datenschutz', showOnHome: false, showOnJoin: false,
    question: 'Was passiert mit meinen Daten?',
    answer: 'Wir gehen sorgsam mit deinen Daten um. Details stehen in der Datenschutzerklärung.' },

  // ── Testdaten für die Freigabe-Filterung (dürfen nie ausgeliefert werden) ──
  { id: 'test-entwurf', order: 80, category: 'Test', showOnHome: true, showOnJoin: true, publish: false, status: 'draft', lastEdited: D, lastPublished: null,
    question: 'TESTDATEN-ENTWURF – darf nie erscheinen', answer: 'Unveröffentlichter Entwurf (publish=false, status=draft).' },
  { id: 'test-archiviert', order: 90, category: 'Test', showOnHome: true, showOnJoin: true, publish: true, status: 'archived', lastEdited: D, lastPublished: D,
    question: 'TESTDATEN-ARCHIVIERT – darf nie erscheinen', answer: 'Deaktivierter Eintrag (status=archived).' },
];
