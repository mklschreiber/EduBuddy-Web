---
type: Architecture Reference
title: Technology Stack and Tooling
description: Verified baseline for the Vue 3, TypeScript, and Vite landing page in app/.
tags: [stack, vue, typescript, vite, web]
timestamp: 2026-12-15T12:00:00+01:00
status: current
---

## Application

- The web application lives in `app/`.
- **Vue 3** with single-file components, the Composition API, and
  **TypeScript**.
- **Vite** provides development and production builds.
- The Vite alias `@` resolves to `app/src`.
- Vite's base URL is `VITE_BASE_URL` when set, otherwise `/`. Asset URLs in
  components are built from `import.meta.env.BASE_URL`.
- Two HTML entries (Vite multi-page build, `build.rollupOptions.input` in
  `vite.config.ts`): `index.html` (landing page, `src/main.ts` → `App.vue`) and
  `privacy/index.html` (privacy notice, `src/privacy-main.ts` → `PrivacyApp.vue`), built to
  `dist/index.html` and `dist/privacy/index.html`. GitHub Pages serves `/privacy` as a 301 to
  `/privacy/` ([EDU-45](EDU-45-privacy-notice-page.md)). New pages follow the same pattern; there
  is no router.
- Title, description and Open Graph tags are static in each entry HTML file; `index.html` is
  German (`lang="de"`) and the landing page switches `lang`, title and description at runtime
  ([EDU-81](EDU-81-landing-page-v2.md) D4, D10).

## Client Libraries

Runtime dependencies: Vue, `@fontsource/lexend` and `@fontsource/noto-sans` (`^5.3.1`, OFL 1.1;
latin subset, weights 400 and 500, imported in `src/assets/styles/fonts.css`; the woff2 files
are bundled into `dist/assets/`, nothing is loaded from Google — [EDU-81](EDU-81-landing-page-v2.md)
D12). There is no router, state library, i18n library, or UI component library.

- **Languages:** the landing page is German and English with a client-side toggle; copy in
  `src/data/landing.ts` and `src/data/site.ts` (header/footer, both pages), state in
  `src/composables/useLocale.ts`. The privacy notice shows both languages on one page
  (`src/data/privacy.ts`). Language-independent constants and asset URLs: `src/data/content.ts`.
- **Theme:** light and dark design tokens in `src/assets/styles/main.css` (`:root`,
  `:root[data-theme='dark']`), state in `src/composables/useTheme.ts` (initial: stored choice,
  else `prefers-color-scheme`).
- **Browser storage:** only `localStorage` keys `eulino.theme` and `eulino.lang`, written when
  the user toggles; described in the privacy notice (`website` section).
- No analytics, cookies, forms or external resources. Add libraries only through an
  approved concept and record them here.

## Privacy Notice

- `https://www.eulino.app/privacy` is the privacy notice of the Eulino apps
  (Android, iPhone/iPad/Mac) and of this website; the Android app links it
  (EDU-28). Copy: `src/data/privacy.ts`, date `PRIVACY_LAST_UPDATED`.
- The data inventory it was written from is
  [EDU-45](EDU-45-privacy-notice-page.md) D5 (verified against both app
  repositories).
- Rule (Android EDU-28 D8): any app story that adds or changes a data flow (new
  recipient, new stored data, new backup scope, new SDK) requires a follow-up
  story here (label `Web`) that updates `src/data/privacy.ts`, the date and D5.
  A website change that adds a cookie, form, analytics or external resource
  updates the `website` section in the same story.
- Crash reports are described for all platforms. Firebase Crashlytics in the
  Apple app is planned (EDU-45 D11, Apple story EDU-46); EDU-46 must
  verify the crash-report texts of the notice when it ships.
- The privacy page names platforms and stores where the data flows differ; since EDU-81
  the home page names the App Store, Google Play ("coming soon") and the Apple devices too
  (profile `docs/ai-project.md`).

## Brand Assets

- `public/favicon.svg` — the Eulino app icon (radial teal gradient plus
  Elly's head), built from the adaptive-icon layers in the app repository
  (`EduBuddy/docs/design/EDU-24-1/`), cropped to the safe zone.
- `public/elly.svg` — Elly's head without background (not shown on the page since EDU-81).
- `public/screens/{start,lesson,lesson-picture}-{light,dark}.webp` — placeholder app
  screenshots rendered from design EDU-81-1 (580 × 1256; production in
  [EDU-81](EDU-81-landing-page-v2.md) "Asset Production").
- `public/badges/app-store-{de,en}.svg` — Apple's official black App Store badges, unmodified
  ([EDU-81](EDU-81-landing-page-v2.md) D7).
- Colors and type follow the design-system tokens of design EDU-81-1
  (`docs/design/EDU-81-1/ds/edubuddy/tokens.json`), light and dark.

## Source Layout

Within `app/src`:

- `assets/styles` for CSS variables, global styles and the font imports;
- `composables` for shared state (`useTheme`, `useLocale`);
- `utils` for small helpers (`preferences.ts`, localStorage access);
- `components` for Vue components;
- `data` for typed page content;
- `types` for TypeScript interfaces; and
- `__tests__` for unit tests.

## Build, Test, and Lint

Run commands from `app/`. The CI and deploy workflows require these scripts
in `app/package.json`:

| Command | Configured action |
|---|---|
| `npm run build` | Runs `vue-tsc --build` and `vite build`. |
| `npm run test:unit` | Runs Vitest (`jsdom` environment). |
| `npm run lint` | Runs ESLint with `--fix` and a cache. |
| `npm run lint:check` | Runs ESLint without `--fix`; used by CI. |

## Continuous Integration

`.github/workflows/ci.yml` runs on pull requests to `main` with three
independent jobs (`lint`, `test`, `build`) on Node 20, each installing with
`npm ci` from `app/`.

## Deployment

GitHub Pages deployment is defined in `.github/workflows/deploy.yml`. On pushes
to `main` (and on manual dispatch), the workflow runs from `app/`, uses Node
20, installs with `npm ci`, builds with `npm run build`, and deploys
`app/dist`. The page is served from the custom domain
`https://www.eulino.app/` (configured in the repository Pages settings, DNS at
Cloudflare), so the deployment workflow supplies `VITE_BASE_URL=/`.
