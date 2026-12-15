/*
 * Testing concept (EDU-81, `src/composables/useTheme.ts`, concept D3): unit tests in jsdom.
 * The composable keeps its state in module variables (one shared ref, an `initialized` flag), so
 * every test loads a fresh module (`vi.resetModules()` + dynamic import). `localStorage` is a fresh
 * in-memory storage per test (`storageTestUtils.ts`); failures are simulated with spies on it. `matchMedia` (missing in jsdom) is replaced by a fake whose `change`
 * listeners the test fires synchronously, so no timing is involved.
 *
 * Proves: the initial theme order (stored choice → prefers-color-scheme → light), what applying
 * a theme changes on the document (data-theme, color-scheme, meta theme-color), that nothing is
 * stored on the first visit and the choice is stored on toggle, that the page follows system
 * changes only while nothing is stored/toggled, and that blocked storage is tolerated.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Theme } from '../types/i18n'
import { installMemoryStorage, type MemoryStorage } from './storageTestUtils'

const STORAGE_KEY = 'eulino.theme'

type ChangeListener = (event: MediaQueryListEvent) => void

/** Installs a fake `window.matchMedia` for `(prefers-color-scheme: dark)`. */
function fakeColorScheme(prefersDark: boolean) {
  const listeners: ChangeListener[] = []
  const query = {
    matches: prefersDark,
    media: '(prefers-color-scheme: dark)',
    addEventListener: (_type: string, listener: ChangeListener) => listeners.push(listener),
    removeEventListener: vi.fn(),
  }
  window.matchMedia = vi.fn(() => query as unknown as MediaQueryList)
  return {
    listenerCount: () => listeners.length,
    change: (matches: boolean) =>
      listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent)),
  }
}

const loadTheme = () => import('../composables/useTheme')

const html = () => document.documentElement
const themeColor = () => document.querySelector('meta[name="theme-color"]')!.getAttribute('content')

let storage: MemoryStorage

beforeEach(() => {
  vi.resetModules()
  storage = installMemoryStorage()
  delete html().dataset.theme
  html().style.colorScheme = ''
  document.head.innerHTML = '<meta name="theme-color" content="#000000">'
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(window, 'matchMedia')
})

describe('resolveInitialTheme', () => {
  it.each<[string | null, boolean, Theme]>([
    ['dark', false, 'dark'],
    ['light', true, 'light'],
    [null, true, 'dark'],
    [null, false, 'light'],
    ['blue', true, 'dark'],
    ['', false, 'light'],
  ])('stored %j, prefers dark %s → %s', async (stored, prefersDark, expected) => {
    const { resolveInitialTheme } = await loadTheme()

    expect(resolveInitialTheme(stored, prefersDark)).toBe(expected)
  })
})

describe('initTheme', () => {
  it('applies the stored choice to the document', async () => {
    storage.setItem(STORAGE_KEY, 'dark')
    fakeColorScheme(false)
    const { initTheme, useTheme } = await loadTheme()

    initTheme()

    expect(useTheme().theme.value).toBe('dark')
    expect(html().dataset.theme).toBe('dark')
    expect(html().style.colorScheme).toBe('dark')
    expect(themeColor()).toBe('#0b1f26')
  })

  it('follows prefers-color-scheme when nothing is stored', async () => {
    fakeColorScheme(true)
    const { initTheme } = await loadTheme()

    initTheme()

    expect(html().dataset.theme).toBe('dark')
  })

  it('falls back to light without a stored choice and without matchMedia', async () => {
    const { initTheme } = await loadTheme()

    initTheme()

    expect(html().dataset.theme).toBe('light')
    expect(themeColor()).toBe('#cdeff0')
  })

  it('stores nothing on the first visit', async () => {
    fakeColorScheme(true)
    const { initTheme } = await loadTheme()

    initTheme()

    expect(storage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('follows live system changes while nothing is stored', async () => {
    const system = fakeColorScheme(false)
    const { initTheme } = await loadTheme()
    initTheme()

    system.change(true)

    expect(html().dataset.theme).toBe('dark')
  })

  it('ignores system changes when a choice is stored', async () => {
    storage.setItem(STORAGE_KEY, 'light')
    const system = fakeColorScheme(false)
    const { initTheme } = await loadTheme()
    initTheme()

    system.change(true)

    expect(html().dataset.theme).toBe('light')
  })

  it('subscribes to system changes only once when called twice', async () => {
    const system = fakeColorScheme(false)
    const { initTheme } = await loadTheme()

    initTheme()
    initTheme()

    expect(system.listenerCount()).toBe(1)
  })

  it('uses the system setting when reading the storage throws', async () => {
    vi.spyOn(storage, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    fakeColorScheme(true)
    const { initTheme } = await loadTheme()

    initTheme()

    expect(html().dataset.theme).toBe('dark')
  })
})

describe('toggleTheme', () => {
  it('switches the theme and stores the choice', async () => {
    fakeColorScheme(false)
    const { initTheme, toggleTheme, useTheme } = await loadTheme()
    initTheme()

    toggleTheme()

    expect(useTheme().theme.value).toBe('dark')
    expect(html().dataset.theme).toBe('dark')
    expect(storage.getItem(STORAGE_KEY)).toBe('dark')
  })

  it('stops following system changes after a toggle', async () => {
    const system = fakeColorScheme(false)
    const { initTheme, toggleTheme } = await loadTheme()
    initTheme()
    toggleTheme()

    system.change(false)

    expect(html().dataset.theme).toBe('dark')
  })

  it('still switches the theme when writing the storage throws', async () => {
    vi.spyOn(storage, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    const { initTheme, toggleTheme } = await loadTheme()
    initTheme()

    toggleTheme()

    expect(html().dataset.theme).toBe('dark')
  })
})
