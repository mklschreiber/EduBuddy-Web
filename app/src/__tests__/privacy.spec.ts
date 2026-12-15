/*
 * Testing concept (EDU-45, data module `src/data/privacy.ts`):
 * The copy itself is approved in the architecture concept, so these tests do not compare texts
 * 1:1 (no mirror tests). They guard the structural rules that keep both languages in sync and
 * the acceptance criteria that a later edit could silently break: same section ids and order in
 * English and German, no internal codename, no placeholders, no model names, the required Google
 * links, the controller data and a consistent "last updated" date. Plain unit tests (no DOM).
 *
 * EDU-68 (Apple transcripts can be part of a backup): regression tests for the corrected backup
 * facts, per language via the `notices` table. They check key phrases, not whole sentences: the
 * outdated "transcripts are never backed up on Apple" claims are gone; `history` names the Apple
 * platforms, Time Machine and the transfer to a new device, without the untrue "only in an end-to-end
 * encrypted backup"; the Android item of `device-and-backups` names the transcript waiting for its
 * summary (no "only the session history"); `device-and-backups` says a pending transcript can be
 * part of the backup, describes the damaged database and keeps "the API key is never backed up";
 * `history` points to `device-and-backups` by its real title; every
 * quoted section title in these two sections is a real section title of the same notice; and
 * `deleting` says older backups can contain transcripts. The new date is covered by the existing
 * date test (it derives the expected strings from PRIVACY_LAST_UPDATED).
 */
import { describe, expect, it } from 'vitest'

import { PRIVACY_LAST_UPDATED, privacyNotices } from '../data/privacy'
import type { PrivacyBlock, PrivacyLink, PrivacyNotice } from '../types/privacy'

const [english, german] = privacyNotices as [PrivacyNotice, PrivacyNotice]

const blockStrings = (block: PrivacyBlock): string[] => {
  switch (block.type) {
    case 'paragraph':
      return [block.text]
    case 'list':
      return [...block.items]
    case 'address':
      return [...block.lines]
    case 'link':
      return [block.prefix ?? '', block.link.label, block.link.href]
  }
}

const allStrings = (notice: PrivacyNotice): string[] => [
  notice.languageName,
  notice.title,
  notice.updated,
  notice.intro,
  ...notice.sections.flatMap((s) => [s.id, s.title, ...s.blocks.flatMap(blockStrings)]),
]

const allText = (notice: PrivacyNotice): string => allStrings(notice).join('\n')

const allLinks = (notice: PrivacyNotice): PrivacyLink[] =>
  notice.sections
    .flatMap((s) => s.blocks)
    .flatMap((b) => (b.type === 'link' ? [b.link] : []))

const sectionIds = (notice: PrivacyNotice): string[] => notice.sections.map((s) => s.id)

const section = (notice: PrivacyNotice, id: string) => notice.sections.find((s) => s.id === id)

const REQUIRED_SECTION_IDS = [
  'in-short',
  'controller',
  'gemini',
  'google',
  'history',
  'pictures',
  'api-key',
  'crash-reports',
  'device-and-backups',
  'deleting',
  'children',
  'website',
  'legal-bases',
  'rights',
  'changes',
]

const sectionText = (notice: PrivacyNotice, id: string): string =>
  section(notice, id)!.blocks.flatMap(blockStrings).join('\n')

const quotedTitles = (text: string, quote: RegExp): string[] =>
  [...text.matchAll(quote)].map((m) => m[1]!)

const listItemStartingWith = (notice: PrivacyNotice, id: string, prefix: string): string =>
  section(notice, id)!
    .blocks.flatMap((b) => (b.type === 'list' ? [...b.items] : []))
    .find((item) => item.startsWith(prefix))!

const sectionTitles = (notice: PrivacyNotice): string[] => notice.sections.map((s) => s.title)

const notices = [
  {
    lang: 'en',
    notice: english,
    apple: 'iPhone, iPad and Mac',
    quote: /“([^”]+)”/g,
    outdatedBackupClaims: [
      'transcript is never part of a backup',
      'transcripts waiting for their summary are never backed up',
      'only in an end-to-end encrypted backup',
      'only the session history can be part',
    ],
    deviceTransfer: 'transfer to a new device',
    androidPendingTranscript: 'waiting for its summary',
    pendingTranscriptBackup: 'can be part of the backup',
    damagedDatabase: 'database damaged',
    keyNeverBackedUp: 'The API key is never backed up',
    transcripts: 'transcripts',
    noWebFonts: 'no web fonts',
    ownFonts: 'delivered by this website itself',
    localStorage: 'local storage',
  },
  {
    lang: 'de',
    notice: german,
    apple: 'iPhone, iPad und Mac',
    quote: /„([^“]+)“/g,
    outdatedBackupClaims: [
      'Transkript nie Teil eines Backups',
      'Transkripte, die noch auf ihre Zusammenfassung warten, werden nie gesichert',
      'nur in einem Ende-zu-Ende-verschlüsselten Backup',
      'Nur der Verlauf kann Teil',
    ],
    deviceTransfer: 'Übertragung auf ein neues Gerät',
    androidPendingTranscript: 'auf seine Zusammenfassung wartet',
    pendingTranscriptBackup: 'kann Teil des Backups sein',
    damagedDatabase: 'Datenbank beschädigt',
    keyNeverBackedUp: 'Der API-Key wird nie gesichert',
    transcripts: 'Transkripte',
    noWebFonts: 'keine Web-Fonts',
    ownFonts: 'liefert sie selbst aus',
    localStorage: 'lokalen Speicher',
  },
] as const

const OUTDATED_CRASH_REPORT_PHRASES = [
  'Only the Android app',
  'Nur die Android-App',
  'Share with App Developers',
  'Mit App-Entwicklern teilen',
  'TestFlight',
]

describe('privacy notices', () => {
  it('provides an English and a German notice, English first', () => {
    expect(privacyNotices.map((n) => n.lang)).toEqual(['en', 'de'])
  })

  it('uses the same section ids in the same order in both languages', () => {
    expect(sectionIds(german)).toEqual(sectionIds(english))
  })

  it('uses unique section ids', () => {
    const ids = sectionIds(english)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('contains every required section, starting with "in short" and ending with "changes"', () => {
    const ids = sectionIds(english)

    expect(ids).toEqual(expect.arrayContaining(REQUIRED_SECTION_IDS))
    expect(ids[0]).toBe('in-short')
    expect(ids[ids.length - 1]).toBe('changes')
  })
})

describe.each(notices)('privacy notice ($lang)', (row) => {
  const { lang, notice, apple } = row

  it('never names the internal codename EduBuddy', () => {
    expect(allText(notice)).not.toMatch(/edubuddy/i)
  })

  it('contains no placeholders or TODOs', () => {
    expect(allText(notice)).not.toMatch(/⟦|⟧|TODO/)
  })

  it('names no model', () => {
    expect(allText(notice)).not.toMatch(/gemini-\d|flash|\bpro\b/i)
  })

  it('names the Gemini Live API', () => {
    expect(allText(notice)).toContain('Gemini Live API')
  })

  it('links the Gemini API terms, the Google privacy policy and the Firebase privacy page', () => {
    const hrefs = allLinks(notice).map((l) => l.href)

    expect(hrefs).toEqual(
      expect.arrayContaining([
        'https://ai.google.dev/gemini-api/terms',
        'https://policies.google.com/privacy',
        'https://firebase.google.com/support/privacy',
      ]),
    )
  })

  it('only uses https, mailto and tel links', () => {
    const hrefs = allLinks(notice).map((l) => l.href)

    expect(hrefs.filter((href) => !/^(https:\/\/|mailto:|tel:)/.test(href))).toEqual([])
  })

  it('states the controller with address and e-mail link', () => {
    const controller = section(notice, 'controller')!
    const lines = controller.blocks.flatMap((b) => (b.type === 'address' ? b.lines : []))
    const hrefs = controller.blocks.flatMap((b) => (b.type === 'link' ? [b.link.href] : []))

    expect(lines).toEqual(
      expect.arrayContaining(['Michael Schreiber', 'Grockelhofen 32', '89340 Leipheim']),
    )
    expect(hrefs).toContain('mailto:info@michaelschreiber.net')
  })

  it('shows the same date as PRIVACY_LAST_UPDATED', () => {
    const date = new Date(`${PRIVACY_LAST_UPDATED}T12:00:00Z`)
    const day = date.getUTCDate()
    const year = date.getUTCFullYear()
    const month = date.toLocaleString(lang, { month: 'long', timeZone: 'UTC' })

    expect(notice.updated).toContain(String(day))
    expect(notice.updated).toContain(month)
    expect(notice.updated).toContain(String(year))
  })

  it.each(['in-short', 'crash-reports'])('names Firebase Crashlytics in %s', (id) => {
    expect(sectionText(notice, id)).toContain('Firebase Crashlytics')
  })

  it('describes crash reports for all platforms with the 90-day retention', () => {
    const text = sectionText(notice, 'crash-reports')

    expect(text).toContain('Android')
    expect(text).toContain(apple)
    expect(text).toContain('90')
  })

  it.each(OUTDATED_CRASH_REPORT_PHRASES)('no longer says "%s"', (phrase) => {
    expect(allText(notice)).not.toContain(phrase)
  })

  describe('backups of transcripts (EDU-68)', () => {
    it.each(row.outdatedBackupClaims)('no longer says "%s"', (phrase) => {
      expect(allText(notice)).not.toContain(phrase)
    })

    it('names the Apple platforms and Time Machine in history', () => {
      const text = sectionText(notice, 'history')

      expect(text).toContain(apple)
      expect(text).toContain('Time Machine')
    })

    it('names the transfer to a new device in history', () => {
      expect(sectionText(notice, 'history')).toContain(row.deviceTransfer)
    })

    it('names the transcript waiting for its summary in the Android backup item', () => {
      const androidItem = listItemStartingWith(notice, 'device-and-backups', 'Android:')

      expect(androidItem).toContain(row.androidPendingTranscript)
    })

    it('says that a transcript waiting for its summary can be part of an Apple backup', () => {
      expect(sectionText(notice, 'device-and-backups')).toContain(row.pendingTranscriptBackup)
    })

    it('describes the damaged database in device-and-backups', () => {
      expect(sectionText(notice, 'device-and-backups')).toContain(row.damagedDatabase)
    })

    it('points from history to the device-and-backups section by its title', () => {
      const backupsTitle = section(notice, 'device-and-backups')!.title

      expect(sectionText(notice, 'history')).toContain(backupsTitle)
    })

    it('still says that the API key is never backed up on Apple', () => {
      expect(sectionText(notice, 'device-and-backups')).toContain(row.keyNeverBackedUp)
    })

    it('says in deleting that older backups can contain transcripts', () => {
      expect(sectionText(notice, 'deleting')).toContain(row.transcripts)
    })

    it.each(['history', 'device-and-backups'])(
      'only quotes real section titles in %s',
      (id) => {
        const quoted = quotedTitles(sectionText(notice, id), row.quote)
        const unknown = quoted.filter((title) => !sectionTitles(notice).includes(title))

        expect(quoted).not.toEqual([])
        expect(unknown).toEqual([])
      },
    )
  })

  describe('website section (EDU-81)', () => {
    it('no longer says that the website uses no web fonts', () => {
      expect(sectionText(notice, 'website')).not.toContain(row.noWebFonts)
    })

    it('says that the website delivers its fonts itself', () => {
      expect(sectionText(notice, 'website')).toContain(row.ownFonts)
    })

    it('names the local storage with both keys', () => {
      const text = sectionText(notice, 'website')

      expect(text).toContain(row.localStorage)
      expect(text).toContain('eulino.lang')
      expect(text).toContain('eulino.theme')
    })
  })
})
