---
type: Architecture Concept
title: EDU-68 — Privacy page: Apple transcripts can be part of a backup
description: Copy-only follow-up of Apple EDU-64 — the privacy page stops saying that Apple never backs up a transcript waiting for its summary, says that it can be in an iCloud, computer or Time Machine backup, describes the damaged database Apple keeps for recovery (pending transcripts stay until the app and its data are deleted, and in backups that contain them), says that older backups can contain such transcripts, makes the history and Android backup items name the device transfer and the pending Android transcript, and moves the "last updated" date to 9 December 2026; four list items per language in src/data/privacy.ts, regression tests in privacy.spec.ts, patch version 0.2.1.
tags: [EDU-68, privacy, data, tests]
timestamp: 2026-12-09T13:00:00+01:00
status: draft
---

> **Shared architecture (binding):** the facts come from
> [privacy-notice.md](../shared/privacy-notice.md) ("Data inventory", "Platform differences" →
> Backups and → Damaged database (Apple, EDU-64)),
> [session-history.md](../shared/session-history.md) ("Platform differences" → Backup of the
> transcript) and [local-database.md](../shared/local-database.md) ("Privacy", Apple line). This
> concept only changes the page copy of [EDU-45](EDU-45-privacy-notice-page.md).

## Story

As a parent, I want the privacy page to describe correctly where session transcripts are stored,
so that I can trust what it says about backups.

Jira: EDU-68 — https://mklschreiber.atlassian.net/browse/EDU-68

Acceptance criteria:

1. Both sentences ("Session history" and "What stays on your device, and backups") are corrected
   in English and German, plus the damaged-database addition from the Jira comment (EDU-64 AI
   review round 3).
2. The "last updated" date of the privacy page is updated (2026-12-09).
3. The page is live before Apple 1.18.0 (EDU-64) is released.

## Architecture Decisions

### D1 — Copy-only change in `src/data/privacy.ts`

No component, type, style, build or entry change. The developer replaces exactly the strings in
"Interfaces" below (EN and DE) and the date; everything else in the module stays byte-identical.
Section ids, order and the number of items per section stay the same, so the structural tests and
the anchor links are untouched.

### D2 — Facts the page must now state (from the shared docs)

Since Apple EDU-64, the Apple app keeps a transcript that is waiting for its summary in the column
`sessions.transcript` of `edubuddy.db` in Application Support — like Android. That file is part of
iCloud, Finder/Apple Devices (computer) and Time Machine backups and of a device transfer. So:

- a pending transcript can be in an Apple backup made while it is pending (normally seconds, at
  most 7 days / 5 failed attempts), and stays in that backup as long as the backup is kept;
- the API key is still never backed up (Keychain, this device only);
- when Apple finds `edubuddy.db` damaged, it moves it aside (`edubuddy-unreadable-<date>.db`) and
  keeps it for recovery; transcripts pending in it are never summarised or cleared and stay in
  that file — and in every backup made of it — until the app's data are deleted. Rare (file
  corruption only). Android deletes a corrupt database, so this is Apple-only.

### D3 — Every place on the page checked (EN and DE)

| Section / item | Verdict |
|---|---|
| `intro` | true — unchanged |
| `in-short` item 3 ("history, API key and settings stay on your device") | true — backups are explained in their own section; unchanged |
| `gemini`, `google`, `pictures`, `crash-reports` | no statement on transcript storage or backups that EDU-64 changes — unchanged (see Open Questions for EDU-67) |
| `history` item 2 ("…deleted – usually a few seconds…, at the latest after 7 days or 5 failed attempts") | true for the normal case; the damaged-database exception is added to item 3 with a pointer, so item 2 stays unchanged |
| `history` item 3 ("On iPhone, iPad and Mac, the transcript is never part of a backup…") | **false — replaced** (Interfaces, field 1) |
| `api-key` item 2 ("The key is never part of a backup") | true — unchanged |
| `device-and-backups` item 1 ("On your device: …") | true (the transcript is described in `history`) — unchanged |
| `device-and-backups` item 2 (Android: "only the session history can be part of your Android backup…") | Android facts did not change, but next to the new Apple item 3 it reads as "Android never backs up a transcript", which contradicts `history` item 3 and `local-database.md` (a pending transcript can be in a backup or transfer made in that window) — **changed** to name the pending transcript, symmetric to the Apple item (Interfaces, field 4; review round 1, finding 2) |
| `device-and-backups` item 3 (Apple: "The API key and transcripts waiting for their summary are never backed up") | **false — replaced**, plus the damaged-database sentences (Interfaces, field 2) |
| `device-and-backups` item 4 (no cloud sync, lesson-plan export) | true — unchanged |
| `deleting` item 1 (no delete button) | true — unchanged |
| `deleting` item 3 (iPhone and iPad: deleting the app deletes history and settings) | true — the container with the damaged file goes with the app; unchanged |
| `deleting` item 4 (Mac: data stay under Library → Containers → Eulino until that folder is deleted) | true — the moved-aside file lies in that container; the new backup sentence points here; unchanged |
| `deleting` item 5 ("Older backups can still contain the history.") | **incomplete — extended**: older backups can also contain transcripts that were pending (now true on both platforms) (Interfaces, field 3) |
| `legal-bases` ("Backups are made by Android or Apple according to the settings of your device") | true — unchanged |
| `rights`, `children`, `website`, `changes`, `controller` | not affected by EDU-64 — unchanged |
| `updated` / `PRIVACY_LAST_UPDATED` | **changed** to 2026-12-09 (Interfaces, field 0) |

### D4 — Wording

- The two sentences proposed in the issue are taken over for the backup facts. The `history`
  sentence names both ways a pending transcript can leave the device on every platform — a backup
  **or a transfer to a new device** — and restricts only the Android **cloud** backup to end-to-end
  encryption (`local-database.md`, Android line: "cloud backup only end-to-end encrypted, device
  transfer"). No "only" in front of the Android half: an Android device transfer copies the
  database too, so "on Android only in an end-to-end encrypted backup" would be untrue (review
  round 1, finding 1). The wording matches `device-and-backups` items 2 and 3 ("backup or … a
  transfer to a new device", "A cloud backup is only made if …").
- The Android item in `device-and-backups` names the pending transcript next to the history, the
  same fact the Apple item states, so the two platform items do not read as opposite rules.
- **"Until you delete the app" is not true on a Mac** (moving the app to the Trash keeps its
  container, `deleting` item 4). The damaged-database sentence therefore says "until you delete the
  app (on a Mac, also its folder, see “Deleting your data”)".
- **Deleting the app does not remove backups.** The comment's wording "stay there, and in your
  backups, until you delete the app" would suggest it does. The text separates the two: the file
  stays on the device until the app (and on a Mac its folder) is deleted, and in every backup that
  contains it for as long as the user keeps that backup.
- "this short time" in the `history` item is untrue for the damaged case, so the item gets one
  more sentence that names the exception on Apple and points to the backups section, where it is
  explained in full (no duplication of the explanation).
- No technical file names (`edubuddy-unreadable-…` contains the codename, which must not appear on
  the page, profile → Naming), no encryption details for Apple backups (the page did not describe
  them before; the user's backup settings decide).
- German in the "du" form, typographic quotes `„ “` and the existing section titles as link text.

### D5 — Version

Copy correction of an existing page: patch version `0.2.0 → 0.2.1`
(`npm version patch --no-git-tag-version` in `app/`), relative to `main` at implementation time.

### D6 — Release order (AC 3)

`deploy.yml` deploys on every push to `main`, so the page is live when this story's PR is merged.
The PR must be merged (and the deploy run green) before Apple 1.18.0 ships; the reviewer notes
this in the review, and the post-deploy check below confirms it.

## Affected Components

| File | Change |
|---|---|
| `app/src/data/privacy.ts` | `PRIVACY_LAST_UPDATED`, both `updated` strings, four list items per language (Interfaces, fields 1–4) |
| `app/src/__tests__/privacy.spec.ts` | regression tests for the corrected backup facts (Testing Notes) |
| `app/package.json`, `app/package-lock.json` | version 0.2.1 (D5) |
| `docs/architecture/EDU-45-privacy-notice-page.md` | note at the copy section that EDU-68 replaced these fields (done by the architect) |
| `docs/shared` (submodule pointer) | `613a026` → `b5e3379` (EduBuddy-Architecture tag `1.18.0`, includes the EDU-64 and EDU-67 shared changes). Required: the facts and the links of this concept (privacy-notice.md "Platform differences" → Damaged database (Apple, EDU-64), session-history.md → Backup of the transcript, local-database.md Apple line) exist only from that version on. No content change inside the submodule by this story. |

Not changed: components, types, styles, `privacy/index.html` (its meta description names no
backup fact), `PrivacyNotice.spec.ts` and `PrivacyApp.spec.ts` (they read the date from the
constant), `stack.md`.

## Data Flow

No change in data flow of the website. The page now describes the Apple data flow of EDU-64:

```
session ends ──▶ edubuddy.db: sessions.transcript (pending)
                   │            ├─▶ summary request (Gemini API, once) ──▶ transcript = NULL
                   │            └─▶ device backup made meanwhile (iCloud / computer / Time Machine)
                   └─ damaged? ─▶ moved aside, kept for recovery: pending transcripts stay
                                  (device: until the app / Mac container is deleted;
                                   backups: as long as they are kept)
```

## Interfaces

Only the strings below change in `app/src/data/privacy.ts`. "Old" is quoted for identification;
"New" is final and copied as is (Prettier may re-wrap; the strings must stay identical).

### Field 0 — date

| Field | Old | New |
|---|---|---|
| `PRIVACY_LAST_UPDATED` | `'2026-11-04'` | `'2026-12-09'` |
| `english.updated` | `Last updated: 4 November 2026` | `Last updated: 9 December 2026` |
| `german.updated` | `Stand: 4. November 2026` | `Stand: 9. Dezember 2026` |

### Field 1 — `history`, list item 3

EN old: `On iPhone, iPad and Mac, the transcript is never part of a backup. On Android, it can be part of a backup that happens to run during this short time.`

EN new (revised after review round 1, finding 1 — the round-1 text said "on Android only in an
end-to-end encrypted backup", which left out the Android device transfer):

```
If a backup or a transfer to a new device happens to run during this short time, the transcript can be part of it. On Android, a cloud backup is only made if it can be encrypted end to end; on iPhone, iPad and Mac, this can be your iCloud backup, a backup on your computer or Time Machine. On iPhone, iPad and Mac, a transcript can stay longer in the rare case that the app finds its database damaged (see “What stays on your device, and backups”).
```

DE old: `Auf iPhone, iPad und Mac ist das Transkript nie Teil eines Backups. Unter Android kann es Teil eines Backups sein, das zufällig in dieser kurzen Zeit läuft.`

DE new (revised after review round 1, finding 1):

```
Läuft in dieser kurzen Zeit zufällig ein Backup oder eine Übertragung auf ein neues Gerät, kann das Transkript Teil davon sein. Unter Android gibt es ein Cloud-Backup nur, wenn es Ende-zu-Ende verschlüsselt werden kann; auf iPhone, iPad und Mac kann das dein iCloud-Backup, ein Backup auf deinem Computer oder Time Machine sein. Auf iPhone, iPad und Mac kann ein Transkript im seltenen Fall, dass die App ihre Datenbank beschädigt vorfindet, länger bleiben (siehe „Was auf deinem Gerät bleibt, und Backups“).
```

### Field 2 — `device-and-backups`, list item 3 (Apple)

EN old: `iPhone, iPad and Mac: the session history and the settings can be part of your iCloud backup, of a backup on your computer or with Time Machine, and of a transfer to a new device. The API key and transcripts waiting for their summary are never backed up.`

EN new:

```
iPhone, iPad and Mac: the session history and the settings can be part of your iCloud backup, of a backup on your computer or with Time Machine, and of a transfer to a new device. The API key is never backed up. A transcript that is still waiting for its summary can be part of the backup. If the app finds its database damaged, it keeps the damaged file on the device for recovery: transcripts still waiting in it get no summary and are not deleted. They stay on the device until you delete the app (on a Mac, also its folder, see “Deleting your data”), and in every backup that contains them for as long as you keep it.
```

DE old: `iPhone, iPad und Mac: Der Verlauf und die Einstellungen können Teil deines iCloud-Backups, eines Backups auf deinem Computer oder mit Time Machine und einer Übertragung auf ein neues Gerät sein. Der API-Key und Transkripte, die noch auf ihre Zusammenfassung warten, werden nie gesichert.`

DE new:

```
iPhone, iPad und Mac: Der Verlauf und die Einstellungen können Teil deines iCloud-Backups, eines Backups auf deinem Computer oder mit Time Machine und einer Übertragung auf ein neues Gerät sein. Der API-Key wird nie gesichert. Ein Transkript, das noch auf seine Zusammenfassung wartet, kann Teil des Backups sein. Findet die App ihre Datenbank beschädigt, behält sie die beschädigte Datei zur Wiederherstellung auf dem Gerät: Transkripte, die darin noch warten, bekommen keine Zusammenfassung und werden nicht gelöscht. Sie bleiben auf dem Gerät, bis du die App löschst (auf dem Mac auch ihren Ordner, siehe „Deine Daten löschen“), und in jedem Backup, das sie enthält, solange du es aufbewahrst.
```

### Field 3 — `deleting`, list item 5 (backups)

EN old: `Backups: in the backup settings of your Google account (Android), of iCloud or of your computer (Apple). Older backups can still contain the history.`

EN new:

```
Backups: in the backup settings of your Google account (Android), of iCloud or of your computer (Apple). Older backups can still contain the history and transcripts that were waiting for their summary.
```

DE old: `Backups: in den Backup-Einstellungen deines Google-Kontos (Android), von iCloud oder deines Computers (Apple). Ältere Backups können den Verlauf noch enthalten.`

DE new:

```
Backups: in den Backup-Einstellungen deines Google-Kontos (Android), von iCloud oder deines Computers (Apple). Ältere Backups können noch den Verlauf und Transkripte enthalten, die auf ihre Zusammenfassung gewartet haben.
```

### Field 4 — `device-and-backups`, list item 2 (Android)

Added after review round 1, finding 2. The Android facts are unchanged; the item now names the
pending transcript like the Apple item below it.

EN old: `Android: only the session history can be part of your Android backup or of a transfer to a new device. A cloud backup is only made if Android can encrypt it end to end (screen lock set). The API key and the settings are never backed up.`

EN new:

```
Android: the session history and a transcript that is still waiting for its summary can be part of your Android backup or of a transfer to a new device. A cloud backup is only made if Android can encrypt it end to end (screen lock set). The API key and the settings are never backed up.
```

DE old: `Android: Nur der Verlauf kann Teil deines Android-Backups oder einer Übertragung auf ein neues Gerät sein. Ein Cloud-Backup gibt es nur, wenn Android es Ende-zu-Ende verschlüsseln kann (Displaysperre eingerichtet). Der API-Key und die Einstellungen werden nie gesichert.`

DE new:

```
Android: Der Verlauf und ein Transkript, das noch auf seine Zusammenfassung wartet, können Teil deines Android-Backups oder einer Übertragung auf ein neues Gerät sein. Ein Cloud-Backup gibt es nur, wenn Android es Ende-zu-Ende verschlüsseln kann (Displaysperre eingerichtet). Der API-Key und die Einstellungen werden nie gesichert.
```

The cross-references use the exact section titles: EN “What stays on your device, and backups”,
“Deleting your data”; DE „Was auf deinem Gerät bleibt, und Backups“, „Deine Daten löschen“.

## Testing Notes

Existing tests stay valid without edits: the date test in `privacy.spec.ts` derives day, month
("December" / "Dezember") and year from `PRIVACY_LAST_UPDATED`, and `PrivacyNotice.spec.ts`
compares `<time datetime>` with the constant.

New tests in `app/src/__tests__/privacy.spec.ts` (inside `describe.each(notices)`, extend the
`notices` table with the per-language phrases; no 1:1 mirror of the copy):

- **No outdated Apple backup claim:** no string of the notice contains
  - EN: `transcript is never part of a backup`, `transcripts waiting for their summary are never backed up`;
  - DE: `Transkript nie Teil eines Backups`, `Transkripte, die noch auf ihre Zusammenfassung warten, werden nie gesichert`.
- **Apple transcript backup stated:** the `history` section names the Apple platforms
  (`iPhone, iPad and Mac` / `iPhone, iPad und Mac`) and contains `Time Machine`; the
  `device-and-backups` section contains `can be part of the backup` / `kann Teil des Backups sein`.
  (No such platform/Time Machine check on `device-and-backups`: the old Apple item already
  contained both, so it would not guard the change — review round 1, finding 3.)
- **Device transfer in `history` (field 1, review round 1, finding 1):** the `history` section
  contains `transfer to a new device` / `Übertragung auf ein neues Gerät`, and no string of the
  notice contains `only in an end-to-end encrypted backup` /
  `nur in einem Ende-zu-Ende-verschlüsselten Backup`.
- **Android item names the pending transcript (field 4, review round 1, finding 2):** the
  `device-and-backups` list item that starts with `Android:` contains
  `waiting for its summary` / `auf seine Zusammenfassung wartet`, and no string of the notice
  contains `only the session history can be part` / `Nur der Verlauf kann Teil`.
- **Damaged database described:** the `device-and-backups` section contains `database damaged` /
  `Datenbank beschädigt`, and the `history` section points to it (contains the
  `device-and-backups` section title of the same notice).
- **Key still never backed up:** the `device-and-backups` section contains
  `The API key is never backed up` / `Der API-Key wird nie gesichert`.
- **Cross-references resolve:** every “…” / „…“ quoted section title inside `history` and
  `device-and-backups` items equals the `title` of a section of the same notice (catches a
  renamed section).

Manual check after deployment (AC 3): `https://www.eulino.app/privacy/` shows "Last updated:
9 December 2026" / "Stand: 9. Dezember 2026" and the new texts, before Apple 1.18.0 is released.

## Shared Docs Changes

None. Builds on [privacy-notice.md](../shared/privacy-notice.md),
[session-history.md](../shared/session-history.md) and
[local-database.md](../shared/local-database.md). The shared rules require a change only for a new
or changed data flow or a platform deviation; this story adds neither — it makes the page follow
the shared inventory. (The remark in privacy-notice.md "Platform differences" that the web page's
Apple sentences "must change" becomes historical once this ships; updating it is optional and left
to the next shared change of that document.)

## Open Questions

None blocking EDU-68.

Information for the user (outside this story, found during the page check):

1. **Child's age (EDU-67, Android today, Apple with its twin):** the page still says in `children`
   "Eulino asks for no name, no age and no other details about the child" (DE: "…keinen Namen,
   kein Alter…"), and `gemini` / `pictures` / `device-and-backups` do not mention that the age is
   stored on the device and sent inside the system instruction and the picture prompt. Once
   Android EDU-67 is released, that is untrue. The shared log (2026-12-08) lists a Web follow-up
   for it; if no such `Web` ticket exists yet, it should be created — it is deliberately not mixed
   into EDU-68, which must ship before Apple 1.18.0.
2. **Owl kid growth state (EDU-53/EDU-61):** stored in `edubuddy.db` with the history's backup
   scope (number of completed sessions, shown stage, one of four fixed owl names), never sent. The
   page does not name it; it is not personal data about the child and nothing on the page
   contradicts it, so no change here — the EDU-67 follow-up can mention it in
   `device-and-backups` item 1 if wanted.
