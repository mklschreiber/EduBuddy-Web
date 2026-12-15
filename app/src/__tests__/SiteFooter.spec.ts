/*
 * Testing concept (EDU-45, EDU-81 concept D11, `SiteFooter.vue`): component tests in jsdom.
 * The footer is shared by both pages. It proves the link order Imprint → Privacy → Contact with
 * the labels of the current language, the targets (imprint and developer site in a new tab
 * without opener; privacy page and mailto in the same tab) and the copyright line with the
 * current year linking the developer site.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import SiteFooter from '../components/SiteFooter.vue'
import { setLocale } from '../composables/useLocale'
import { CONTACT_URL, DEVELOPER_URL, IMPRINT_URL, PRIVACY_URL } from '../data/content'
import { siteCopy } from '../data/site'
import { installMemoryStorage } from './storageTestUtils'

const linkByHref = (href: string) => mount(SiteFooter).get(`a[href="${href}"]`)

beforeEach(() => {
  installMemoryStorage()
  setLocale('en')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('SiteFooter', () => {
  it.each(['de', 'en'] as const)(
    'shows Imprint, Privacy and Contact in this order in %s, labelled',
    (locale) => {
      setLocale(locale)
      const { imprint, privacy, contact, label } = siteCopy[locale].footer

      const nav = mount(SiteFooter).get('nav')

      expect(nav.attributes('aria-label')).toBe(label)
      expect(nav.findAll('a').map((a) => [a.text(), a.attributes('href')])).toEqual([
        [imprint, IMPRINT_URL],
        [privacy, PRIVACY_URL],
        [contact, CONTACT_URL],
      ])
    },
  )

  it('links to the privacy page in the same tab', () => {
    const link = linkByHref(PRIVACY_URL)

    expect(PRIVACY_URL).toBe('/privacy/')
    expect(link.attributes('target')).toBeUndefined()
  })

  it('opens the contact e-mail in the same tab', () => {
    const link = linkByHref(CONTACT_URL)

    expect(CONTACT_URL).toMatch(/^mailto:/)
    expect(link.attributes('target')).toBeUndefined()
  })

  it('opens the imprint in a new tab without opener', () => {
    const link = linkByHref(IMPRINT_URL)

    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })

  it('shows the copyright with the current year, linked to the developer site', () => {
    const link = linkByHref(DEVELOPER_URL)

    expect(link.text()).toBe(`© ${new Date().getFullYear()} michaelschreiber.net`)
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })
})
