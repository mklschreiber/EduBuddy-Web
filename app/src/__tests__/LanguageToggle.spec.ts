/*
 * Testing concept (EDU-81, `LanguageToggle.vue`, concept D4): component tests in jsdom. The
 * toggle shows the code of the other language and announces that language in its own name
 * (aria-label, title and lang of the target), so a screen reader reads "English" in English. A
 * click switches the locale (the toggle's own copy updates, <html lang> changes) and stores the
 * choice. Locale is set through the real composable; localStorage is an in-memory stub.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import LanguageToggle from '../components/LanguageToggle.vue'
import { setLocale } from '../composables/useLocale'
import { installMemoryStorage, type MemoryStorage } from './storageTestUtils'

let storage: MemoryStorage

beforeEach(() => {
  storage = installMemoryStorage()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('LanguageToggle', () => {
  it.each([
    { current: 'de', code: 'EN', name: 'English', target: 'en' },
    { current: 'en', code: 'DE', name: 'Deutsch', target: 'de' },
  ] as const)('offers $name while $current is shown', ({ current, code, name, target }) => {
    setLocale(current)

    const button = mount(LanguageToggle).get('button')

    expect(button.text()).toBe(code)
    expect(button.attributes('aria-label')).toBe(name)
    expect(button.attributes('title')).toBe(name)
    expect(button.attributes('lang')).toBe(target)
    expect(button.attributes('type')).toBe('button')
  })

  it('switches to the other language on click and stores the choice', async () => {
    setLocale('de')
    const wrapper = mount(LanguageToggle)

    await wrapper.get('button').trigger('click')

    expect(document.documentElement.lang).toBe('en')
    expect(wrapper.get('button').text()).toBe('DE')
    expect(storage.getItem('eulino.lang')).toBe('en')
  })
})
