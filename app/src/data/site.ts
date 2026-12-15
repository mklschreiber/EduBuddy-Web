import type { Locale } from '@/types/i18n'
import type { SiteCopy } from '@/types/landing'

const de: SiteCopy = {
  languageName: 'Deutsch',
  languageCode: 'DE',
  nav: {
    label: 'Hauptnavigation',
    links: [
      { anchor: 'so-gehts', label: "So funktioniert's" },
      { anchor: 'eulenkind', label: 'Eulenkind' },
      { anchor: 'eltern', label: 'Für Eltern' },
      { anchor: 'faq', label: 'Fragen' },
    ],
    download: { anchor: 'download', label: 'App laden' },
    brandTop: 'Eulino, zum Seitenanfang',
    brandHome: 'Eulino, zur Startseite',
    menu: 'Menü',
  },
  theme: { label: 'Dunkelmodus', title: 'Hell / Dunkel' },
  footer: {
    tagline: 'Lernen mit Elly, der klugen Eule.',
    label: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    contact: 'Kontakt',
  },
}

const en: SiteCopy = {
  languageName: 'English',
  languageCode: 'EN',
  nav: {
    label: 'Main navigation',
    links: [
      { anchor: 'so-gehts', label: 'How it works' },
      { anchor: 'eulenkind', label: 'Owl kid' },
      { anchor: 'eltern', label: 'For parents' },
      { anchor: 'faq', label: 'FAQ' },
    ],
    download: { anchor: 'download', label: 'Get the app' },
    brandTop: 'Eulino, back to top',
    brandHome: 'Eulino, home page',
    menu: 'Menu',
  },
  theme: { label: 'Dark mode', title: 'Light / Dark' },
  footer: {
    tagline: 'Learning with Elly, the clever owl.',
    label: 'Legal',
    imprint: 'Imprint',
    privacy: 'Privacy',
    contact: 'Contact',
  },
}

export const siteCopy: Record<Locale, SiteCopy> = { de, en }
