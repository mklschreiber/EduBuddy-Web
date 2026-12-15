/*
 * Testing concept (EDU-81, `src/data/content.ts`): plain unit tests with node:fs, no DOM.
 * - `APP_STORE_URL` has the format of an App Store product page (concept D7 regex), so a typo or a
 *   placeholder cannot ship.
 * - Every URL the asset helpers build (`screenUrl` for 3 screens × 2 themes, `appStoreBadgeUrl`
 *   for both locales) points at a file that exists in `public/`: a renamed file or a wrong naming
 *   pattern would be a broken image on the live page.
 * - The brand icon (header/footer) and the kept Elly source asset exist.
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { APP_STORE_URL, appStoreBadgeUrl, screenUrl } from '../data/content'
import type { Locale, Theme } from '../types/i18n'
import type { ScreenId } from '../types/landing'

const BASE = import.meta.env.BASE_URL

const publicFileFor = (url: string): string =>
  resolve(process.cwd(), 'public', url.slice(BASE.length))

const screens: ScreenId[] = ['start', 'lesson', 'lesson-picture']
const themes: Theme[] = ['light', 'dark']
const locales: Locale[] = ['de', 'en']

describe('content', () => {
  it('links the App Store badge to an App Store product page', () => {
    expect(APP_STORE_URL).toMatch(/^https:\/\/apps\.apple\.com\/([a-z]{2}\/)?app\/([^/]+\/)?id\d+$/)
  })

  it.each(screens.flatMap((screen) => themes.map((theme) => ({ screen, theme }))))(
    'ships the $theme screenshot of $screen',
    ({ screen, theme }) => {
      const url = screenUrl(screen, theme)

      expect(url.startsWith(BASE)).toBe(true)
      expect(existsSync(publicFileFor(url))).toBe(true)
    },
  )

  it.each(locales)('ships the App Store badge for %s', (locale) => {
    const url = appStoreBadgeUrl(locale)

    expect(url.startsWith(BASE)).toBe(true)
    expect(existsSync(publicFileFor(url))).toBe(true)
  })

  it.each(['favicon.svg', 'elly.svg'])('ships the brand asset %s', (name) => {
    expect(existsSync(resolve(process.cwd(), 'public', name))).toBe(true)
  })
})
