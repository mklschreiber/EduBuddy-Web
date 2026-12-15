/*
 * Testing concept (EDU-81, `ThemeSwitch.vue`, concept D3/D8): component tests in jsdom. The
 * switch is the only control for AC 2 (light/dark toggle), so the tests prove its accessible
 * contract (button with role="switch", aria-checked follows the theme, localized label and title
 * in both languages) and its effect (a click switches <html data-theme> and stores the choice).
 * The theme and locale are set through the real composables (shared module state); localStorage
 * is an in-memory stub. The visual switch (thumb, icons, transitions) is a manual check.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import ThemeSwitch from '../components/ThemeSwitch.vue'
import { setLocale } from '../composables/useLocale'
import { setTheme } from '../composables/useTheme'
import { siteCopy } from '../data/site'
import { installMemoryStorage, type MemoryStorage } from './storageTestUtils'

let storage: MemoryStorage

beforeEach(() => {
  storage = installMemoryStorage()
  setLocale('en')
  setTheme('light')
  storage.clear()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('ThemeSwitch', () => {
  it('is a switch that is off in light mode', () => {
    const button = mount(ThemeSwitch).get('button')

    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('role')).toBe('switch')
    expect(button.attributes('aria-checked')).toBe('false')
  })

  it('switches to dark mode on click and stores the choice', async () => {
    const wrapper = mount(ThemeSwitch)

    await wrapper.get('button').trigger('click')

    expect(wrapper.get('button').attributes('aria-checked')).toBe('true')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(storage.getItem('eulino.theme')).toBe('dark')
  })

  it('switches back to light mode on a second click', async () => {
    const wrapper = mount(ThemeSwitch)

    await wrapper.get('button').trigger('click')
    await wrapper.get('button').trigger('click')

    expect(wrapper.get('button').attributes('aria-checked')).toBe('false')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it.each(['de', 'en'] as const)('is labelled in %s', async (locale) => {
    setLocale(locale)

    const button = mount(ThemeSwitch).get('button')

    expect(button.attributes('aria-label')).toBe(siteCopy[locale].theme.label)
    expect(button.attributes('title')).toBe(siteCopy[locale].theme.title)
  })

  it('hides its icon from assistive technology', () => {
    const icons = mount(ThemeSwitch).findAll('svg')

    expect(icons.map((svg) => svg.attributes('aria-hidden'))).toEqual(['true'])
  })
})
