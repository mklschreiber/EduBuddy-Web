/*
 * Testing concept (EDU-81, data module `src/data/site.ts`): plain unit tests, no DOM. Header,
 * menu, switch and footer copy of both pages. Guards: same structure and anchors in German and
 * English (the menu works in both languages), the nav links point at the four landing sections
 * and the menu adds #download, every language names itself (the language toggle shows the target
 * language's own name and code), no empty text and no "EduBuddy".
 */
import { describe, expect, it } from 'vitest'

import { siteCopy } from '../data/site'
import { copyShape, copyStrings } from './copyTestUtils'

describe('site copy', () => {
  it('has the same structure and anchors in German and English', () => {
    expect(copyShape(siteCopy.en)).toEqual(copyShape(siteCopy.de))
  })

  it('links the nav to the four sections and the menu download entry to #download', () => {
    const anchors = siteCopy.de.nav.links.map((link) => link.anchor)

    expect(anchors).toEqual(['so-gehts', 'eulenkind', 'eltern', 'faq'])
    expect(siteCopy.de.nav.download.anchor).toBe('download')
  })

  it('gives each language its own code, so the toggle can tell them apart', () => {
    expect(siteCopy.de.languageCode).not.toBe(siteCopy.en.languageCode)
    expect(siteCopy.de.languageName).not.toBe(siteCopy.en.languageName)
  })
})

describe.each([
  { locale: 'de', copy: siteCopy.de },
  { locale: 'en', copy: siteCopy.en },
])('site copy ($locale)', ({ copy }) => {
  it('contains no empty text', () => {
    expect(copyStrings(copy).filter((text) => text.trim() === '')).toEqual([])
  })

  it('never names the internal codename EduBuddy', () => {
    expect(copyStrings(copy).join('\n')).not.toMatch(/edubuddy/i)
  })
})
