---
type: AI Review
title: Review for EDU-68 — Privacy page: Apple transcripts can be part of a backup
description: Round 2 — all three round-1 findings are resolved (history item names backup and device transfer, Android backup item names the pending transcript, test counts and the non-guarding test fixed); EN/DE texts match the shared docs; tests, lint and build pass; positive.
tags: [EDU-68, review]
timestamp: 2026-12-09T14:00:00+01:00
verdict: positive
---

## Round 1 — 2026-12-09T12:00:00+01:00

### Scope

- Concept `EDU-68-privacy-apple-transcript-backups.md` (draft, 2026-12-09T10:00) and testing
  concept `EDU-68-tests.md` (2026-12-09T11:00).
- Uncommitted changes on the branch: `app/src/data/privacy.ts` (date, `history` item 3,
  `device-and-backups` item 3, `deleting` item 5, EN and DE), `app/src/__tests__/privacy.spec.ts`,
  `docs/architecture/EDU-45-privacy-notice-page.md` (note), `index.md`, `log.md`, and the
  `docs/shared` submodule pointer (`613a026` → `b5e3379`, tag `1.18.0`; no content change made in
  the submodule by this story).
- Facts checked against `docs/shared/privacy-notice.md` ("Data inventory", "Platform
  differences" → Backups, → Damaged database (Apple, EDU-64)), `session-history.md` ("Platform
  differences" → Backup of the transcript) and `local-database.md` ("Privacy", Android and Apple
  lines).
- The whole EN notice and the changed DE items were read for contradictions with the new Apple
  facts (`in-short`, `history` item 2, `pictures`, `api-key`, `device-and-backups`, `deleting`,
  `legal-bases`).
- Checks (`app/`): `npm run test:unit -- --run` (99 passed), `npm run lint:check` (clean),
  `npm run build` (ok).
- Mutation check: the new tests were run against the `HEAD` version of `privacy.ts` (restored
  afterwards, byte-identical): 20 failed, 2 passed.

Correct and in line with the concept: the Apple facts (pending transcript in iCloud, computer
and Time Machine backups; API key never; damaged database kept for recovery, pending transcripts
neither summarised nor deleted, on the device until the app — on a Mac also its container — is
deleted, in backups as long as they are kept); the date in all three places; cross-references use
the real section titles; no file name with the codename on the page; German grammar, "du" form,
`„ “` quotes and hyphenation ("Ende-zu-Ende-verschlüsselten") are correct. No other statement on
the page contradicts the new Apple facts (`history` item 2 is qualified by the new exception
sentence; `deleting` items 3/4 cover the damaged file's container). Version bump deliberately left
to story close (not a finding).

### Findings

1. **`app/src/data/privacy.ts`, `history` item 3 (EN and DE), concept Field 1 / D4 — the Android half
   is now narrower than the facts.** Responsible: **architect** (wording is fixed in the concept;
   the developer then copies it).
   The new sentence says a pending transcript is "on Android **only** in an end-to-end encrypted
   backup" (DE "unter Android nur in einem Ende-zu-Ende-verschlüsselten Backup"). The shared docs
   restrict only the *cloud* backup to end-to-end encryption; Android's backup of `edubuddy.db`
   also covers a **device transfer** (`local-database.md`, Android line: "cloud backup only
   end-to-end encrypted, device transfer"; the page's own `device-and-backups` item 2 says "Android
   backup or … a transfer to a new device"). The old text had no "only". D4 claims the Android half
   "keeps the existing fact (only end-to-end encrypted **cloud** backups)", but "cloud" was dropped.
   On a privacy page an "only" that is not true is exactly what the story wants to remove. Suggested
   direction: e.g. "on Android in a cloud backup only if it is end-to-end encrypted, or in a
   transfer to a new device" (and the same for Apple, whose item already names the transfer), with
   the German equivalent.

2. **`app/src/data/privacy.ts`, `device-and-backups` item 2 (Android, EN and DE), concept D3 —
   reads as "Android never backs up a transcript" next to the new Apple item.** Responsible:
   **architect**.
   D3 rates the item "true; unchanged". Taken alone it was acceptable, but the Apple item directly
   below now explicitly says "A transcript that is still waiting for its summary can be part of the
   backup", while the Android item says "**only the session history** can be part of your Android
   backup". A parent reading the backups section (where `history` item 3 sends them) will conclude
   that on Android the transcript is never backed up, which contradicts `history` item 3 and
   `local-database.md` ("a pending transcript can be in a backup made in that window"). Add the
   pending transcript to the Android item (or make both items symmetric) in EN and DE, and add the
   item to the concept's Interfaces.

3. **`app/src/__tests__/privacy.spec.ts`, `EDU-68-tests.md`, `index.md` — one new test does not
   guard the change, and the case counts are wrong.** Responsible: **tester**.
   - "names the Apple platforms and Time Machine in **device-and-backups**" passes against the old
     copy in both languages (the old Apple item already contained "iPhone, iPad and Mac" and
     "Time Machine"), so it proves nothing about EDU-68 and only grows the suite. Keep the
     `history` case (it does fail on the old copy) and drop or replace the `device-and-backups` one.
   - `EDU-68-tests.md` states "All 20 new cases were run against the old copy … and failed there",
     "20 unit cases (10 per language: … 4 single checks …)" — the spec adds **22** cases (11 per
     language, 5 single checks; suite 77 → 99, as the same file says), and 2 of them passed on the
     old copy. `index.md` (tests entry) also says "20 unit cases". Correct the numbers after the
     test change.

Note (no finding): the `docs/shared` pointer moves from `613a026` to `b5e3379` (includes EDU-64 and
EDU-67 shared changes); it is required, because the concept links sections that exist only there,
but the concept's "Affected Components" does not list it — worth one line there so the commit is
understood. AC 3 reminder: merge and a green `deploy.yml` run before Apple 1.18.0 ships; the
post-deploy check of `https://www.eulino.app/privacy/` is still open.

### Verdict

findings

## Round 2 — 2026-12-09T14:00:00+01:00

### Scope

- Concept `EDU-68-privacy-apple-transcript-backups.md` (2026-12-09T13:00; Field 1 revised,
  new Field 4, `docs/shared` pointer listed under Affected Components) and testing concept
  `EDU-68-tests.md` (2026-12-09T13:00).
- Uncommitted changes: `app/src/data/privacy.ts` (date; `history` item 3, `device-and-backups`
  items 2 and 3, `deleting` item 5; EN and DE — strings identical to Interfaces fields 0–4),
  `app/src/__tests__/privacy.spec.ts`, `EDU-45-privacy-notice-page.md` (note now says four list
  items), `index.md`, `log.md`, `docs/shared` pointer `613a026` → `b5e3379` (no content change in
  the submodule).
- Facts re-checked against `docs/shared/privacy-notice.md` ("Data inventory", "Platform
  differences" → Backups, → Damaged database (Apple, EDU-64)), `session-history.md` ("Platform
  differences" → Backup of the transcript) and `local-database.md` ("Privacy"; Android line:
  "cloud backup only end-to-end encrypted, device transfer", corrupt file deleted by the
  framework; Apple line: iCloud/Finder/Time Machine, moved-aside file kept with its pending
  transcripts until the app is deleted). All other backup/transcript statements on the page
  (`in-short`, `gemini`, `history` item 2, `pictures`, `api-key`, `deleting`, `legal-bases`)
  re-read in EN and DE for contradictions: none.
- Checks (`app/`): `npm run test:unit -- --run` (105 passed), `npm run lint:check` (clean),
  `npm run build` (ok).
- Mutation check: `privacy.spec.ts` run against the `HEAD` version of `privacy.ts` (restored
  afterwards, diff unchanged): 26 of the 28 new cases fail; the 2 passing ones are the EN/DE
  "no longer says `only in an end-to-end encrypted backup`" guards, as documented in
  `EDU-68-tests.md`.

Round-1 findings:

1. **Resolved.** `history` item 3 (EN/DE) now says a backup **or a transfer to a new device**
   made in the short window can contain the transcript and restricts only the Android **cloud**
   backup to end-to-end encryption; no "only" in front of the Android half. Matches
   `local-database.md` (Android line) and `device-and-backups` item 2. Concept D4 / Field 1
   updated accordingly.
2. **Resolved.** `device-and-backups` item 2 (Android, EN/DE) names the history and a transcript
   still waiting for its summary as possible backup/transfer content (true per
   `privacy-notice.md` → Backups, `session-history.md`); it now reads symmetric to the Apple item.
   Concept D3 row and new Interfaces Field 4 added; "API key and settings never backed up" kept.
3. **Resolved.** The non-guarding `device-and-backups` platform/Time Machine case is gone; new
   cases cover the device transfer in `history`, the pending transcript in the item starting
   with `Android:`, and the removed "only" phrases. `EDU-68-tests.md` (28 cases, 26 fail on the
   old copy, suite 77 → 105) and the `index.md` tests entry match the actual run. The 2 cases
   that pass on the old copy are justified there (guard against the never-shipped round-1 wording
   coming back) and cost milliseconds.

Also verified: the `docs/shared` pointer move is now listed in the concept's Affected Components;
German wording ("du" form, `„ “` quotes, "Ende-zu-Ende verschlüsselt" without hyphen as adverb
phrase) and the cross-references to real section titles are correct; no codename or technical
file name on the page. AC 3 reminder (unchanged): merge and a green `deploy.yml` run before
Apple 1.18.0 ships, then the post-deploy check of `https://www.eulino.app/privacy/`. The version
bump to 0.2.1 is deliberately left to story close (not a finding).

### Findings

None.

### Verdict

positive
