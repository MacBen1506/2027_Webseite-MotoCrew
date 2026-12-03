export const site = {
  name: 'MotoCrew',
  url: 'https://crew.wadewitz.eu',
  description:
    'Die MotoCrew ist eine Gemeinschaft freiwilliger Motorradfahrer. Als Volunteers unterstützen wir Veranstaltungen in ganz Deutschland – freiwillig, unentgeltlich und mit Leidenschaft.',
  footerText: 'Motorradfahren verbindet. Gemeinsam engagieren wir uns als Volunteers bei Veranstaltungen in ganz Deutschland.',
  // Noch nicht bestätigt – werden bewusst nicht erfunden.
  contact: { email: null as string | null },
  /** Social-Media-Profile: erst anzeigen, wenn bestätigt. Beispiel: { label: 'Instagram', href: '…' } */
  social: [] as { label: string; href: string }[],
  /** Teilnahmevoraussetzungen: leer lassen, bis abgestimmt. Bereich blendet sich dann aus. */
  requirements: [] as string[],
} as const;

export interface NavItem { label: string; href: string; icon?: string }

export const nav: NavItem[] = [
  { label: 'Über uns', href: '/ueber-uns/' },
  { label: 'Veranstaltungen', href: '/veranstaltungen/' },
  { label: 'Mitmachen', href: '/mitmachen/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Kontakt', href: '/kontakt/' },
  { label: 'Crew-Bereich', href: '/crew/', icon: 'lock' },
];

export const footerLegal = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
] as const;

export const steps = [
  { icon: 'search', title: 'Veranstaltungen entdecken', text: 'Du entscheidest, bei welchen Veranstaltungen du gerne dabei sein möchtest.' },
  { icon: 'edit', title: 'Unverbindlich vormerken', text: 'Du wählst eine, mehrere oder alle verfügbaren Veranstaltungen aus und übermittelst deine Vormerkung.' },
  { icon: 'mail', title: 'Eingangsbestätigung erhalten', text: 'Du erhältst eine Bestätigung, dass deine Vormerkung eingegangen ist. Diese stellt noch keine Einsatzzusage dar.' },
  { icon: 'badge', title: 'Persönliche Einsatzzusage erhalten', text: 'Sobald die Einsatzplanung abgeschlossen ist und du für eine Veranstaltung eingeplant wirst, erhältst du eine separate Zusage.' },
] as const;
