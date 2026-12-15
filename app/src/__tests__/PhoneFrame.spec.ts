/*
 * Testing concept (EDU-81, `PhoneFrame.vue`, concept D6): component tests in jsdom. The
 * placeholder screenshot follows the theme (AC 3: light and dark screenshots), keeps its alt text,
 * reserves its space (width/height) and loads lazily unless it is a hero image. That the files
 * behind the URLs exist is tested in content.spec.ts; that every page uses a localized alt text in
 * App.spec.ts.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import PhoneFrame from '../components/PhoneFrame.vue'
import { setTheme } from '../composables/useTheme'
import { screenUrl } from '../data/content'
import { installMemoryStorage } from './storageTestUtils'

const mountFrame = (props: Partial<InstanceType<typeof PhoneFrame>['$props']> = {}) =>
  mount(PhoneFrame, { props: { screen: 'lesson', alt: 'Lesson screen', scale: 'sm', ...props } })

beforeEach(() => {
  installMemoryStorage()
  setTheme('light')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('PhoneFrame', () => {
  it('shows the screenshot of the current theme with its alt text', () => {
    const img = mountFrame().get('img')

    expect(img.attributes('src')).toBe(screenUrl('lesson', 'light'))
    expect(img.attributes('alt')).toBe('Lesson screen')
    expect(img.attributes('width')).toBe('580')
    expect(img.attributes('height')).toBe('1256')
  })

  it('switches to the dark screenshot when the theme changes', async () => {
    const wrapper = mountFrame({ screen: 'start' })

    setTheme('dark')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('img').attributes('src')).toBe(screenUrl('start', 'dark'))
  })

  it('loads lazily without priority by default', () => {
    const img = mountFrame().get('img')

    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('fetchpriority')).toBeUndefined()
  })

  it('loads eagerly with high priority for the first hero image', () => {
    const img = mountFrame({ loading: 'eager', priority: true }).get('img')

    expect(img.attributes('loading')).toBe('eager')
    expect(img.attributes('fetchpriority')).toBe('high')
  })
})
