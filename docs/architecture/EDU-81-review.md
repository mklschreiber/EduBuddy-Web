---
type: AI Review
title: Review for EDU-81 — Landing page V2
description: Round 2 — both round-1 documentation findings are resolved (log row on age focus and price corrected, outdated note removed from the testing concept); no other changes; tests, lint and build pass; positive.
tags: [EDU-81, review]
timestamp: 2026-12-15T16:30:00+01:00
verdict: positive
---

## Round 1 — 2026-12-15T15:00:00+01:00

### Scope

- Concept `EDU-81-landing-page-v2.md` (timestamp 2026-12-15T16:00, O1–O5 resolved), testing
  concept `EDU-81-tests.md` (incl. F1, fixed via `--glass-strong`), design copy
  `docs/design/EDU-81-1/` (README, `Landing.dc.html` tokens and key rules spot-checked).
- Code: `git diff main` and the untracked files in `app/`: all new and changed components,
  `data/landing.ts`, `data/site.ts`, `data/content.ts`, `data/privacy.ts`, `types/`,
  `composables/useTheme.ts`, `composables/useLocale.ts`, `utils/preferences.ts`, `main.css`,
  `fonts.css`, `index.html`, `privacy/index.html`, `main.ts`, `privacy-main.ts`,
  `public/screens/*.webp`, `public/badges/*.svg`.
- Tests: all 17 spec files in `app/src/__tests__/` plus `copyTestUtils.ts` and
  `storageTestUtils.ts`.
- Docs: `docs/ai-project.md`, `docs/architecture/index.md`, `log.md`, `stack.md`; `docs/shared`
  pointer moved to `551324d` (expected, no shared-doc changes).
- Facts cross-checked against `docs/shared/owl-kid.md` (names, traits, egg in setup, hatching after
  the first completed lesson), `child-age.md` (4–18, setup step and settings),
  `privacy-notice.md` and the privacy page "In short" (voice to Gemini Live, history/key/settings
  on the device, no ads/analytics/account, free-tier sentence).

Verified:

- **AC 1–4:** design implemented as Vue components (tokens 1:1 with the design, light and dark);
  M3 theme switch on both pages; six theme-aware WebP placeholders (580 × 1256, 19–29 KB each);
  official black App Store badge per language.
- **Copy:** `landing.ts` / `site.ts` match the concept's copy tables word for word in both
  languages; no "EduBuddy", no quick question/fact card/pins, no Mac, iPhone and iPad only, Android
  "coming soon", "Eulino selbst ist kostenlos." / "Eulino itself is free.", focus 6–10 and range
  4–18. German uses "du". Privacy `website` items 2 and 3 (EN/DE) match D9; date 2026-12-15 in all
  three places.
- **Badge:** SHA-256 of both SVGs equal the concept's hashes; no scripts or links in the files;
  48 px high, alt = badge text, link to `APP_STORE_URL` in a new tab with `noopener noreferrer`,
  no hover layer.
- **Theme/language:** initial order (stored → system/browser → light/English), storage written
  only in `setTheme`/`setLocale`, live system follow stops after a toggle, `try/catch` around
  storage; `<html lang>`, `data-theme`, `color-scheme`, `theme-color`, title and meta description
  updated at runtime; static `index.html` German with bilingual `<noscript>`.
- **Accessibility:** one `h1`, section `h2`, card `h3`; `role="switch"` with `aria-checked`;
  language toggle with target `lang`; menu `aria-expanded`/`aria-controls`, Escape returns focus,
  closes on link and at 1160 px; decorative SVGs `aria-hidden`; egg `role="img"` with label.
- **Privacy page:** `variant="page"` header (brand → home, theme switch only), new footer, both
  articles keep their own `lang`; plain `--surface` background (the `body` override is only in
  the privacy CSS chunk, loaded after the shared chunk).
- **No third-party requests:** the build contains no external resource URL; fonts are bundled
  woff2 (four files, 13–15 KB each). Page weight of the active theme: ≈ 75 KB screenshots + 10 KB
  badge + ≈ 56 KB fonts.
- **Layout spot check by the reviewer:** built page rendered in a 320 px iframe (headless Chrome,
  dark): header fits (name visually hidden below 360 px), hero phone stays within the viewport,
  no horizontal overflow.
- **Tests:** meaningful and deterministic (fresh module per composable test, in-memory storage,
  fake `matchMedia`, no fixed delays); copy tests guard the shape and the user decisions without
  mirroring the texts; the cost section justifies the component tests.

### Findings

1. **Low — `docs/architecture/log.md:11` (architect).** The first EDU-81 row still says
   *"'keine personenbezogenen Daten', age focus 6–10 and the app price not used"*. This
   contradicts the user decisions O4/O5 (row at line 9) and the implemented copy, which names the
   focus 6–10 and "Eulino selbst ist kostenlos.". Expected fix: change it to "'keine
   personenbezogenen Daten' not used" (or name the age focus and the price as decided by the
   user, see the O-row above).
2. **Low — `docs/architecture/EDU-81-tests.md:299-300` (tester).** The "Documentation note" says
   the first EDU-81 log row still names "iPhone/iPad/Mac". That row already reads "iPhone/iPad
   (Mac dropped …)", so the note is outdated. Expected fix: remove the note or replace it with
   the remaining inconsistency from finding 1.

Notes (no findings):

- Version stays 0.2.1 and nothing is committed yet — intended, done at story close (concept D13).
  If the release date differs from 2026-12-15, `PRIVACY_LAST_UPDATED` and both `updated` strings
  must follow (D9).
- `docs/design/EDU-81-1/` is about 5.4 MB (`Landing.png` 2.3 MB, `Landing-Mobile.png` 1.5 MB); the
  user decides at commit time whether to keep the PNG renders.
- The footer's `<b>schreiber.</b>` is drawn in synthetic bold (only weights 400/500 are bundled);
  accepted as a minor visual detail.
- On the privacy page `initLocale` sets `<html lang>` to the detected language although the `h1`
  and the language nav are bilingual; the articles carry their own `lang`, so this follows D4/D9.
- O6 (German texts inside the placeholder screenshots on the English page) and O7 (legal check of
  the TDDDG sentence) stay open as recorded in the concept.

Checks (in `app/`):

- `npm run test:unit -- --run`: 17 files, 229 tests passed.
- `npm run lint:check`: no errors.
- `npm run build`: type-check and build passed.

### Verdict

findings

## Round 2 — 2026-12-15T16:30:00+01:00

### Scope

Re-check of the two round-1 findings: `docs/architecture/log.md` (first EDU-81 row) and
`docs/architecture/EDU-81-tests.md` (section "Findings"). According to the coordinator nothing
else changed since round 1. The reviewer checks were run again in `app/`.

- Finding 1 resolved: `log.md:11` now says *"keine personenbezogenen Daten" not used (the age
  focus 6–10 and "Eulino selbst ist kostenlos." come from the user answers O4/O5, row above)*. This
  matches the O-row at line 10 and the copy. The old wording "age focus 6–10 and the app price not
  used" no longer appears in the log.
- Finding 2 resolved: the outdated "Documentation note" (and "iPhone/iPad/Mac") is no longer in
  `EDU-81-tests.md`. The Findings section ends with F1 and "No functional bugs were found".

Checks (in `app/`):

- `npm run test:unit -- --run`: 17 files, 229 tests passed.
- `npm run lint:check`: no errors.
- `npm run build`: type-check and build passed.

The round-1 notes still apply: version bump and privacy date at story close, 5.4 MB design folder
for the user's decision at commit, O6/O7 open.

### Findings

None.

### Verdict

positive
