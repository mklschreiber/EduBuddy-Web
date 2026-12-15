---
type: Test Concept
title: Tests for EDU-81 — Landing page V2
description: Unit and component tests for the bilingual landing and site copy, the theme and language composables, theme switch, language toggle, header menu, theme-aware screenshots, App Store badge, footer, landing page and privacy page, plus manual headless-Chrome checks of the English locale, the stored choices, third-party requests and the text contrast on the glass panels.
tags: [EDU-81, tests]
timestamp: 2026-12-15T14:30:00+01:00
---

## Scope

Tested automatically (Vitest + Vue Test Utils in jsdom, `app/src/__tests__/`). These are the
cheapest level for every rule below. No browser or end-to-end tests were added.

- **Copy data** (`landing.spec.ts`, `site.spec.ts`, helper `copyTestUtils.ts`). These are plain
  unit tests. German and English must have the same *shape*: the same keys, list lengths and
  `id`/`key`/`anchor` values in the same order. The tests check this structure. They do not
  compare the approved texts 1:1, because that would be a mirror test.
  - Per language: no empty text and no "EduBuddy". No out-of-scope or false wording: quick
    question, fact card, "personenbezogen" / "personal data". No whole word `Mac` (O2).
  - The age card and the FAQ answer name the focus 6–10 and the settable range 4–18 (O5). The
    cost answer starts with "Eulino selbst ist kostenlos." / "Eulino itself is free." (O4).
  - The download text names the App Store and the Android "coming soon" (O3). The devices
    answer names iPhone and iPad (O2).
  - German uses the "du" form. The test fails on a capitalised Sie/Ihr/Ihnen that does not
    start a sentence.
  - Site copy: the nav anchors point at the four sections, the menu adds `#download`, and each
    language has its own name and code.
- **`content.ts`** (`content.spec.ts`, node:fs). `APP_STORE_URL` matches the D7 regex
  `^https://apps\.apple\.com/([a-z]{2}/)?app/([^/]+/)?id\d+$`. Every URL that `screenUrl`
  (3 screens × 2 themes) and `appStoreBadgeUrl` (de, en) build points to an existing file in
  `public/`. `favicon.svg` and the kept `elly.svg` also exist.
- **`useTheme`** (`useTheme.spec.ts`). Each test loads a fresh module (`vi.resetModules()` and a
  dynamic import), because the state is module-level.
  - `resolveInitialTheme` as a table.
  - `initTheme`: the stored choice wins, otherwise `prefers-color-scheme`, otherwise light. It
    sets `data-theme`, `style.colorScheme` and `meta[name=theme-color]`. It stores nothing.
  - It follows live system changes while nothing is stored. It ignores them when a choice is
    stored. It subscribes only once.
  - `toggleTheme` switches and stores the choice, and the page stops following the system.
    Storage that throws on read or write is tolerated.
- **`useLocale`** (`useLocale.spec.ts`, fresh module per test, `navigator.languages` stubbed).
  - `resolveInitialLocale` as a table: the stored value wins; otherwise the first `de`/`en`
    primary subtag, case-insensitive; otherwise English; invalid stored values are ignored.
  - `initLocale` sets `<html lang>` and stores nothing.
  - `setLocale` sets `<html lang>` and stores the choice.
  - Storage that throws is tolerated.
- **`ThemeSwitch.vue`**: `button`, `role="switch"`, and `aria-checked` follows the theme. A click
  switches `data-theme` and stores the choice. `aria-label` and `title` are present in both
  languages, and the icon is `aria-hidden`.
- **`LanguageToggle.vue`**: it shows the other language's code. `aria-label`, `title` and `lang`
  are those of the target language. A click switches `<html lang>`, updates the toggle's own copy
  and stores the choice.
- **`SiteHeader.vue`**
  - `landing` variant: the brand links to `#top` with the "back to top" label. The nav links
    point to the four sections, with the nav label in DE/EN. The language toggle and the theme
    switch are present.
  - Menu: `aria-controls="site-menu"` points to an existing panel. `aria-expanded` and the panel's
    visibility follow the state. The panel lists four links plus `#download`. The button, a link
    click and Escape close the menu; Escape also returns focus to the button. Reaching
    `(min-width: 1160px)` (fake `matchMedia` change) closes it too.
  - `page` variant: the brand links to `/` with the "home page" label. It has only the theme
    switch: no nav, no menu, no language toggle.
- **`SiteFooter.vue`**
  - The links are Imprint → Privacy → Contact, with the labels and the nav `aria-label` of each
    language.
  - Imprint opens in a new tab with `noopener`. Privacy (`/privacy/`) and `mailto:` open in the
    same tab.
  - The copyright reads `© {current year} michaelschreiber.net` and links to `DEVELOPER_URL` in
    a new tab.
- **`PhoneFrame.vue`**: `src` is `screenUrl(screen, theme)` and switches when the theme changes.
  The alt text is passed through, and width/height are 580 × 1256. It loads lazily by default and
  eagerly with `fetchpriority="high"` for the first hero image.
- **`DownloadSection.vue`**: the section is the `#download` target. The badge `src` matches the
  language and switches with it. The alt text is the badge text and the height is 48. The link
  goes to `APP_STORE_URL` in a new tab with `noopener`.
- **`FaqSection.vue`** (DE/EN): every question is rendered as `<details>`, and only the first one
  is open.
- **`App.vue`**
  - Header, `main#top` and footer are present. The section anchors `so-gehts`, `eulenkind`,
    `eltern`, `faq` and `download` appear in design order.
  - Every in-page `href="#…"` (nav, menu, hero buttons) resolves to an existing id, and the ids
    are unique.
  - Every `img` has an `alt` attribute. Every decorative SVG outside `role="img"` is inside
    `aria-hidden="true"`.
  - Per language: exactly one `h1` (the hero title). The four screenshots carry the alt text of
    their own screen. `document.title` and the meta description match the language, and they
    update on a later switch.
- **HTML entries** (`entries.spec.ts`)
  - `index.html` has `lang="de"`, `og:locale` `de_DE` and alternate `en_US`.
  - Its title, description, `og:title` and `og:description` are identical to
    `landingCopy.de.meta`. This prevents drift between the static HTML and the runtime copy.
  - Both pages declare `color-scheme: light dark`. The existing EduBuddy and build-input checks
    are kept.
- **Privacy** (`privacy.spec.ts`, `PrivacyApp.spec.ts`)
  - Per language, the `website` section no longer says "no web fonts" / "keine Web-Fonts". It
    says the fonts are delivered by the website itself, and it names the local storage with
    `eulino.lang` and `eulino.theme`.
  - The page header has the theme switch and the home link, but no language toggle.
  - The footer labels follow the language, and both articles stay. The date is covered by the
    existing test derived from `PRIVACY_LAST_UPDATED`.

**Determinism.** `localStorage` is an in-memory `Storage` stub (`storageTestUtils.ts`, installed
with `vi.stubGlobal`). On Node ≥ 25, jsdom's storage is shadowed by Node's own experimental
`localStorage`, which is `undefined` without `--localstorage-file`. CI runs Node 20. The stub makes
both behave the same.

`matchMedia` does not exist in jsdom. It is replaced by fakes whose `change` listeners the test
calls synchronously. Vue updates are awaited with `trigger` / `$nextTick`. There are no fixed
delays.

**Not tested automatically.**
- Layout, breakpoints, glass and blur, the forest, animations and the visual switch: these are
  CSS (manual).
- The pixel content of the WebP screenshots and the badge SVGs (manual; the concept records the
  hashes).
- The live `/privacy` 301 (post-deploy).

## Test Cases

| Class / Module | Test Case | Level | Status |
|--------|----------|-------|--------|
| landing (data) | same structure and ids in DE and EN | Unit | ✅ |
| landing (data), de + en | no empty text | Unit | ✅ |
| landing (data), de + en | never says the forbidden phrases (quick question/Schnelle Frage, fact card/Faktenkarte, personal data/personenbezogen, EduBuddy) | Unit | ✅ |
| landing (data), de + en | never names the Mac (`\bMac\b`) | Unit | ✅ |
| landing (data), de + en | age card and FAQ age name 6–10 and 4–18 | Unit | ✅ |
| landing (data), de + en | cost answer starts with "Eulino itself is free" | Unit | ✅ |
| landing (data), de + en | download text names App Store and Android coming soon | Unit | ✅ |
| landing (data), de + en | devices answer names iPhone and iPad and Android coming soon | Unit | ✅ |
| landing (data), de | "du" form, no formal "Sie" | Unit | ✅ |
| site (data) | same structure and anchors in DE and EN | Unit | ✅ |
| site (data) | nav → four sections, menu download → #download | Unit | ✅ |
| site (data) | each language has its own code and name | Unit | ✅ |
| site (data), de + en | no empty text; no EduBuddy | Unit | ✅ |
| content | `APP_STORE_URL` matches the App Store product page format | Unit | ✅ |
| content | `screenUrl` file exists (3 screens × 2 themes) | Unit | ✅ |
| content | `appStoreBadgeUrl` file exists (de, en) | Unit | ✅ |
| content | favicon.svg and elly.svg exist | Unit | ✅ |
| useTheme | `resolveInitialTheme` table (6 rows) | Unit | ✅ |
| useTheme | init applies stored choice (data-theme, color-scheme, theme-color) | Unit | ✅ |
| useTheme | init follows prefers-color-scheme; light without matchMedia | Unit | ✅ |
| useTheme | init stores nothing | Unit | ✅ |
| useTheme | follows live system changes while nothing is stored; ignores them when stored | Unit | ✅ |
| useTheme | subscribes only once | Unit | ✅ |
| useTheme | toggle switches and stores; stops following the system | Unit | ✅ |
| useTheme | storage throwing on read/write is tolerated | Unit | ✅ |
| useLocale | `resolveInitialLocale` table (8 rows) | Unit | ✅ |
| useLocale | init: stored choice, browser languages, English fallback → `<html lang>` | Unit | ✅ |
| useLocale | init stores nothing | Unit | ✅ |
| useLocale | setLocale sets lang and stores | Unit | ✅ |
| useLocale | storage throwing on read/write is tolerated | Unit | ✅ |
| ThemeSwitch | role=switch, aria-checked false in light | Component | ✅ |
| ThemeSwitch | click → dark, data-theme, stored; second click → light | Component | ✅ |
| ThemeSwitch | label and title in de and en | Component | ✅ |
| ThemeSwitch | icon aria-hidden | Component | ✅ |
| LanguageToggle | shows the other code, target name, lang (de and en) | Component | ✅ |
| LanguageToggle | click switches language, updates itself, stores | Component | ✅ |
| SiteHeader (landing) | brand → #top with label | Component | ✅ |
| SiteHeader (landing) | nav links → four sections; nav label de/en | Component | ✅ |
| SiteHeader (landing) | language toggle and theme switch present | Component | ✅ |
| SiteHeader (landing) | menu closed initially, aria-controls/aria-expanded/label | Component | ✅ |
| SiteHeader (landing) | menu opens with five links incl. #download | Component | ✅ |
| SiteHeader (landing) | menu closes by button, link click, Escape (focus back), desktop width | Component | ✅ |
| SiteHeader (page) | brand → / with home label | Component | ✅ |
| SiteHeader (page) | only theme switch (no nav, menu, toggle) | Component | ✅ |
| SiteFooter | Imprint/Privacy/Contact order, labels and nav label in de and en | Component | ✅ |
| SiteFooter | privacy and mailto same tab; imprint new tab with noopener | Component | ✅ |
| SiteFooter | copyright with current year → DEVELOPER_URL, new tab | Component | ✅ |
| PhoneFrame | src of current theme, alt, width/height | Component | ✅ |
| PhoneFrame | switches to the dark screenshot on theme change | Component | ✅ |
| PhoneFrame | lazy by default; eager + fetchpriority high for the hero | Component | ✅ |
| DownloadSection | #download target | Component | ✅ |
| DownloadSection | badge per language with badge text as alt, 48 px | Component | ✅ |
| DownloadSection | link to APP_STORE_URL, new tab, noopener | Component | ✅ |
| DownloadSection | badge swaps on language change | Component | ✅ |
| FaqSection | all questions as details, only the first open (de, en) | Component | ✅ |
| App | header, main#top, footer | Component | ✅ |
| App | five section anchors in design order | Component | ✅ |
| App | every in-page link targets an existing id; ids unique | Component | ✅ |
| App | every img has alt; decorative SVGs aria-hidden | Component | ✅ |
| App, de + en | exactly one h1 = hero title | Component | ✅ |
| App, de + en | four screenshots with the alt of their screen | Component | ✅ |
| App, de + en | document.title and meta description per language | Component | ✅ |
| App | title and description update on language switch | Component | ✅ |
| HTML entries | index.html lang de, og:locale de_DE / en_US | Unit | ✅ |
| HTML entries | static title/description/og = `landingCopy.de.meta` | Unit | ✅ |
| HTML entries | both pages color-scheme light dark | Unit | ✅ |
| privacy (data), en + de | website: no "no web fonts", fonts delivered by the site, local storage with both keys | Unit | ✅ |
| PrivacyApp | header: theme switch and home link, no language toggle | Component | ✅ |
| PrivacyApp, de + en | footer labels follow the language; both articles stay | Component | ✅ |
| Landing page | English locale in a real browser (see "Manual checks") | Manual | ✅ |
| Landing page | text contrast on glass, light and dark, 1440 and 390 px (see "Manual checks") | Manual | ✅ (after the F1 fix; before: 3 light runs < 4.5 : 1) |

Removed: the coming-soon assertions in `App.spec.ts`, `content.spec.ts` (`highlights`),
`SiteFooter.spec.ts` (Privacy/Imprint/Developer order, "© … Michael Schreiber") and
`SiteHeader.spec.ts` (privacy-only brand test, now part of the `page` variant tests).
`ComingSoonHero.spec.ts` had already been deleted with its component.

**Regression proof.** Three production mutations were applied one at a time, and each file was
restored byte-identically (checked with `cmp`). Each mutation made the matching tests fail:
- `setTheme` keeps following the system: "stops following system changes after a toggle" fails.
- The menu's Escape handler does not return focus: "closes the menu on Escape and returns the
  focus" fails.
- `LanguageToggle` gets `lang` of the current language instead of the target: both "offers …"
  cases fail.

The new privacy checks fail on the `main` copy ("no web fonts" item, no local-storage item).

## Manual checks

Run on 2026-12-15 against `npm run build` + `npx vite preview` (127.0.0.1:4317). The browser was
headless Chrome 159 with its own `--user-data-dir` in the session scratchpad, driven over the
DevTools protocol by a small Node script:
- `Emulation.setUserAgentOverride` with `acceptLanguage` for the browser languages;
- `localStorage` set from the page before reloading;
- `Emulation.setEmulatedMedia` for `prefers-color-scheme`.

Both processes were stopped afterwards.

**English locale and stored choices** (the developer could not check this, because headless
Chrome ignores `--lang`):

| Situation | Result |
|---|---|
| Browser `en-US`, nothing stored | `lang="en"`, title "Eulino – Learning with Elly", h1 "Learning with Elly.", toggle "DE" (label "Deutsch"), badge `/badges/app-store-en.svg` alt "Download on the App Store" → `https://apps.apple.com/app/id6843583268`, footer Imprint/Privacy/Contact, English alt texts; nothing stored ✅ |
| Browser `de-DE`, nothing stored | German everywhere, toggle "EN"/"English", badge `app-store-de.svg` "Laden im App Store" ✅ |
| Browser `fr-FR` | English fallback ✅ |
| Browser `de-DE`, `eulino.lang=en` set before load | English (stored choice wins) ✅ |
| Click on the language toggle, then reload | German, `eulino.lang=de` stored, still German after reload ✅ |
| System dark, nothing stored | `data-theme="dark"`, dark screenshots, nothing stored ✅ |
| Theme switch click, then reload with system light | light, `eulino.theme=light` stored and kept ✅ |
| Privacy page with `eulino.lang=en` | `lang="en"`, footer Imprint/Privacy/Contact, both articles, theme switch, no language toggle ✅ |
| 390 px, English, menu open | How it works · Owl kid · For parents · FAQ · Get the app; layout OK (screenshot checked) ✅ |
| Network | 0 requests to other origins; the four woff2 fonts are loaded from the own origin ✅ |
| Live system change while nothing is stored | Not verifiable headless: Chrome fires no `matchMedia` `change` event for `Emulation.setEmulatedMedia` (a test listener of our own did not fire either). This is covered by the unit tests "follows live system changes …" and "stops following system changes after a toggle". |

**Contrast of text on glass (D8).** For each of the four combinations (1440 × 900 and 390 × 844
px, light and dark; German copy, all FAQ items opened), the script did the following:
1. Scrolled through the page in half-viewport steps, so each text sits over at least two
   different parts of the fixed forest.
2. Collected the client rects and computed colour of every visible text run.
3. Took a screenshot with all text made transparent (transitions off), which shows the pixels
   actually rendered behind the text: glass plus blur plus forest.
4. Computed the WCAG contrast of the text colour against every sampled pixel.

The result uses the 5th percentile (the minimum is given in brackets), and the worst scroll
position per text run is kept.

First run (before the fix):

| Viewport / theme | Text runs | Lowest values | Result |
|---|---|---|---|
| 1440 dark | 68 | 6.61 (brand), 7.72 (`--on-surface-variant` body) | ✅ all ≥ 4.5 |
| 390 dark | 64 | 7.29 (language toggle), 7.66 (eyebrow) | ✅ all ≥ 4.5 |
| 1440 light | 68 | **4.43 (min 4.34)** parents card link "Datenschutzhinweis lesen" (16 px, `--primary`); 4.55 eyebrow "Lerneinheit"; body text ≥ 6.2 | ⚠️ 1 below 4.5 |
| 390 light | 64 | **4.34 (min 4.30)** eyebrow "Lerneinheit" (lesson feature panel), **4.34** eyebrow "Eulenkind" (owl-kid panel), both 14 px `--primary`; body text ≥ 6.2 | ⚠️ 2 below 4.5 |

- `--on-surface-variant` body text passed everywhere.
- The failing runs were all `--primary` text (`#00696a`, 6.6 : 1 on plain white) on the light
  `--glass` (`rgba(255,255,255,.6)`) over the green forest. Small text needs 4.5 : 1 under
  WCAG 2.x AA, and these runs missed it slightly (4.30–4.43). This was finding F1.

After the fix (the developer raised the `.feat-txt` panels in `LessonFeature.vue` and
`OwlKidSection.vue` and the privacy card in `ParentsSection.vue` (`pcard--strong`) to
`--glass-strong`, as D8 allows). The tester re-measured with the same script on a fresh build:

| Viewport / theme | Text runs | Lowest values | Result |
|---|---|---|---|
| 1440 light | 68 | 4.65 eyebrow "Für Eltern" (page minimum); "Datenschutzhinweis lesen" 5.28; "Lerneinheit" 5.35; "Eulenkind" 6.10 | ✅ all ≥ 4.5 |
| 390 light | 64 | 5.13 eyebrow "Für Eltern"; "Lerneinheit" 5.22; "Eulenkind" 5.22; "Datenschutzhinweis lesen" 6.07 | ✅ all ≥ 4.5 |
| 1440 dark | 68 | 6.61 (min 6.41) brand | ✅ all ≥ 4.5 |
| 390 dark | 64 | 7.29 (min 7.17) language toggle | ✅ all ≥ 4.5 |

- 0 text runs are below the threshold. The developer's own re-measurement gave the same values
  within ±0.01.
- The sampling is at discrete scroll positions, so other positions may be slightly lower. The
  closest margin is the "Für Eltern" eyebrow at 4.65 on light glass (1440 px).

Not checked manually in this run:
- Layout at 1159, 699, 599 and 320 px. Screenshots were taken only at 1440 and 390 px, light and
  dark, DE and EN, and looked as designed.
- Badge clear space.
- The `/privacy` 301 after deploy. That needs the live site.

## Findings

- **F1 — contrast of `--primary` text on light glass slightly below 4.5 : 1** (D8, light mode
  only). **Fixed.**
  - Affected: `.eyebrow` in `LessonFeature.vue` and `OwlKidSection.vue`, and `.privacy-link` in
    `ParentsSection.vue`.
  - Before: 4.30–4.43 : 1.
  - Fix: the `.feat-txt` panels and the privacy card (`pcard--strong`) use `--glass-strong`.
  - After: "Datenschutzhinweis lesen" 5.28 (1440) / 6.07 (390), "Lerneinheit" 5.35 / 5.22,
    "Eulenkind" 6.10 / 5.22. No text run is below threshold; the page minimum is 4.65.
  - Re-verified by the tester. After the fix, `npm run test:unit -- --run` still passes all 229
    tests.
- No functional bugs were found. Theme, language, menu, badge, footer and privacy page behave as
  specified, in jsdom and in the browser.

## Untested Areas

- **Visual design and responsive layout** (glass, blur, forest, breakpoints 1160/700/600/360 px,
  the switch's thumb and icons, the FAQ chevron, reduced motion): CSS that jsdom does not render.
  They were partly checked manually (above).
- **Screenshot and badge artwork**: binary assets. Only their existence and naming are tested.
  The hashes and content were checked by the developer as described in the concept.
- **Live follow of the system theme in a real browser**: headless Chrome does not fire the event.
  The logic is unit-tested with a fake `matchMedia`.
- **`initTheme`/`initLocale` call order in `main.ts` / `privacy-main.ts`**: two lines of wiring.
  A missing call shows up immediately in the manual check (`<html lang>` / `data-theme` were
  correct on both pages).

## Cost

- New or rewritten tests: 137 cases.
  - Unit: 82, in landing, site, content, useTheme, useLocale, plus the additions in entries and
    privacy.
  - Component (jsdom): 55, in ThemeSwitch, LanguageToggle, SiteHeader, SiteFooter, PhoneFrame,
    DownloadSection, FaqSection, App, PrivacyApp.
  - 10 obsolete coming-soon cases were removed.
- Suite: before, 102 tests in 8 files (4 failing on the removed coming-soon page), about 0.9 s.
  After, 229 tests in 17 files, all passing, about 1.5 s (Vitest wall time, local).
- The component tests are needed for wiring that a data test cannot show:
  - ARIA state, focus return and event handling in the header;
  - reactive `src`/`alt`/`href` switching with theme and language;
  - the locale watcher in `App.vue`;
  - anchor targets across components.

  They mount single components wherever possible. `App.vue` and `PrivacyApp.vue` are mounted
  whole only for the page-level checks.
- The manual browser checks were needed only for what jsdom cannot do: real language detection,
  persistence across reloads, network origins and rendered contrast.
