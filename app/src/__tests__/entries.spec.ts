// @vitest-environment node
/*
 * Testing concept (EDU-45, HTML entries and Vite multi-page build): reads the files with node:fs
 * (cheap, no build). Proves that the privacy entry exists with its own title, description and
 * script, that both entries are part of the build input (otherwise dist/privacy/index.html would
 * be missing and /privacy would 404), and that neither HTML file shows the internal codename.
 *
 * EDU-81 (concept D10): the static home page is German (crawlers and no-script visitors read it):
 * lang="de", og:locale de_DE with en_US as alternate, and title and description identical to the
 * German runtime copy (`landingCopy.de.meta`), so the static and the rendered page do not drift
 * apart. Both pages declare `color-scheme: light dark` (light/dark mode, D2/D9).
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import viteConfig from '../../vite.config'
import { landingCopy } from '../data/landing'

const readApp = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

const privacyHtml = readApp('privacy/index.html')
const indexHtml = readApp('index.html')

/** The content of a <meta> tag by name or property (attributes may span lines). */
const metaContent = (html: string, key: string): string | undefined =>
  html.match(new RegExp(`<meta\\s+(?:name|property)="${key}"\\s+content="([^"]*)"`))?.[1]

describe('HTML entries', () => {
  it('gives the privacy page its own title', () => {
    expect(privacyHtml).toMatch(/<title>[^<]*Privacy notice[^<]*<\/title>/)
  })

  it('gives the privacy page a non-empty meta description', () => {
    expect(privacyHtml).toMatch(/<meta\s+name="description"\s+content="[^"]+"/)
  })

  it('loads the privacy entry script', () => {
    expect(privacyHtml).toContain('<script type="module" src="/src/privacy-main.ts"></script>')
  })

  it.each(['index.html', 'privacy/index.html'])('%s never names EduBuddy', (path) => {
    expect(readApp(path)).not.toMatch(/edubuddy/i)
  })

  it('declares German as the language of the static home page', () => {
    expect(indexHtml).toMatch(/<html lang="de">/)
    expect(metaContent(indexHtml, 'og:locale')).toBe('de_DE')
    expect(metaContent(indexHtml, 'og:locale:alternate')).toBe('en_US')
  })

  it('uses the German runtime title and description in the static home page', () => {
    const { title, description } = landingCopy.de.meta

    expect(indexHtml).toContain(`<title>${title}</title>`)
    expect(metaContent(indexHtml, 'description')).toBe(description)
    expect(metaContent(indexHtml, 'og:title')).toBe(title)
    expect(metaContent(indexHtml, 'og:description')).toBe(description)
  })

  it.each(['index.html', 'privacy/index.html'])('%s supports light and dark mode', (path) => {
    expect(metaContent(readApp(path), 'color-scheme')).toBe('light dark')
  })

  it('builds both the home page and the privacy page', () => {
    const input = viteConfig.build?.rollupOptions?.input as Record<string, string>

    expect(input).toEqual({
      main: resolve(process.cwd(), 'index.html'),
      privacy: resolve(process.cwd(), 'privacy/index.html'),
    })
  })
})
