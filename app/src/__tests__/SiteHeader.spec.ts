/*
 * Testing concept (EDU-45, EDU-81 concept D8, `SiteHeader.vue`): component tests in jsdom.
 * - Variants: `landing` has the brand link to #top, the nav links to the four sections, the
 *   language toggle, the theme switch and the menu; `page` (privacy) has the brand link to the home
 *   page and the theme switch only. Brand labels per variant.
 * - Menu: the button controls the panel (aria-controls → existing id), aria-expanded and the
 *   panel's visibility follow the state; a link click and Escape close it, Escape returns the
 *   focus to the button; reaching the desktop width (matchMedia change, faked) closes it. The menu
 *   holds the nav links plus #download.
 * - Copy follows the locale (nav label in both languages).
 * Mounted with `attachTo` where focus is checked; matchMedia is faked only where needed (jsdom has
 * none). Breakpoint layout (nav links ≥ 1160 px, menu below) is CSS and a manual check.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'

import SiteHeader from '../components/SiteHeader.vue'
import { setLocale } from '../composables/useLocale'
import { siteCopy } from '../data/site'
import { installMemoryStorage } from './storageTestUtils'

type ChangeListener = (event: MediaQueryListEvent) => void

let wrapper: VueWrapper | undefined

const mountHeader = (variant: 'landing' | 'page') => {
  wrapper = mount(SiteHeader, { props: { variant }, attachTo: document.body })
  return wrapper
}

const menuButton = (w: VueWrapper) => w.get('button[aria-controls="site-menu"]')
const menuPanel = (w: VueWrapper) => w.get('#site-menu')

/** Fakes `(min-width: 1160px)` and returns a trigger for its change event. */
function fakeDesktopQuery() {
  const listeners: ChangeListener[] = []
  window.matchMedia = vi.fn(
    () =>
      ({
        matches: false,
        addEventListener: (_type: string, listener: ChangeListener) => listeners.push(listener),
        removeEventListener: vi.fn(),
      }) as unknown as MediaQueryList,
  )
  return (matches: boolean) =>
    listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent))
}

beforeEach(() => {
  installMemoryStorage()
  setLocale('en')
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.unstubAllGlobals()
  Reflect.deleteProperty(window, 'matchMedia')
})

describe('SiteHeader (landing)', () => {
  it('links the brand to the top of the page', () => {
    const brand = mountHeader('landing').get('a.brand')

    expect(brand.attributes('href')).toBe('#top')
    expect(brand.attributes('aria-label')).toBe(siteCopy.en.nav.brandTop)
    expect(brand.find('.app-logo').exists()).toBe(true)
  })

  it('links the nav to the four sections', () => {
    const links = mountHeader('landing').findAll('nav.nav-links a')

    expect(links.map((a) => a.attributes('href'))).toEqual([
      '#so-gehts',
      '#eulenkind',
      '#eltern',
      '#faq',
    ])
  })

  it.each(['de', 'en'] as const)('labels the navigation in %s', (locale) => {
    setLocale(locale)

    const nav = mountHeader('landing').get('nav.nav-links')

    expect(nav.attributes('aria-label')).toBe(siteCopy[locale].nav.label)
  })

  it('shows the language toggle and the theme switch', () => {
    const header = mountHeader('landing')

    expect(header.find('button.lang').exists()).toBe(true)
    expect(header.find('button[role="switch"]').exists()).toBe(true)
  })

  it('starts with a closed menu that the button controls', () => {
    const header = mountHeader('landing')

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
    expect(menuButton(header).attributes('aria-label')).toBe(siteCopy.en.nav.menu)
    expect(menuPanel(header).isVisible()).toBe(false)
  })

  it('opens the menu with the section links and the download link', async () => {
    const header = mountHeader('landing')

    await menuButton(header).trigger('click')

    expect(menuButton(header).attributes('aria-expanded')).toBe('true')
    expect(menuPanel(header).isVisible()).toBe(true)
    expect(
      menuPanel(header)
        .findAll('a')
        .map((a) => a.attributes('href')),
    ).toEqual(['#so-gehts', '#eulenkind', '#eltern', '#faq', '#download'])
  })

  it('closes the menu with the button', async () => {
    const header = mountHeader('landing')

    await menuButton(header).trigger('click')
    await menuButton(header).trigger('click')

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
  })

  it('closes the menu when a link is chosen', async () => {
    const header = mountHeader('landing')
    await menuButton(header).trigger('click')

    await menuPanel(header).get('a[href="#faq"]').trigger('click')

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
    expect(menuPanel(header).isVisible()).toBe(false)
  })

  it('closes the menu on Escape and returns the focus to the menu button', async () => {
    const header = mountHeader('landing')
    await menuButton(header).trigger('click')
    menuPanel(header).get('a').element.focus()

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await header.vm.$nextTick()

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(menuButton(header).element)
  })

  it('closes the menu when the viewport reaches the desktop width', async () => {
    const reachDesktop = fakeDesktopQuery()
    const header = mountHeader('landing')
    await menuButton(header).trigger('click')

    reachDesktop(true)
    await header.vm.$nextTick()

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
  })
})

describe('SiteHeader (page)', () => {
  it('links the brand to the home page', () => {
    const brand = mountHeader('page').get('a.brand')

    expect(brand.attributes('href')).toBe('/')
    expect(brand.attributes('aria-label')).toBe(siteCopy.en.nav.brandHome)
    expect(brand.text()).toBe('Eulino')
  })

  it('shows only the theme switch, no nav links, menu or language toggle', () => {
    const header = mountHeader('page')

    expect(header.find('button[role="switch"]').exists()).toBe(true)
    expect(header.findAll('nav')).toHaveLength(0)
    expect(header.find('button.lang').exists()).toBe(false)
    expect(header.find('button[aria-controls]').exists()).toBe(false)
  })
})
