/*
 * Testing concept (EDU-81, data module `src/data/landing.ts`): plain unit tests, no DOM.
 * The wording is approved in the architecture concept, so the texts are not compared 1:1
 * (no mirror tests). The tests guard the rules a later edit could silently break:
 * - German and English have the same structure (keys, list lengths, ids in the same order), so
 *   no section is missing in one language and the components' id-based icons work in both;
 * - no empty text, no internal codename "EduBuddy";
 * - no out-of-scope feature (quick question, fact card), no false "no personal data" claim, no Mac
 *   (user decision O2) — per language;
 * - the statements the user decided on are present where they belong: age focus 6 to 10 and the
 *   settable age 4 to 18 (O5), "Eulino itself is free" (O4), App Store and Android "coming soon"
 *   (O3), iPhone and iPad (O2);
 * - German addresses the parent with "du", never with the formal "Sie".
 */
import { describe, expect, it } from 'vitest'

import { landingCopy } from '../data/landing'
import type { LandingCopy } from '../types/landing'
import { copyShape, copyStrings } from './copyTestUtils'

const faqAnswer = (copy: LandingCopy, id: string): string =>
  copy.faq.items.find((item) => item.id === id)!.answer

const cardText = (copy: LandingCopy, id: string): string =>
  copy.parents.cards.find((card) => card.id === id)!.text

const allText = (copy: LandingCopy): string => copyStrings(copy).join('\n')

const locales = [
  {
    locale: 'de',
    copy: landingCopy.de,
    forbidden: ['Schnelle Frage', 'Faktenkarte', 'personenbezogen', 'EduBuddy'],
    ageFocus: '6 bis 10',
    ageRange: '4 bis 18',
    free: 'Eulino selbst ist kostenlos.',
    appStore: 'App Store',
    androidSoon: 'Android-Version folgt in Kürze',
    devices: 'iPhone und iPad',
  },
  {
    locale: 'en',
    copy: landingCopy.en,
    forbidden: ['quick question', 'fact card', 'personal data', 'EduBuddy'],
    ageFocus: '6 to 10',
    ageRange: '4 to 18',
    free: 'Eulino itself is free.',
    appStore: 'App Store',
    androidSoon: 'Android version follows soon',
    devices: 'iPhone and iPad',
  },
] as const

describe('landing copy', () => {
  it('has the same structure and ids in German and English', () => {
    expect(copyShape(landingCopy.en)).toEqual(copyShape(landingCopy.de))
  })
})

describe.each(locales)('landing copy ($locale)', (row) => {
  const { copy } = row

  it('contains no empty text', () => {
    expect(copyStrings(copy).filter((text) => text.trim() === '')).toEqual([])
  })

  it.each(row.forbidden)('never says "%s"', (phrase) => {
    expect(allText(copy).toLowerCase()).not.toContain(phrase.toLowerCase())
  })

  it('never names the Mac (no Mac version in the App Store)', () => {
    expect(allText(copy)).not.toMatch(/\bMac\b/)
  })

  it('names the age focus and the settable age range on the age card and in the FAQ', () => {
    expect(cardText(copy, 'age')).toContain(row.ageFocus)
    expect(cardText(copy, 'age')).toContain(row.ageRange)
    expect(faqAnswer(copy, 'age')).toContain(row.ageFocus)
    expect(faqAnswer(copy, 'age')).toContain(row.ageRange)
  })

  it('starts the cost answer with "Eulino itself is free"', () => {
    expect(faqAnswer(copy, 'cost').startsWith(row.free)).toBe(true)
  })

  it('names the App Store and Android "coming soon" in the download section', () => {
    expect(copy.download.text).toContain(row.appStore)
    expect(copy.download.text).toContain(row.androidSoon)
  })

  it('names iPhone and iPad and Android "coming soon" in the devices answer', () => {
    expect(faqAnswer(copy, 'devices')).toContain(row.devices)
    expect(faqAnswer(copy, 'devices')).toContain(row.androidSoon)
  })
})

describe('landing copy (de)', () => {
  it('addresses the parent with "du", not with the formal "Sie"', () => {
    const text = allText(landingCopy.de)

    expect(text).toMatch(/\b(du|dein|deine|deines|deinem|deinen)\b/)
    // A capitalised Sie/Ihr/Ihnen that does not start a sentence is the formal address.
    expect(text).not.toMatch(/[^.!?\n]\s+(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/)
  })
})
