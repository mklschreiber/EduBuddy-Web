---
type: Test Concept
title: Tests for EDU-68 — Privacy page: Apple transcripts can be part of a backup
description: Regression unit tests for the corrected backup facts in the English and German privacy copy — outdated Apple "never backed up" and Android "only" claims gone, Apple pending-transcript backup, device transfer, Android pending transcript and damaged database stated, API key still never backed up, cross-references resolve to real section titles, updated date.
tags: [EDU-68, tests]
timestamp: 2026-12-09T13:00:00+01:00
---

## Scope

Tested (Vitest, plain unit tests without DOM, `app/src/__tests__/privacy.spec.ts`, inside
`describe.each(notices)` so every case runs for English and German; the per-language phrases are in
the `notices` table):

- The outdated or untrue claims are gone from the whole notice: EN `transcript is never part of a
  backup`, `transcripts waiting for their summary are never backed up`, `only in an end-to-end
  encrypted backup`, `only the session history can be part`; DE `Transkript nie Teil eines
  Backups`, `Transkripte, die noch auf ihre Zusammenfassung warten, werden nie gesichert`, `nur in
  einem Ende-zu-Ende-verschlüsselten Backup`, `Nur der Verlauf kann Teil`.
- `history` names the Apple platforms (`iPhone, iPad and Mac` / `iPhone, iPad und Mac`) and
  `Time Machine`. (No such check on `device-and-backups`: the old Apple item already contained
  both, so it would not guard the change — review round 1, finding 3.)
- `history` names the device transfer (`transfer to a new device` / `Übertragung auf ein neues
  Gerät`; Field 1, review round 1, finding 1).
- The `device-and-backups` list item starting with `Android:` names the pending transcript
  (`waiting for its summary` / `auf seine Zusammenfassung wartet`; Field 4, review round 1,
  finding 2).
- `device-and-backups` says a pending transcript `can be part of the backup` / `kann Teil des
  Backups sein`, describes the damaged database (`database damaged` / `Datenbank beschädigt`) and
  still says `The API key is never backed up` / `Der API-Key wird nie gesichert`.
- `history` points to `device-and-backups` by that section's real title (read from the data, not
  hard-coded).
- Every quoted section title (EN `“…”`, DE `„…“`) in `history` and `device-and-backups` equals the
  title of a section of the same notice, and there is at least one (catches a renamed section or a
  typo in the cross-reference).
- `deleting` mentions transcripts (older backups can contain pending transcripts, Field 3).
- Updated date: covered by the existing test "shows the same date as PRIVACY_LAST_UPDATED", which
  derives day, month name in the notice's language and year from the constant; `PrivacyNotice.spec.ts`
  compares `<time datetime>` with the constant. No new date test (it would mirror the constant).

The tests check key phrases of the acceptance criteria, not whole sentences (no mirror tests). The
28 new cases were run against the old copy (`HEAD` version of `privacy.ts`, restored
byte-identically afterwards): 26 failed there, 2 passed. The 2 that pass are the EN/DE
"no longer says `only in an end-to-end encrypted backup`" cases: that phrase was never in the old
copy, it came from the first EDU-68 draft (review round 1, finding 1), and the cases guard against
it coming back. All 28 pass with the new copy.

Not tested automatically: the full wording (approved in the concept), the rendering (unchanged
components, existing component tests), and the live page (AC 3).

## Test Cases

| Class / Module | Test Case | Level | Status |
|--------|----------|-------|--------|
| privacy (data), en + de | no longer says the outdated or untrue backup claims (4 phrases each: 2 Apple "never backed up", Android "only in an end-to-end encrypted backup", "only the session history") | Unit | ✅ |
| privacy (data), en + de | names the Apple platforms and Time Machine in `history` | Unit | ✅ |
| privacy (data), en + de | names the transfer to a new device in `history` | Unit | ✅ |
| privacy (data), en + de | names the transcript waiting for its summary in the Android item of `device-and-backups` | Unit | ✅ |
| privacy (data), en + de | says that a transcript waiting for its summary can be part of an Apple backup | Unit | ✅ |
| privacy (data), en + de | describes the damaged database in `device-and-backups` | Unit | ✅ |
| privacy (data), en + de | points from `history` to the `device-and-backups` section by its title | Unit | ✅ |
| privacy (data), en + de | still says that the API key is never backed up on Apple | Unit | ✅ |
| privacy (data), en + de | says in `deleting` that older backups can contain transcripts | Unit | ✅ |
| privacy (data), en + de | only quotes real section titles in `history` / `device-and-backups` | Unit | ✅ |
| privacy (data), en + de | shows the same date as `PRIVACY_LAST_UPDATED` (existing, now 2026-12-09) | Unit | ✅ |

## Untested Areas

- **Post-deploy check (manual, AC 3):** after the merge, `https://www.eulino.app/privacy/` shows
  "Last updated: 9 December 2026" / "Stand: 9. Dezember 2026" and the new texts, before Apple
  1.18.0 (EDU-64) is released. Can only be checked after deployment.
- Layout: no component or style change, so no manual browser check is needed.

## Cost

- New tests: 28 unit cases (14 per language: 4 outdated phrases, 8 single checks, 2 sections for
  cross-references); no component, UI or manual tests. Round 1 removed 2 cases (platforms/Time
  Machine in `device-and-backups`, passed on the old copy) and added 8 (2 phrases, device
  transfer, Android item, per language).
- Suite: 77 → 105 tests, duration about 1.1 s before and after (unit cases take milliseconds).
- No expensive test: everything is a property of the data module and is proven at unit level.
