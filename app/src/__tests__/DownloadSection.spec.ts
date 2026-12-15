/*
 * Testing concept (EDU-81, `DownloadSection.vue`, concept D7, AC 4): component tests in jsdom.
 * The official badge must match the page language (Apple's rule), carry the badge text as alt,
 * keep its size and link only to Eulino's product page in a new tab without opener. The section
 * is the #download anchor target of the hero button and the menu.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import DownloadSection from '../components/DownloadSection.vue'
import { setLocale } from '../composables/useLocale'
import { APP_STORE_URL, appStoreBadgeUrl } from '../data/content'
import { landingCopy } from '../data/landing'
import { installMemoryStorage } from './storageTestUtils'

beforeEach(() => {
  installMemoryStorage()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('DownloadSection', () => {
  it('is the #download anchor target', () => {
    expect(mount(DownloadSection).get('section').attributes('id')).toBe('download')
  })

  it.each(['de', 'en'] as const)('shows the %s App Store badge with its text as alt', (locale) => {
    setLocale(locale)

    const img = mount(DownloadSection).get('a.badge img')

    expect(img.attributes('src')).toBe(appStoreBadgeUrl(locale))
    expect(img.attributes('alt')).toBe(landingCopy[locale].download.badgeAlt)
    expect(img.attributes('height')).toBe('48')
  })

  it('links the badge to the App Store page in a new tab without opener', () => {
    const link = mount(DownloadSection).get('a.badge')

    expect(link.attributes('href')).toBe(APP_STORE_URL)
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })

  it('swaps the badge when the language changes', async () => {
    setLocale('de')
    const wrapper = mount(DownloadSection)

    setLocale('en')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('a.badge img').attributes('src')).toBe(appStoreBadgeUrl('en'))
  })
})
