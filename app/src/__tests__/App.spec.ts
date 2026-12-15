/*
 * Testing concept (EDU-81, `App.vue`, the landing page): page-level component tests in jsdom,
 * run in both languages where the copy matters. They prove the wiring that the component tests
 * cannot: header/main/footer, exactly one h1 (the hero title of the current language), the five
 * section anchors in design order, every in-page link (nav, menu, hero buttons) pointing at an
 * element that exists, unique ids, alt attributes on every image, the screenshots carrying the alt
 * text of their screen in the current language, and App.vue's locale watcher updating
 * document.title and the meta description (also on a later switch). The decorative forest is
 * hidden from assistive technology.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import App from '../App.vue'
import { setLocale } from '../composables/useLocale'
import { setTheme } from '../composables/useTheme'
import { landingCopy } from '../data/landing'
import type { ScreenId } from '../types/landing'
import { installMemoryStorage } from './storageTestUtils'

const locales = ['de', 'en'] as const

/** The screen id from a screenshot URL like `/screens/lesson-picture-light.webp`. */
const screenOf = (src: string): ScreenId =>
  src.replace(/^.*\/screens\//, '').replace(/-(light|dark)\.webp$/, '') as ScreenId

const metaDescription = () =>
  document.querySelector('meta[name="description"]')!.getAttribute('content')

beforeEach(() => {
  installMemoryStorage()
  setTheme('light')
  document.head.innerHTML = '<title>static</title><meta name="description" content="static">'
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('App', () => {
  it('renders header, main content and footer', () => {
    const wrapper = mount(App)

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main#top').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
  })

  it('renders the sections with their anchors in design order', () => {
    const ids = mount(App)
      .findAll('main section[id]')
      .map((s) => s.attributes('id'))

    expect(ids).toEqual(['so-gehts', 'eulenkind', 'eltern', 'faq', 'download'])
  })

  it('points every in-page link at an existing element', () => {
    const wrapper = mount(App)
    const ids = wrapper.findAll('[id]').map((el) => el.attributes('id'))
    const targets = wrapper.findAll('a[href^="#"]').map((a) => a.attributes('href')!.slice(1))

    expect(targets.length).toBeGreaterThan(0)
    expect(targets.filter((target) => !ids.includes(target))).toEqual([])
  })

  it('uses unique element ids', () => {
    const ids = mount(App)
      .findAll('[id]')
      .map((el) => el.attributes('id'))

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives every image an alt attribute', () => {
    const images = mount(App).findAll('img')

    expect(images.map((img) => img.attributes('alt'))).not.toContain(undefined)
  })

  it('hides every decorative graphic (forest, icons) from assistive technology', () => {
    const graphics = mount(App)
      .findAll('svg')
      .map((svg) => svg.element)
      .filter((svg) => svg.closest('[role="img"]') === null)

    expect(graphics.length).toBeGreaterThan(0)
    expect(graphics.filter((svg) => svg.closest('[aria-hidden="true"]') === null)).toEqual([])
  })

  describe.each(locales)('in %s', (locale) => {
    beforeEach(() => {
      setLocale(locale)
    })

    it('renders exactly one h1, the hero title', () => {
      const headings = mount(App).findAll('h1')

      expect(headings.map((h) => h.text())).toEqual([landingCopy[locale].hero.title])
    })

    it('shows four screenshots with the alt text of their screen', () => {
      const shots = mount(App).findAll('img.ph-scr')

      expect(shots).toHaveLength(4)
      expect(shots.map((img) => img.attributes('alt'))).toEqual(
        shots.map((img) => landingCopy[locale].screens[screenOf(img.attributes('src')!)]),
      )
    })

    it('sets the document title and meta description', () => {
      mount(App)

      expect(document.title).toBe(landingCopy[locale].meta.title)
      expect(metaDescription()).toBe(landingCopy[locale].meta.description)
    })
  })

  it('updates the document title and meta description when the language changes', async () => {
    setLocale('de')
    const wrapper = mount(App)

    setLocale('en')
    await wrapper.vm.$nextTick()

    expect(document.title).toBe(landingCopy.en.meta.title)
    expect(metaDescription()).toBe(landingCopy.en.meta.description)
  })
})
