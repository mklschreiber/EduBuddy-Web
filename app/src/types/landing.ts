import type { Locale } from './i18n'

export type ScreenId = 'start' | 'lesson' | 'lesson-picture'
export type SectionAnchor = 'so-gehts' | 'eulenkind' | 'eltern' | 'faq' | 'download'

export interface NavLink {
  anchor: SectionAnchor
  label: string
}

export interface SiteCopy {
  /** The language's own name, e.g. "Deutsch" — used as label of the toggle that switches TO it. */
  languageName: string
  /** Two-letter code shown on the toggle that switches TO it, e.g. "DE". */
  languageCode: string
  nav: {
    /** aria-label of the nav links */
    label: string
    /** so-gehts, eulenkind, eltern, faq */
    links: readonly NavLink[]
    /** menu only: download */
    download: NavLink
    /** aria-label of the brand on the landing page */
    brandTop: string
    /** aria-label of the brand on other pages */
    brandHome: string
    /** menu button and panel label */
    menu: string
  }
  theme: { label: string; title: string }
  footer: { tagline: string; label: string; imprint: string; privacy: string; contact: string }
}

export interface LandingCopy {
  meta: { title: string; description: string }
  hero: {
    title: string
    lead: string
    /** → #download */
    primaryCta: string
    /** → #so-gehts */
    secondaryCta: string
    tagsLabel: string
    tags: readonly { id: 'voice' | 'pictures' | 'owl-kid'; label: string }[]
    previewLabel: string
  }
  /** alt texts */
  screens: Record<ScreenId, string>
  steps: {
    eyebrow: string
    title: string
    lead: string
    items: readonly { id: 'sign' | 'talk' | 'grow'; title: string; text: string }[]
  }
  lesson: {
    eyebrow: string
    title: string
    text: string
    checks: readonly string[]
    previewLabel: string
  }
  owlKid: {
    eyebrow: string
    title: string
    text: string
    eggLabel: string
    namesLabel: string
    characters: readonly {
      key: 'lotta' | 'ronja' | 'fini' | 'mina'
      name: string
      text: string
    }[]
  }
  parents: {
    eyebrow: string
    title: string
    lead: string
    cards: readonly { id: 'age' | 'key' | 'privacy'; title: string; text: string }[]
    privacyLink: string
  }
  faq: {
    eyebrow: string
    title: string
    items: readonly { id: string; question: string; answer: string }[]
  }
  download: { title: string; text: string; badgeAlt: string }
}

export type LandingCopyByLocale = Record<Locale, LandingCopy>
