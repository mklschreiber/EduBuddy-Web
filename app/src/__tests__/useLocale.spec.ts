/*
 * Testing concept (EDU-81, `src/composables/useLocale.ts`, concept D4): unit tests in jsdom.
 * As for useTheme, every test loads a fresh module (`vi.resetModules()` + dynamic import) because
 * the state lives in module variables. `navigator.languages` is stubbed with a getter spy,
 * `localStorage` is a fresh in-memory storage per test (`storageTestUtils.ts`), failures are
 * simulated with spies on it.
 *
 * Proves: the initial locale order (stored choice → first de/en entry of navigator.languages →
 * English) as a table, that init sets <html lang> and stores nothing, that switching sets
 * <html lang> and stores the choice, and that blocked storage is tolerated. document.title and the
 * meta description are set by App.vue and tested in App.spec.ts.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Locale } from '../types/i18n'
import { installMemoryStorage, type MemoryStorage } from './storageTestUtils'

const STORAGE_KEY = 'eulino.lang'

const loadLocale = () => import('../composables/useLocale')

const browserLanguages = (languages: string[]) =>
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)

let storage: MemoryStorage

beforeEach(() => {
  vi.resetModules()
  storage = installMemoryStorage()
  document.documentElement.lang = ''
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('resolveInitialLocale', () => {
  it.each<[string | null, string[], Locale]>([
    ['de', ['en-US'], 'de'],
    ['en', ['de-DE'], 'en'],
    [null, ['de-DE', 'en-US'], 'de'],
    [null, ['fr-FR', 'en-GB', 'de'], 'en'],
    [null, ['DE-at'], 'de'],
    [null, ['fr-FR', 'it'], 'en'],
    [null, [], 'en'],
    ['fr', ['de-CH'], 'de'],
  ])('stored %j, browser %j → %s', async (stored, languages, expected) => {
    const { resolveInitialLocale } = await loadLocale()

    expect(resolveInitialLocale(stored, languages)).toBe(expected)
  })
})

describe('initLocale', () => {
  it('applies the stored choice to <html lang>', async () => {
    storage.setItem(STORAGE_KEY, 'de')
    browserLanguages(['en-US'])
    const { initLocale, useLocale } = await loadLocale()

    initLocale()

    expect(useLocale().locale.value).toBe('de')
    expect(document.documentElement.lang).toBe('de')
  })

  it('uses the browser languages when nothing is stored', async () => {
    browserLanguages(['de-AT', 'en'])
    const { initLocale } = await loadLocale()

    initLocale()

    expect(document.documentElement.lang).toBe('de')
  })

  it('falls back to English for other browser languages', async () => {
    browserLanguages(['fr-FR'])
    const { initLocale } = await loadLocale()

    initLocale()

    expect(document.documentElement.lang).toBe('en')
  })

  it('stores nothing on the first visit', async () => {
    browserLanguages(['de-DE'])
    const { initLocale } = await loadLocale()

    initLocale()

    expect(storage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('uses the browser languages when reading the storage throws', async () => {
    vi.spyOn(storage, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    browserLanguages(['de-DE'])
    const { initLocale } = await loadLocale()

    initLocale()

    expect(document.documentElement.lang).toBe('de')
  })
})

describe('setLocale', () => {
  it('switches the locale, sets <html lang> and stores the choice', async () => {
    browserLanguages(['de-DE'])
    const { initLocale, setLocale, useLocale } = await loadLocale()
    initLocale()

    setLocale('en')

    expect(useLocale().locale.value).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(storage.getItem(STORAGE_KEY)).toBe('en')
  })

  it('still switches the locale when writing the storage throws', async () => {
    vi.spyOn(storage, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    const { setLocale } = await loadLocale()

    setLocale('de')

    expect(document.documentElement.lang).toBe('de')
  })
})
