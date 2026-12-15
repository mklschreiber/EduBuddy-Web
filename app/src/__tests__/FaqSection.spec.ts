/*
 * Testing concept (EDU-81, `FaqSection.vue`, concept D8): component test in jsdom. The FAQ uses
 * native <details>/<summary> so it works without script and with the keyboard; the first item is
 * open, the others closed, and every item of the copy is rendered (in both languages).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import FaqSection from '../components/FaqSection.vue'
import { setLocale } from '../composables/useLocale'
import { landingCopy } from '../data/landing'
import { installMemoryStorage } from './storageTestUtils'

beforeEach(() => {
  installMemoryStorage()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('FaqSection', () => {
  it.each(['de', 'en'] as const)(
    'renders every %s question as details, only the first open',
    (locale) => {
      setLocale(locale)

      const items = mount(FaqSection).findAll('details')

      expect(items.map((d) => d.get('summary').text())).toEqual(
        landingCopy[locale].faq.items.map((item) => item.question),
      )
      expect(items.map((d) => d.attributes('open') !== undefined)).toEqual(
        landingCopy[locale].faq.items.map((_, index) => index === 0),
      )
    },
  )
})
