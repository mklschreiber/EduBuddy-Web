---
type: Architecture Concept
title: EDU-81 — Landing page V2
description: The coming-soon page becomes the bilingual (German/English) landing page of design EDU-81-1 — glass panels over a fixed forest, light/dark switch (system default, choice kept in localStorage), language toggle, theme-aware placeholder screenshots rendered from the design as WebP, the official localized App Store badge, self-hosted Lexend/Noto Sans, copy checked against the shared architecture; the privacy page moves to the new tokens, header and footer.
tags: [EDU-81, components, data, styles, tests, i18n, theme, assets, privacy]
timestamp: 2026-12-15T16:00:00+01:00
status: draft
---

## Story

As a parent visiting eulino.app, I want the placeholder ("coming soon") landing page replaced by
the new design, so that I get a good impression of the app.

Jira: EDU-81 — https://mklschreiber.atlassian.net/browse/EDU-81

Acceptance criteria:

1. The new design is implemented.
2. A toggle switches between light and dark mode.
3. Placeholder screenshots of the app, like in the concept.
4. The "Download for iOS" / Google Play tiles are replaced by the official "Download on the App
   Store" badge.

User decisions (binding): the page offers **German and English** with a language switch (the
design has German texts only; the English texts are written in this concept); light/dark toggle
as in the design.

Design: [docs/design/EDU-81-1/README.md](../design/EDU-81-1/README.md) — source of every value:
`screens/Landing.dc.html`, `screens/Landing-Mobile.dc.html`, `screens/Screen-*.dc.html`,
`ds/edubuddy/tokens.json`. The PNGs are for layout comparison only. The design-tool runtime is
**not** shipped; the boards are translated into Vue components.

Builds on: [EDU-45 privacy notice page](EDU-45-privacy-notice-page.md) (multi-page entry, footer
link, privacy copy), [EDU-68](EDU-68-privacy-apple-transcript-backups.md) (current privacy copy),
[stack.md](stack.md).

## Architecture Decisions

### D1 — One page, Vue components, no new framework

- `index.html` → `src/main.ts` → `App.vue` stays the entry; `privacy/index.html` stays the
  second entry (EDU-45). No router, no Pinia, no i18n library: two small composables with
  module-level state (D3, D4) are enough for two global settings, and the copy is a typed data
  module as for the privacy page.
- Every design section becomes one presentational component that reads its copy from the data
  module for the current locale (component list: "Affected Components").
- Design values are taken 1:1 from `Landing.dc.html` (class names in the design → CSS in the
  component; breakpoints 1160 / 700 / 600 / 420 px; see the design README "Key values").

### D2 — Design tokens in `main.css`, light and dark on `:root[data-theme]`

- `main.css` is rewritten: `:root` holds the **light** tokens of `tokens.json` / the `.eu` block
  of `Landing.dc.html` (M3 colours with full names: `--primary`, `--on-primary`,
  `--primary-container`, `--on-primary-container`, `--secondary-container`,
  `--on-secondary-container`, `--tertiary`, `--tertiary-container`, `--on-tertiary-container`,
  `--surface`, `--on-surface`, `--on-surface-variant`, `--outline`, `--outline-variant`,
  `--surface-container-lowest|low|(base)|high|highest`, `--inverse-surface`; scene
  `--scene-sky-1|2|3`, `--scene-ray`, `--scene-tree-far|mid`, `--scene-bush-1|2`,
  `--scene-grass-1|2`, `--scene-leaf-a|b|c`, `--scene-bark`, `--scene-wood`; `--sky` gradient;
  `--elevation-1`, `--elevation-3`; glass `--glass`, `--glass-strong`, `--glass-border`,
  `--glass-shadow`; `--emph: cubic-bezier(.2,0,0,1)`; fonts `--font-brand`, `--font-plain`;
  radii `--radius-full: 9999px` and the design's 8/12/20/24/28 px).
- `:root[data-theme='dark']` overrides with the `.eu.dark` values (colours) and the dark glass
  values. The design's `.eu` → `:root`, `.eu.dark` → `:root[data-theme='dark']`.
- Without `data-theme` (before `main.ts` ran) the light tokens apply; `<meta name="color-scheme"
  content="light dark">` makes the empty canvas follow the system until then. No inline script in
  the HTML (a short flash of the light canvas is possible only when a stored "dark" choice differs
  from a light system setting — accepted).
- Type utility classes of the design (`.t-display`, `.t-hl`, `.t-tl`, `.t-tm`, `.t-bll`,
  `.t-bl`, `.t-bm`, `.t-lm`, `.muted`, `.eyebrow`), `.wrap`, `.btn` (`.filled`, `.outlined`),
  `.glass` (the shared glass panel rule of the design: background, `backdrop-filter: blur(24px)
  saturate(1.7)` with `-webkit-` prefix, 1 px border, shadow) and the focus rule (`outline: 3px
  solid var(--primary); outline-offset: 2px`) are global in `main.css`. Fallback:
  `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` → glass
  panels use `--glass-strong`.
- The global `prefers-reduced-motion: reduce` rule stays.
- The old dark-only variables (`--color-bg`, `--color-text`, `--gradient-*`, …) are removed; the
  privacy components move to the new tokens (D9).

### D3 — Theme: system default, choice persisted, `useTheme`

- Initial theme: stored choice (`localStorage['eulino.theme']` is `light` or `dark`) →
  otherwise `prefers-color-scheme: dark` → otherwise `light`. (The design's board property
  `theme` defaults to light and is not persisted; a website should follow the system like the app
  does since EDU-79, and keep an explicit choice.)
- The choice is **written only when the user toggles** (not on first visit). While nothing is
  stored, the page follows live changes of the system setting (`matchMedia(...).addEventListener
  ('change', …)`); after a toggle it no longer does.
- Applying a theme sets `document.documentElement.dataset.theme`, `style.colorScheme` and the
  `content` of `<meta name="theme-color">` (light `#cdeff0`, dark `#0b1f26` — `scene-sky-1`).
- Storage access is wrapped in `try/catch` (blocked storage, private mode): failures are ignored,
  the toggle still works for the visit.
- The switch is the design's Material 3 switch (D8), on both pages.

### D4 — Language: German and English, client-side toggle, `useLocale`

- Locales `de` and `en`. Initial locale: stored choice (`localStorage['eulino.lang']`) →
  otherwise the first entry of `navigator.languages` (fallback `navigator.language`) whose
  primary subtag is `de` or `en` → otherwise `en`.
- Written only when the user switches. Applying sets `document.documentElement.lang`.
  `App.vue` additionally sets `document.title` and `<meta name="description">` from
  `landingCopy[locale].meta` (crawlers read the static HTML, D10).
- **Toggle UI** (not in the design): one compact button in the nav before the theme switch.
  Visible text is the code of the *other* language (`EN` while German is shown, `DE` while English
  is shown); `aria-label` and `title` are that language's own name (`English` / `Deutsch`) with
  `lang` set to it (`lang="en"` / `lang="de"`), so a screen reader announces it in the target
  language. Style: height 32 px, min-width 40 px, padding 0 10 px, radius full, `box-shadow: inset
  0 0 0 1px var(--outline)`, text `--on-surface`, font Noto Sans 500 12/16, letter spacing .5 px;
  state layer as `.btn` (hover .08, pressed .10); touch area enlarged to ≥ 48 × 48 with the
  design switch's `::before { inset: -8px -4px }` trick. Focus as global.
- Anchors stay the same in both languages (`#so-gehts`, `#eulenkind`, `#eltern`, `#faq`,
  `#download`), so links and the menu work regardless of locale.
- No URL parameter, no separate `/en/` page, no `hreflang` alternates (no second URL exists).
- The privacy page keeps its two articles (EDU-45) and gets **no** language toggle; its header and
  footer labels follow the same locale (stored or detected).

### D5 — Copy: typed data modules, verified against the shared architecture

- `src/data/landing.ts` — `landingCopy: Record<Locale, LandingCopy>` (all page copy, alt texts,
  aria labels of the landing sections).
- `src/data/site.ts` — `siteCopy: Record<Locale, SiteCopy>` (header, menu, switches, footer; used
  by both pages).
- `src/data/content.ts` — language-independent constants and asset helpers only (`hero`,
  `highlights` and the `Highlight` type are removed).
- German uses the "du" form (as the privacy page). "EduBuddy" never appears. Every factual
  statement was checked against `docs/shared/` (section "Copy" lists every change against the
  design with its reason). The exact texts are in section "Copy" and are binding.

### D6 — Placeholder screenshots: WebP renders of the design screens, light and dark

- The page shows three app screens: **start** (hero), **lesson** (hero and lesson feature),
  **lesson-picture** (lesson feature). `Screen-Frage` (quick question) is **not used** (D11).
- Each is rendered from the design in both themes and committed as WebP:
  `app/public/screens/{start,lesson,lesson-picture}-{light,dark}.webp`, **580 × 1256 px**
  (2 × the largest display width 390 × .74 ≈ 289 CSS px), quality 80 — about 20–28 KB each,
  ≈ 140 KB for all six; a visitor loads only the three of the active theme (the other set only
  after toggling).
- The image follows the theme: `PhoneFrame` binds `src` to `screenUrl(id, theme)`. Hero images
  `loading="eager"` with `fetchpriority="high"` on the first; feature images `loading="lazy"`;
  all `decoding="async"`, `width="580" height="1256"`, CSS size `calc(390px * var(--s))` ×
  `calc(844px * var(--s))`, `object-fit: cover`.
- Adjustments in the render (so the placeholder shows only what the app does, D11): the quick
  question sign and its lower ropes are hidden in **start**; the picture pins, their labels and
  the full-screen button are hidden and Elly's bubble ends after "So sieht ein Vulkan von innen
  aus." in **lesson-picture**. **lesson** is unchanged. The texts inside the screenshots stay
  German on the English page (placeholder; open point O6).
- How to produce them: section "Asset production". The PNGs in `docs/design/EDU-81-1/screens/`
  are not used (light only, start screen in every frame).

### D7 — Official App Store badge, localized, one URL constant

- Source: Apple's official badge service (App Store Marketing Tools), black badge, SVG:
  - `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/de-de`
    → `app/public/badges/app-store-de.svg` ("Laden im App Store"; SHA-256
    `4f2967e1f642dd16eec36ac4022f07b7a881cab6301a13be3a4ccfcd3206a614` as of 2026-12-15)
  - `…/black/en-us` → `app/public/badges/app-store-en.svg` ("Download on the App Store";
    SHA-256 `a26fc5b38380272c92e9019a2eb8b45542a66814b3e2b203772db8904b9fb99f`)
  Both are `viewBox="0 0 119.66407 40"`, contain no scripts or links, and have their own grey
  `#a6a6a6` outline, so the **black badge is used in both themes**. Files are committed
  unmodified (no recolouring, no cropping, no re-export).
- Apple's rules applied: official artwork only; the badge language matches the page language;
  not modified, not animated, not combined with other graphics; displayed **48 px high** (Apple's
  on-screen minimum is 40 px), width auto (≈ 144 px); clear space of at least ¼ of its height
  (12 px) on every side; it links only to Eulino's App Store product page; no hover state layer on
  the badge (focus outline only).
- Markup: `<a :href="APP_STORE_URL" target="_blank" rel="noopener noreferrer">` around
  `<img :src="appStoreBadgeUrl(locale)" :alt="copy.download.badgeAlt" width="144" height="48">`
  (alt = the badge text, "Laden im App Store" / "Download on the App Store").
- `APP_STORE_URL` is **one constant** in `src/data/content.ts`:
  `'https://apps.apple.com/app/id6843583268'` (Apple ID 6843583268, from the user's App Store
  Connect — O1 resolved). A unit test enforces the format `https://apps.apple.com/app/id<digits>`
  (optionally with country and slug, `https://apps.apple.com/<cc>/app/<slug>/id<digits>`).
- Google Play is mentioned only as text ("coming soon", confirmed by the user — O3); no Google
  Play badge (no listing yet).

### D8 — Header, switch, mobile menu, accessibility

- `SiteHeader` is `position: sticky; top: 0; z-index: 100; padding-top: 12px` (design
  `.eu>header`), content `.wrap`, a glass nav pill 64 px high, radius full, padding 0 10 px 0
  20 px (< 600 px: 0 8 0 16).
- Brand (`AppLogo`): `favicon.svg` from `public/` (not the design's base64 PNG), 40 × 40,
  radius 22 %, shadow `0 1px 3px rgba(0,0,0,.25)`; name "Eulino" Lexend 500 22/28, colour
  `--on-surface`. On the landing page it links to `#top` (`aria-label` "Eulino, zum Seitenanfang"
  / "Eulino, back to top"); on the privacy page to `BASE_URL` (`aria-label` "Eulino, zur
  Startseite" / "Eulino, home page"). Below 360 px viewport the name is visually hidden
  (`.visually-hidden` pattern), the icon and accessible name stay, so the nav fits at 320 px.
- Prop `variant: 'landing' | 'page'`. `landing`: nav links (≥ 1160 px), language toggle, theme
  switch, menu button (< 1160 px) and menu panel. `page` (privacy): brand and theme switch only
  (no nav links, no menu, no language toggle — D4).
- Nav links: `<nav aria-label>` "Hauptnavigation" / "Main navigation"; items as design
  `.nav-links a`.
- Theme switch `ThemeSwitch.vue`: `<button type="button" role="switch" :aria-checked="theme ===
  'dark'">` with `aria-label` "Dunkelmodus" / "Dark mode" and `title` "Hell / Dunkel" / "Light /
  Dark"; 56 × 32, 2 px border; values and transitions exactly as design `.sw`, `.sw-h`, sun/moon
  icons (`aria-hidden`), focus `outline-offset: 3px`.
- Menu (< 1160 px): button 48 × 48, `aria-label` "Menü" / "Menu", `aria-expanded`,
  `aria-controls="site-menu"`, icon hamburger ↔ close. Panel `<nav id="site-menu" aria-label=
  "Menü" / "Menu">` as design `.menu-pan` (strong glass `rgba(255,255,255,.72)` /
  `rgba(20,30,29,.72)`), links: the four nav links plus "App laden" / "Get the app" → `#download`.
  Closes on link click, on `Escape` (focus returns to the menu button) and when the viewport
  reaches 1160 px (CSS hides it; state reset via `matchMedia('(min-width: 1160px)')` change). No
  focus trap (not modal).
- Sections get `scroll-margin-top: 88px` (12 + 64 + 12) so anchors are not hidden by the sticky
  header.
- Exactly one `h1` (hero title); section titles `h2`; cards/steps/characters `h3`; FAQ uses native
  `<details>`/`<summary>` (first item `open`), chevron `aria-hidden`, rotation 300 ms `--emph`.
- Decorative SVGs (`ForestBackground`, icons) are `aria-hidden="true"`; the egg illustration is
  `role="img"` with the localized label; screenshots have localized `alt` texts; preview groups
  `role="group"` with a localized `aria-label`.
- Contrast: the token pairs used for text are M3 pairs (≥ 4.5 : 1 on their containers in both
  themes). Text on glass over the forest is checked manually in both themes at 1440 / 390 px
  (tester, manual check); if a glass panel over the darkest bush row falls below 4.5 : 1 for
  `--on-surface-variant` body text, the developer raises that panel to `--glass-strong` and records
  it in the log.
- Reduced motion: the global rule disables transitions (switch, FAQ chevron, state layers).

### D9 — Privacy page: new tokens, shared header/footer, unchanged content

- `PrivacyApp.vue` keeps its structure (h1, language anchor links, two articles). Background:
  `--surface` (no forest; long text reads better on a plain surface). Header `variant="page"`,
  the new footer.
- CSS mapping in `PrivacyApp.vue` / `PrivacyNotice.vue`: `--color-text` → `--on-surface`;
  `--color-text-muted`, `--color-text-subtle` → `--on-surface-variant`; `--color-border` →
  `--outline-variant`; `--color-surface` → `--surface-container-low`; `--color-surface-hover` →
  `--surface-container`; link colour `--color-brand-light` → `--primary`; `--radius-pill` →
  `--radius-full`; `--radius-lg` → `24px`. h1 font `--font-brand` 400 (design `.t-display`
  sizes), h2/h3 `--font-brand`.
- `privacy/index.html`: `color-scheme` → `light dark`, `theme-color` `#cdeff0`; everything else
  unchanged. `/privacy` and `/privacy/` keep working (no build change).
- **Privacy copy changes** (the website now uses self-hosted fonts and local storage; the
  "keep the notice true" rule of [stack.md](stack.md) "Privacy Notice"): in section `website`
  of both languages replace the second item and add a third; set `PRIVACY_LAST_UPDATED` to
  `2026-12-15` and both `updated` strings ("Last updated: 15 December 2026", "Stand:
  15. Dezember 2026") — if the release date differs, use the release date in all three places.
  - EN item 2: "The website uses no cookies, no analytics and no tracking, loads nothing from
    other servers and has no forms. Its fonts (Lexend and Noto Sans) are delivered by this website
    itself."
  - EN new item 3: "If you choose a language or switch between light and dark mode, the website
    stores this choice in your browser's local storage (`eulino.lang`, `eulino.theme`), so that it
    stays the same on your next visit. The choice never leaves your browser; you can delete it in
    your browser settings. This storage is strictly necessary for the function you asked for
    (Section 25(2) no. 2 TDDDG), so no consent is needed."
  - DE item 2: "Die Website verwendet keine Cookies, keine Analyse und kein Tracking, lädt nichts
    von anderen Servern und hat keine Formulare. Ihre Schriftarten (Lexend und Noto Sans) liefert
    sie selbst aus."
  - DE new item 3: "Wenn du eine Sprache wählst oder zwischen hellem und dunklem Modus wechselst,
    speichert die Website diese Wahl im lokalen Speicher deines Browsers (`eulino.lang`,
    `eulino.theme`), damit sie beim nächsten Besuch gleich bleibt. Die Wahl verlässt deinen
    Browser nie; du kannst sie in den Einstellungen deines Browsers löschen. Diese Speicherung ist
    für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), deshalb
    ist keine Einwilligung nötig."
  The `in-short` sentence "This website uses no cookies." / "Diese Website verwendet keine
  Cookies." stays true and unchanged. The backticked key names are written as plain text in the
  data (no Markdown in `privacy.ts`).

### D10 — Static HTML: German default, bilingual fallback

- `app/index.html`: `<html lang="de">`; `<title>Eulino – Lernen mit Elly</title>`; description,
  `og:title`, `og:description` in German (the `de` meta texts); `og:locale` `de_DE`,
  `og:locale:alternate` `en_US`; `theme-color` `#cdeff0`; `color-scheme` `light dark`; favicon
  unchanged; `<noscript>` with one German and one English sentence (`lang` on each `<p>`). German
  is the static default because the design and the first market are German; the runtime switches
  `lang`, title and description (D4).
- No Open Graph image (not in scope).

### D11 — Content rules: only documented features; platform names allowed (profile updated)

- **Quick question** ("Schnelle Frage"): not built — out of scope of the shared main screen
  (`docs/shared/main-screen.md`, EDU-72: "the quick question … the left sign, the quick FAB, its
  flow"). The design's feature row "Schnelle Frage", its screenshot and every mention are removed;
  the start screenshot hides the second sign.
- **Picture pins, fact cards, full-screen button**: also out of scope there; not mentioned, hidden
  in the screenshot. Pictures themselves are real (`show_picture`, up to 3 per lesson,
  `docs/shared/lesson-runtime.md` "Pictures").
- **Platforms and stores:** the profile rule "page copy names no single platform or store" is
  replaced (ticket AC 4 wins): the home page names the App Store (badge, FAQ, download) and
  Google Play only as "coming soon", and the Apple devices **iPhone and iPad** (the Mac version is
  not offered — user decision O2; the privacy page keeps naming the Mac because it describes the
  app's data flows on every platform it is built for). Updated in [docs/ai-project.md](../ai-project.md) `## Project`.
- **Footer** (design order): Impressum → `IMPRINT_URL` (new tab), Datenschutz → `PRIVACY_URL`
  (same tab), Kontakt → `CONTACT_URL` (`mailto:info@michaelschreiber.net`). The copyright line
  "© {current year} michael**schreiber.**net" links `DEVELOPER_URL` (new tab) and replaces the
  former "Developer" link. This replaces the EDU-45 footer order (Privacy, Imprint, Developer).

### D12 — Fonts self-hosted via Fontsource

- Lexend and Noto Sans, weights 400 and 500, **latin subset only** (covers German umlauts, ß and
  „ “ –), from the npm packages `@fontsource/lexend` and `@fontsource/noto-sans` (`^5.3.1`, OFL
  1.1) as runtime `dependencies`. Vite bundles the woff2 files into `dist/assets/`; nothing is
  loaded from Google (Google Fonts from Google's servers is not allowed — GDPR, LG München I
  2022). `font-display: swap` (Fontsource default).
- Imported once in `src/assets/styles/fonts.css`:
  `@import '@fontsource/lexend/latin-400.css'; @import '@fontsource/lexend/latin-500.css';
  @import '@fontsource/noto-sans/latin-400.css'; @import '@fontsource/noto-sans/latin-500.css';`
  — imported by `main.ts` and `privacy-main.ts` before `main.css`.
- `--font-brand: 'Lexend', 'Google Sans', system-ui, sans-serif`; `--font-plain: 'Noto Sans',
  Roboto, system-ui, sans-serif` (design values).

### D13 — Removed and kept

- Removed: `ComingSoonHero.vue`, `__tests__/ComingSoonHero.spec.ts`, `types/content.ts`
  (`Highlight`), `hero`/`highlights` in `content.ts`.
- Kept: `public/favicon.svg` (brand icon in header/footer), `public/elly.svg` (brand asset, no
  longer shown on the page; kept as the repository's Elly source — `content.spec.ts` may keep
  checking it).
- Version: minor bump to **0.3.0** (`npm version minor --no-git-tag-version` in `app/`).

## Affected Components

### Created

| File | Purpose |
|---|---|
| `app/src/types/i18n.ts` | `Locale`, `Theme` |
| `app/src/types/landing.ts` | `LandingCopy`, `SiteCopy` and their parts ("Interfaces") |
| `app/src/data/landing.ts` | `landingCopy` (DE/EN, section "Copy") |
| `app/src/data/site.ts` | `siteCopy` (DE/EN: header, menu, switches, footer) |
| `app/src/utils/preferences.ts` | `readPreference`, `writePreference` (localStorage, try/catch) |
| `app/src/composables/useTheme.ts` | D3 |
| `app/src/composables/useLocale.ts` | D4 |
| `app/src/assets/styles/fonts.css` | D12 |
| `app/src/components/ForestBackground.vue` | fixed forest (`.bg` of the design: rays, `svg.bgt` with patterns `xf`, `xm`, `xd`, `xb`, `xc`, `xg` copied verbatim, fireflies/stars `::after` in dark, rays hidden in dark), `aria-hidden` |
| `app/src/components/ThemeSwitch.vue` | M3 switch (D8) |
| `app/src/components/LanguageToggle.vue` | D4 |
| `app/src/components/SectionHead.vue` | glass section head (eyebrow, `h2`, optional lead); props `eyebrow`, `title`, `lead?` |
| `app/src/components/PhoneFrame.vue` | phone frame with a theme-aware screenshot; props `screen: ScreenId`, `alt`, `scale: 'hero' \| 'sm' \| 'm'`, `loading` |
| `app/src/components/HeroSection.vue` | hero (h1, lead, two buttons, tags, two phones `start` + `lesson`) |
| `app/src/components/StepsSection.vue` | `#so-gehts` |
| `app/src/components/LessonFeature.vue` | lesson feature row (phones `lesson` + `lesson-picture`) |
| `app/src/components/OwlKidSection.vue` | `#eulenkind` incl. the egg SVG of the design inline (colours via tokens, dark rules of the design) and four characters |
| `app/src/components/ParentsSection.vue` | `#eltern` (three cards; privacy card with a link to `PRIVACY_URL`) |
| `app/src/components/FaqSection.vue` | `#faq` |
| `app/src/components/DownloadSection.vue` | `#download` (title, text, App Store badge) |
| `app/public/screens/start-light.webp`, `start-dark.webp`, `lesson-light.webp`, `lesson-dark.webp`, `lesson-picture-light.webp`, `lesson-picture-dark.webp` | D6 |
| `app/public/badges/app-store-de.svg`, `app-store-en.svg` | D7 |

### Changed

| File | Change |
|---|---|
| `app/package.json`, `app/package-lock.json` | `@fontsource/lexend`, `@fontsource/noto-sans` (`^5.3.1`) in `dependencies`; version 0.3.0 |
| `app/index.html` | D10 |
| `app/privacy/index.html` | `color-scheme`, `theme-color` (D9) |
| `app/src/main.ts`, `app/src/privacy-main.ts` | import `fonts.css` then `main.css`; `initTheme()`, `initLocale()` before `mount` |
| `app/src/App.vue` | `ForestBackground`, `SiteHeader variant="landing"`, `<main id="top">` with the sections in design order (Hero, Steps, LessonFeature, OwlKid, Parents, FAQ, Download), `SiteFooter`; watcher on locale → `document.title`, meta description |
| `app/src/PrivacyApp.vue`, `app/src/components/PrivacyNotice.vue` | tokens (D9), header variant |
| `app/src/components/SiteHeader.vue` | rewritten (D8) |
| `app/src/components/SiteFooter.vue` | rewritten: glass footer as design `.foot-bg .foot` (padding 56 px 0 72 px outside; panel 28 × 32 px, radius 28; < 600 px padding 24), brand + tagline, `<nav aria-label>` "Rechtliches" / "Legal" with Impressum/Datenschutz/Kontakt (D11), copyright line |
| `app/src/components/AppLogo.vue` | design brand (D8); `size` default 40; name in `<span class="app-logo__name">` |
| `app/src/data/content.ts` | constants and helpers ("Interfaces"); `hero`, `highlights` removed |
| `app/src/data/privacy.ts` | D9 copy and date; `CONTROLLER.email` uses `CONTACT_EMAIL` from `content.ts` |
| `app/src/assets/styles/main.css` | D2 |
| tests in `app/src/__tests__/` | see "Tests" |

### Removed

`app/src/components/ComingSoonHero.vue`, `app/src/types/content.ts`,
`app/src/__tests__/ComingSoonHero.spec.ts`.

## Data Flow

```
main.ts
  initTheme()  ── readPreference('eulino.theme') ─┐
                  matchMedia(prefers dark) ───────┴→ theme ref → <html data-theme>, colorScheme, meta theme-color
  initLocale() ── readPreference('eulino.lang') ─┐
                  navigator.languages ───────────┴→ locale ref → <html lang>
  mount(App)
    App.vue ── watch(locale) → document.title, meta description (landingCopy[locale].meta)
      SiteHeader ── siteCopy[locale]; ThemeSwitch → toggleTheme() → writePreference + apply
                                       LanguageToggle → setLocale(other) → writePreference + apply
      Sections ── landingCopy[locale]; PhoneFrame src = screenUrl(id, theme)
      DownloadSection ── appStoreBadgeUrl(locale), APP_STORE_URL
      SiteFooter ── siteCopy[locale]; IMPRINT_URL, PRIVACY_URL, CONTACT_URL, DEVELOPER_URL

privacy-main.ts ── same init → PrivacyApp (header variant 'page', footer in locale; both articles)
```

## Interfaces

```ts
// src/types/i18n.ts
export type Locale = 'de' | 'en'
export type Theme = 'light' | 'dark'

// src/types/landing.ts
import type { Locale } from './i18n'

export type ScreenId = 'start' | 'lesson' | 'lesson-picture'
export type SectionAnchor = 'so-gehts' | 'eulenkind' | 'eltern' | 'faq' | 'download'

export interface NavLink { anchor: SectionAnchor; label: string }

export interface SiteCopy {
  /** The language's own name, e.g. "Deutsch" — used as label of the toggle that switches TO it. */
  languageName: string
  /** Two-letter code shown on the toggle that switches TO it, e.g. "DE". */
  languageCode: string
  nav: {
    label: string            // aria-label of the nav links
    links: readonly NavLink[] // so-gehts, eulenkind, eltern, faq
    download: NavLink         // menu only: download
    brandTop: string          // aria-label of the brand on the landing page
    brandHome: string         // aria-label of the brand on other pages
    menu: string              // menu button and panel label
  }
  theme: { label: string; title: string }
  footer: { tagline: string; label: string; imprint: string; privacy: string; contact: string }
}

export interface LandingCopy {
  meta: { title: string; description: string }
  hero: {
    title: string
    lead: string
    primaryCta: string        // → #download
    secondaryCta: string      // → #so-gehts
    tagsLabel: string
    tags: readonly { id: 'voice' | 'pictures' | 'owl-kid'; label: string }[]
    previewLabel: string
  }
  screens: Record<ScreenId, string> // alt texts
  steps: {
    eyebrow: string; title: string; lead: string
    items: readonly { id: 'sign' | 'talk' | 'grow'; title: string; text: string }[]
  }
  lesson: { eyebrow: string; title: string; text: string; checks: readonly string[]; previewLabel: string }
  owlKid: {
    eyebrow: string; title: string; text: string; eggLabel: string; namesLabel: string
    characters: readonly { key: 'lotta' | 'ronja' | 'fini' | 'mina'; name: string; text: string }[]
  }
  parents: {
    eyebrow: string; title: string; lead: string
    cards: readonly { id: 'age' | 'key' | 'privacy'; title: string; text: string }[]
    privacyLink: string
  }
  faq: { eyebrow: string; title: string; items: readonly { id: string; question: string; answer: string }[] }
  download: { title: string; text: string; badgeAlt: string }
}

export type LandingCopyByLocale = Record<Locale, LandingCopy>
```

```ts
// src/data/content.ts (complete list of exports)
export const APP_NAME = 'Eulino'
export const MASCOT_NAME = 'Elly'
export const DEVELOPER_NAME = 'Michael Schreiber'
export const DEVELOPER_URL = 'https://www.michaelschreiber.net'
export const IMPRINT_URL = 'https://www.michaelschreiber.net/#/imprint'
export const PRIVACY_URL = `${import.meta.env.BASE_URL}privacy/`
export const CONTACT_EMAIL = 'info@michaelschreiber.net'
export const CONTACT_URL = `mailto:${CONTACT_EMAIL}`
/** Eulino's App Store product page (Apple ID 6843583268, user decision EDU-81 O1). */
export const APP_STORE_URL = 'https://apps.apple.com/app/id6843583268'
export const screenUrl = (id: ScreenId, theme: Theme): string =>
  `${import.meta.env.BASE_URL}screens/${id}-${theme}.webp`
export const appStoreBadgeUrl = (locale: Locale): string =>
  `${import.meta.env.BASE_URL}badges/app-store-${locale}.svg`

// src/utils/preferences.ts
export type PreferenceKey = 'eulino.theme' | 'eulino.lang'
export function readPreference(key: PreferenceKey): string | null   // null on any error
export function writePreference(key: PreferenceKey, value: string): void // ignores errors

// src/composables/useTheme.ts
export function resolveInitialTheme(stored: string | null, prefersDark: boolean): Theme
export function initTheme(): void          // resolve, apply, subscribe to system changes while nothing is stored
export function setTheme(theme: Theme): void   // apply + persist
export function toggleTheme(): void
export function useTheme(): { theme: Readonly<Ref<Theme>>; toggleTheme: () => void }

// src/composables/useLocale.ts
export function resolveInitialLocale(stored: string | null, languages: readonly string[]): Locale
export function initLocale(): void
export function setLocale(locale: Locale): void   // apply (<html lang>) + persist
export function useLocale(): { locale: Readonly<Ref<Locale>>; setLocale: (l: Locale) => void }
```

- State is one module-level `ref` per composable (shared by all components). `initTheme` /
  `initLocale` are idempotent; both guard `typeof window.matchMedia === 'function'` (jsdom has
  none) and `navigator.languages` being empty.
- `resolveInitialLocale`: lower-cases each tag, takes the part before `-`; first `de` or `en`
  wins; stored values other than `de`/`en` are ignored. `resolveInitialTheme`: stored `light`/
  `dark` wins; anything else ignored.
- Component props: `SiteHeader` `{ variant: 'landing' | 'page' }`; `AppLogo` `{ size?: number }`;
  `PhoneFrame` `{ screen: ScreenId; alt: string; scale: 'hero' | 'sm' | 'm'; loading?: 'eager' |
  'lazy'; priority?: boolean; extraClass?: 'low' | 'second' }`; `SectionHead` `{ eyebrow: string;
  title: string; lead?: string }`. All other section components take no props (they read the
  composables and data).

## Copy

All texts are binding; German first, English second. Names (Eulino, Elly, Lotta, Ronja, Fini,
Mina) are never translated.

### Site (header, menu, footer — `site.ts`)

| Key | DE | EN |
|---|---|---|
| languageName / languageCode | Deutsch / DE | English / EN |
| nav.label | Hauptnavigation | Main navigation |
| nav.links | So funktioniert's · Eulenkind · Für Eltern · Fragen | How it works · Owl kid · For parents · FAQ |
| nav.download (menu) | App laden | Get the app |
| nav.brandTop / brandHome | Eulino, zum Seitenanfang / Eulino, zur Startseite | Eulino, back to top / Eulino, home page |
| nav.menu | Menü | Menu |
| theme.label / title | Dunkelmodus / Hell / Dunkel | Dark mode / Light / Dark |
| footer.tagline | Lernen mit Elly, der klugen Eule. | Learning with Elly, the clever owl. |
| footer.label | Rechtliches | Legal |
| footer links | Impressum · Datenschutz · Kontakt | Imprint · Privacy · Contact |

### Landing (`landing.ts`)

| Key | DE | EN |
|---|---|---|
| meta.title | Eulino – Lernen mit Elly | Eulino – Learning with Elly |
| meta.description | Eulino ist die Lern-App, in der Kinder mit Elly, der klugen Eule, sprechen, nachfragen und Neues entdecken. | Eulino is the learning app in which children talk with Elly, the clever owl, ask questions and discover new things. |
| hero.title | Lernen mit Elly. | Learning with Elly. |
| hero.lead | Eulino ist die Lern-App, in der Kinder mit Elly, der klugen Eule, sprechen, nachfragen und Neues entdecken. Ganz ohne Tippen, in ihrem eigenen Tempo. | Eulino is the learning app in which children talk with Elly, the clever owl, ask questions and discover new things. No typing, at their own pace. |
| hero.primaryCta / secondaryCta | App laden / So funktioniert's | Get the app / How it works |
| hero.tagsLabel | Das macht Eulino aus | What makes Eulino special |
| hero.tags | Sprechen statt tippen · Mit Bildern · Eigenes Eulenkind | Talk instead of type · With pictures · Your own owl kid |
| hero.previewLabel | Vorschau der App | Preview of the app |
| screens.start | Startbildschirm: Elly und das Eulenkind auf einem Ast im Wald, darunter der Wegweiser „Lerneinheit“ | Start screen: Elly and the owl kid on a branch in the forest, below them the “Lesson” sign |
| screens.lesson | Lerneinheit: Elly erklärt, das Eulenkind hört zu | Lesson: Elly explains, the owl kid listens |
| screens.lesson-picture | Lerneinheit mit Bild: Elly zeigt, wie ein Vulkan von innen aussieht | Lesson with a picture: Elly shows what a volcano looks like inside |
| steps.eyebrow / title | So funktioniert's / Antippen, zuhören, mitreden | How it works / Tap, listen, join in |
| steps.lead | Drei Schritte, und dein Kind lernt mit Elly. Keine Tastatur, keine langen Menüs. | Three steps, and your child learns with Elly. No keyboard, no long menus. |
| steps sign | Wegweiser antippen — Dein Kind tippt auf den Wegweiser „Lerneinheit“, und das Gespräch mit Elly beginnt. | Tap the sign — Your child taps the “Lesson” sign, and the conversation with Elly begins. |
| steps talk | Elly erklärt, ihr sprecht — Elly erzählt. Dein Kind hört zu, antwortet laut und fragt nach, wenn etwas unklar ist. | Elly explains, you talk — Elly tells. Your child listens, answers out loud and asks when something is unclear. |
| steps grow | Das Eulenkind wächst — Jede abgeschlossene Lerneinheit zählt: Aus dem Ei schlüpft ein Küken, das zur jungen Eule und schließlich zur Eule heranwächst. | The owl kid grows — Every finished lesson counts: a chick hatches from the egg and grows into a young owl and finally an owl. |
| lesson.eyebrow / title | Lerneinheit / Elly erklärt, dein Kind hört zu | Lesson / Elly explains, your child listens |
| lesson.text | In der Lerneinheit führt Elly durch ein Thema. Wenn es passt, zeigt sie ein Bild dazu. Dein Kind antwortet einfach mit der Stimme. | In a lesson, Elly guides your child through a topic. When it helps, she shows a picture. Your child simply answers by voice. |
| lesson.checks | Thema wählen, und Elly erklärt es Schritt für Schritt · Bilder zum Thema, wenn sie beim Verstehen helfen · Pausieren und weitermachen, wann immer es passt | Pick a topic, and Elly explains it step by step · Pictures on the topic when they help to understand · Pause and go on whenever it suits you |
| lesson.previewLabel | Vorschau der Lerneinheit | Preview of a lesson |
| owlKid.eyebrow / title | Eulenkind / Was schlüpft da wohl? | Owl kid / What will hatch? |
| owlKid.text | Bei der Einrichtung bekommt dein Kind ein Ei und sucht einen von vier Namen für seine Eule aus – der Name bestimmt, wie sie aussieht. Nach der ersten abgeschlossenen Lerneinheit schlüpft das Küken, und mit weiteren Lerneinheiten wächst es zur jungen Eule und zur Eule heran. | When Eulino is set up, your child gets an egg and picks one of four names for their owl – the name decides what it looks like. After the first finished lesson the chick hatches, and with more lessons it grows into a young owl and an owl. |
| owlKid.eggLabel | Ein Ei mit Rissen auf einem Ast | An egg with cracks on a branch |
| owlKid.namesLabel | Vier Namen zur Auswahl | Four names to choose from |
| lotta | Lotta, die Neugierige — Aufgeweckt, liebt Rätsel. Sie sucht immer schon das nächste Rätsel. | Lotta, the curious one — Bright, loves puzzles. She's always looking for the next puzzle. |
| ronja | Ronja, die Mutige — Abenteuerlustig, gibt nie auf. Klappt etwas nicht, probiert sie es gleich noch einmal. | Ronja, the brave one — Adventurous, never gives up. If something doesn't work, she tries again right away. |
| fini | Fini, die Freche — Schlau, macht gern Späße. Mit ihr gibt es beim Lernen viel zu lachen. | Fini, the cheeky one — Clever, loves a joke. With her, there's lots to laugh about while learning. |
| mina | Mina, die Bedachte — Ruhig, lernt ganz ohne Zeitdruck. Mit ihr lernt dein Kind ganz in Ruhe. | Mina, the thoughtful one — Calm, learns without any rush. With her, your child learns in peace and quiet. |
| parents.eyebrow / title | Für Eltern / Du behältst die Kontrolle | For parents / You stay in control |
| parents.lead | Eulino richtet sich nach deinem Kind und nach dir. | Eulino adapts to your child and to you. |
| card age | Alter einstellbar — Gedacht ist Eulino vor allem für Kinder von 6 bis 10 Jahren. Stell das Alter deines Kindes ein (4 bis 18 Jahre), damit Elly passend erklärt. Du kannst es jederzeit in den Einstellungen ändern. | Adjustable age — Eulino is made above all for children aged 6 to 10. Set your child's age (4 to 18) so that Elly explains in a way that fits. You can change it in the settings at any time. |
| card key | Dein eigener Schlüssel — Bei der Einrichtung legst du in Google AI Studio deinen eigenen Gemini API-Key an. Eulino nutzt nur diesen Schlüssel, und für ihn gelten Googles Bedingungen. | Your own key — During setup you create your own Gemini API key in Google AI Studio. Eulino only uses this key, and Google's terms for your key apply. |
| card privacy | Datenschutz — Während einer Lerneinheit wird die Stimme deines Kindes an die Gemini Live API von Google übertragen. Verlauf, API-Key und Einstellungen bleiben auf deinem Gerät. Keine Werbung, keine Nutzungsanalyse, kein Konto. | Privacy — During a lesson, your child's voice is streamed to Google's Gemini Live API. History, API key and settings stay on your device. No advertising, no analytics, no account. |
| parents.privacyLink | Datenschutzhinweis lesen | Read the privacy notice |
| faq.eyebrow / title | Fragen / Gut zu wissen | FAQ / Good to know |
| faq where (open) | Wo bekomme ich Eulino? — Eulino gibt es im App Store. Die Android-Version erscheint in Kürze bei Google Play. | Where can I get Eulino? — Eulino is available on the App Store. The Android version is coming soon to Google Play. |
| faq devices | Auf welchen Geräten läuft Eulino? — Eulino läuft auf iPhone und iPad. Die Android-Version folgt in Kürze. | Which devices does Eulino run on? — Eulino runs on iPhone and iPad. The Android version follows soon. |
| faq age | Für welches Alter ist Eulino gedacht? — Im Fokus von Eulino stehen Kinder von 6 bis 10 Jahren. Du richtest die App ein und nutzt sie gemeinsam mit deinem Kind. Bei der Einrichtung gibst du das Alter deines Kindes an – einstellbar von 4 bis 18 Jahren –, und Elly erklärt so, wie es zum Alter passt. | What age is Eulino for? — Eulino focuses on children aged 6 to 10. You set up the app and use it together with your child. During setup you enter your child's age – anything from 4 to 18 – and Elly explains in a way that fits that age. |
| faq cost | Was kostet Eulino? — Eulino selbst ist kostenlos. Eulino nutzt Gemini von Google über deinen eigenen API-Key, deshalb gelten Googles Bedingungen für deinen Schlüssel. Google AI Studio zeigt dir, ob dein Projekt das kostenlose oder ein bezahltes Kontingent nutzt. Im kostenlosen Kontingent darf Google die Daten nutzen, um seine Produkte zu verbessern; im Europäischen Wirtschaftsraum, in der Schweiz und im Vereinigten Königreich gelten die strengeren Regeln des bezahlten Kontingents. | What does Eulino cost? — Eulino itself is free. Eulino uses Google's Gemini with your own API key, so Google's terms for your key apply. Google AI Studio shows you whether your project is on the free tier or a paid tier. On the free tier, Google may use the data to improve its products; in the European Economic Area, Switzerland and the United Kingdom, the stricter rules of the paid tier apply. |
| download.title | Lade Eulino herunter | Download Eulino |
| download.text | Eulino gibt es im App Store. Die Android-Version folgt in Kürze. | Eulino is available on the App Store. The Android version follows soon. |
| download.badgeAlt | Laden im App Store | Download on the App Store |

FAQ ids: `where`, `devices`, `age`, `cost`. Character keys and card/step/tag ids map to the
design icons (lotta magnifier, ronja flag, fini smile, mina moon; age sliders, key key, privacy
shield; sign signpost, talk mic, grow egg; voice mic, pictures image, owl-kid egg).

### Copy changes against the design (with reasons)

| # | Design | Now | Reason (source) |
|---|---|---|---|
| C1 | Feature row "Schnelle Frage — Kurz gefragt, kurz geantwortet" with 2 checks and `Screen-Frage` | removed | Quick question not built; out of scope in `main-screen.md` (EDU-72) |
| C2 | Step 1: "Möchtest du ein neues Thema lernen oder brennt dir eine Frage auf der Zunge?" | "Dein Kind tippt auf den Wegweiser „Lerneinheit“, und das Gespräch mit Elly beginnt." | The sign "Lesson" is the only start control (`main-screen.md` "Sign Lesson"); no quick question; addresses the parent like the rest of the section |
| C3 | Step 3: "Mit jeder Lerneinheit wächst das eigene Eulenkind ein Stück weiter." | stages egg → chick → young owl → owl with finished lessons | Growth counts *completed* sessions with stage steps at 1/10/100, not a visible step per lesson (`owl-kid.md` "Growth") |
| C4 | Lesson text "…zeigt sie ein Bild oder weitere Informationen"; check "Bild oder Faktenkarte zum Mitdenken" | picture only | Fact card and video out of scope (`main-screen.md`); pictures documented (`lesson-runtime.md` "Pictures") |
| C5 | Check "Thema wählen und gemeinsam vorstellen" | "Thema wählen, und Elly erklärt es Schritt für Schritt" | Default flow: topic choice, then Elly presents chapter by chapter (`default-lesson-flow.md`) — the design phrase was unclear |
| C6 | Eulenkind text "…Bald schon schlüpft ein Küken, das mit jeder Lerneinheit wächst. Den Namen sucht sich dein Kind selbst aus." | egg in setup, one of four names decides the look, hatching after the first finished lesson, growth with more lessons | `owl-kid.md` (onboarding steps 3/4, "Characters", "Hatching screen", "Growth") |
| C7 | Character texts (e.g. Mina "Ruhig und einfühlsam", Ronja "Nach einem Fehlversuch geht sie weiter") | the shared names, descriptions and sayings of `owl-kid.md` "Name" (third person) | Shared texts are binding; "einfühlsam" is not a documented trait |
| C8 | Card key "…So behältst du Budget, Sicherheit und Datenschutz selbst in der Hand." | own key in Google AI Studio; Google's terms apply | Wording principle "the app only sends; Google decides" (`privacy-notice.md`), `api-key.md` (AI Studio) |
| C9 | Card privacy "Eulino verwendet keine personenbezogenen Daten." | voice to Gemini Live API; history/key/settings on the device; no ads/analytics/account; link to the notice | The claim is false: the child's voice goes to Google (`privacy-notice.md`, privacy page "In short") |
| C10 | Card age "Stell das Alter deines Kindes ein, damit Elly passend erklärt." | + focus 6–10, settable range "(4 bis 18 Jahre)", changeable in settings | Range and settings from `child-age.md`; the focus 6–10 is the user's product decision (O5) |
| C11 | FAQ where "…bereits im App Store für iOS verfügbar…" | "Eulino gibt es im App Store…" | The App Store version runs on iPhone and iPad, "iOS" is too narrow (O2) |
| C12 | FAQ devices "für Smartphones optimiert … iOS und Android … iPad oder Android-Tablet" | "läuft auf iPhone und iPad. Die Android-Version folgt in Kürze." | Offered Apple devices per the user (O2: no Mac version); layouts exist for iPad and foldables, so "optimised for smartphones" is wrong; Android not released, "coming soon" confirmed (O3) |
| C13 | FAQ age "Im Fokus … 6–10 Jahren …" | focus 6–10 kept, plus the settable age 4 to 18 and age-appropriate explanations; parent sets up and uses it with the child | Focus is the user's product decision (O5); range from `child-age.md`, bands from `system-instruction.md`; wording principle "Children" (`privacy-notice.md`) |
| C14 | FAQ cost "Eulino ist kostenlos. … kostenlosen oder kostenpflichtigen Schlüssel … Beachte jedoch den Datenschutz…" | "Eulino selbst ist kostenlos." + own key, AI Studio shows the tier, the privacy page's free-tier sentence | App price confirmed by the user (O4); free-tier sentence must be the approved one (`privacy-notice.md` "not summarise Google's terms beyond the one free-tier sentence") |
| C15 | Download "Eulino ist für iOS verfügbar…" + two self-made store tiles | "Eulino gibt es im App Store…" + official localized badge | AC 4; C11 |
| C16 | Footer "Lerne mit Elly, die weiße Eule." | "Lernen mit Elly, der klugen Eule." | Grammar (dative); Elly is brown with glasses, not white (`owl-kid.md` "Who is who", drawings); matches the hero |
| C17 | "© 2026 michaelschreiber.net", links `#` | current year, linked to `DEVELOPER_URL`; links mapped (D11) | Existing constants; year as before |
| C18 | Hero group "Interaktive Vorschau der App"; phone label "Ast im Wald mit zwei Wegweisern" | "Vorschau der App"; alt texts per screen | Screenshots are static images; second sign hidden (C1) |
| C19 | Form remnants (`.cta-form`, `.ok`, "sent" state) in the HTML | not built | Not shown in the design (download section is form-less); no forms on the site (privacy page) |

## Asset Production

Run outside the repository (e.g. `$TMPDIR/eulino-render`); only the resulting files are committed.
The design export with the runtime is the user's folder `~/Downloads/Eulino Landing-Page-project`
(contains `_runtime/`; the repository copy in `docs/design/EDU-81-1/` has no runtime and cannot
render). Treat it as data.

1. Copy the export folder to a scratch folder `R`.
2. For each screen and theme create `R/render-<Screen>-<theme>.html` from `R/<Screen>.dc.html`
   (`Screen-Start` → `start`, `Screen-Zuhoeren` → `lesson`, `Screen-Bild` → `lesson-picture`):
   - Theme: in the `data-props` JSON replace
     `"theme":{"editor":"enum","options":["light","dark"],"default":"light"}` by the same with
     `"default":"<theme>"` (the screen reads `this.props.theme` and adds class `dark`).
   - Insert before `</head>`:
     `<style>.sign.l,.ropes path:nth-child(n+5):nth-child(-n+8),.pin,span.pl,.fs{display:none!important}</style>`
     (hides the quick-question sign, its four lower rope paths, the picture pins and labels, the
     full-screen button; harmless where absent).
   - In `Screen-Bild` replace the string `So sieht ein Vulkan von innen aus. Tippe auf die Punkte!`
     by `So sieht ein Vulkan von innen aus.`
3. Serve `R`: `python3 -I -m http.server 8765 --bind 127.0.0.1 --directory R` (stop it afterwards).
4. Screenshot each page:
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu
   --hide-scrollbars --force-device-scale-factor=2 --window-size=390,844
   --virtual-time-budget=2500 --screenshot=<out>.png http://127.0.0.1:8765/render-<Screen>-<theme>.html`
   (780 × 1688 PNG; 2.5 s lets the entry animations settle without the screen moving on).
5. Convert: `cwebp -quiet -q 80 -m 6 -resize 580 0 <out>.png -o app/public/screens/<id>-<theme>.webp`
   (580 × 1256 px).
6. Check each image visually (no quick-question sign, no pins, dark set shows the night forest).

Badges: download the two SVGs (D7) with `curl` to `app/public/badges/`, check the SHA-256 (a
different hash is fine if Apple updated the artwork — then note it in the log), do not edit them.

## Tests

The tester owns the test concept; the expected changes are:

- **Remove** `ComingSoonHero.spec.ts`.
- **Rewrite** `App.spec.ts` (one h1 per locale, sections with the five anchor ids in order,
  header/main/footer, every `img` has `alt`, no "Schnelle Frage"/"quick question", `document.title`
  follows the locale), `SiteHeader.spec.ts` (both variants: links/menu only on `landing`, brand
  href `#top` vs `/`, menu `aria-expanded`/Escape/link click closes, switch present on both),
  `SiteFooter.spec.ts` (order Impressum/Datenschutz/Kontakt and EN labels, hrefs and targets,
  copyright year links `DEVELOPER_URL`), `content.spec.ts` (public files: favicon, six screens,
  two badges; `APP_STORE_URL` matches `^https://apps\.apple\.com/([a-z]{2}/)?app/([^/]+/)?id\d+$`;
  `screenUrl`/`appStoreBadgeUrl`).
- **Update** `entries.spec.ts`: `index.html` has `lang="de"`, a German title containing "Eulino",
  `og:locale` `de_DE`, `color-scheme` `light dark`, still no "EduBuddy"; `PrivacyApp.spec.ts` and
  `privacy.spec.ts` keep passing (date test derives from `PRIVACY_LAST_UPDATED`); add checks that
  the `website` section no longer says "no web fonts"/"keine Web-Fonts" and names local storage.
- **New**: `landing.spec.ts` / `site.spec.ts` (DE and EN have the same structure: equal array
  lengths and ids; no empty strings; no "EduBuddy"; no "Schnelle Frage", "quick question",
  "personenbezogen", "Faktenkarte", and no word `\bMac\b`; contains "6 bis 10" / "6 to 10" and "4 bis 18" / "4 to 18"; German contains "du"-form only), `useTheme.spec.ts`
  and `useLocale.spec.ts` (resolve functions as tables; init applies `data-theme`/`lang`; nothing
  stored on init; stored after toggle; storage that throws is tolerated), `ThemeSwitch.spec.ts`
  (`role="switch"`, `aria-checked` toggles, localized label), `LanguageToggle.spec.ts` (shows the
  other code, `lang`/`aria-label` of the target, switches copy), `PhoneFrame.spec.ts` (src follows
  theme, alt), `DownloadSection.spec.ts` (badge per locale, link to `APP_STORE_URL` in a new tab
  with `noopener`), `FaqSection.spec.ts` (four items, first open).
- **Manual**: layout at 1440, 1159, 699, 599, 390 and 320 px in both themes and both languages;
  contrast of text on glass (D8); fonts load from the own origin only (DevTools network: no
  third-party request); `/privacy` 301 → `/privacy/` after deploy; badge clear space and height.

## Shared Docs Changes

None. Built on: `docs/shared/app-identity.md` (name, icon, Elly), `owl-kid.md` (names, traits,
egg, hatching, growth), `child-age.md` (4–18), `system-instruction.md` (age bands),
`api-key.md` (own key, AI Studio), `privacy-notice.md` (wording principles, free-tier sentence),
`main-screen.md` (only the "Lesson" sign; quick question, pins, fact card, full screen out of
scope), `lesson-runtime.md` (pictures). Product and store facts (App Store URL, no Mac version,
Android coming soon, the app is free, age focus 6–10) are not part of the shared architecture;
they are user decisions for the web copy (O1–O5) and do not change `docs/shared`.

## Open Questions

Resolved by the user on 2026-12-15 (applied above):

- **O1 — resolved:** `APP_STORE_URL = 'https://apps.apple.com/app/id6843583268'` (Apple ID
  6843583268, from App Store Connect); matches the format test.
- **O2 — resolved:** there is no Mac version in the App Store; all landing copy names only iPhone
  and iPad (FAQ devices, profile rule).
- **O3 — resolved:** "Die Android-Version folgt in Kürze" / "The Android version follows soon" is
  confirmed; Google Play only as "coming soon".
- **O4 — resolved:** Eulino itself is free; `faq.cost` starts with "Eulino selbst ist kostenlos." /
  "Eulino itself is free.".
- **O5 — resolved:** the page names the focus on children aged 6 to 10 and that the age can be set
  from 4 to 18 (card age, FAQ age).

Notes (not blocking):

- **O6** — The placeholder screenshots show German app texts also on the English page; replace
  them with real store screenshots (EN and DE) in a follow-up story when available.
- **O7** — The privacy page gains the local-storage item with § 25 (2) no. 2 TDDDG; a legal check
  is recommended as for EDU-45.

For the developer: none open.
