# Eulino Landing Page — AI Project Profile

> Project-specific values for the shared ai-base workflow (`.ai-base/handbook.md`).
> On conflict, this file wins over the generic files.

## Project

Eulino Landing Page — bilingual (German/English) landing page for the app Eulino (voice-based
learning companion for children with the owl Elly), plus the privacy notice. Vue 3, TypeScript, Vite website; application in
`app/`; deployed to GitHub Pages from `app/dist` by `deploy.yml` on push to `main`
(custom domain `https://www.eulino.app/`, DNS at Cloudflare, `VITE_BASE_URL` is `/`).

- Keep changes compatible with that build path.
- Work from `app/` for all `npm` commands. The dev server is `npm run dev`.
- Stack details: `docs/architecture/stack.md`.
- **Naming:** "Eulino" is the marketing name and the only app name shown on the page.
  "EduBuddy" is the internal codename (app repository, package, Jira project `EDU`, this
  repository's name) and must not appear in page copy. The owl is still called Elly.
- **Platforms:** Eulino is offered in the App Store for iPhone and iPad (no Mac version in the
  store); the Android version follows soon. Since EDU-81 the home page may name platforms and stores: the official
  App Store badge (localized, unmodified, linked to `APP_STORE_URL`), Google Play only as "coming
  soon" until a listing exists. Store and availability statements must match the actual release
  status confirmed by the user. The privacy notice (`/privacy`, EDU-45) names platforms and
  stores where data flows differ.
- Brand assets come from the app repository (`EduBuddy`, `docs/design/EDU-24-1/`): the app
  icon layers are the source of `app/public/favicon.svg` and `app/public/elly.svg`.

## Jira

The landing page shares the Jira project `EDU` with the apps. The label tells the platforms
apart: `Web` (this repository), `Apple` (`EduBuddy-Apple`) and `Android` (`edubuddy`).

| Setting | Value |
|---|---|
| Site | `https://mklschreiber.atlassian.net` |
| Cloud ID | `8e9f1375-dd39-419a-b3cf-48a86adeb617` |
| Project key | `EDU` |
| Board ID | `6` |
| Uses sprints | `yes` |
| Platform label | `Web` |

| Status | Transition ID |
|---|---|
| Open | `11` |
| In Progress | `21` |
| In Review | `31` |
| Done | `41` |

## Branches & Story IDs

Generic rules from the handbook apply.

## Checks

All commands run in `app/`. CI:

- `ci.yml` — every pull request: `npm run lint:check`, `npm run test:unit -- --run`,
  `npm run build`.
- `deploy.yml` — every push to `main`: builds and deploys `app/dist` to GitHub Pages.

`npm run lint` may apply fixes (`--fix`). `npm run lint:check` does not.

### Developer runs

- `npm run lint`
- `npm run build`

### Tester runs

- `npm run test:unit -- --run`
- `npm run lint`
- `npm run build`

### Reviewer runs

- `npm run test:unit -- --run`
- `npm run lint:check`
- `npm run build`

## Versioning

In `app/` run `npm version <patch|minor|major> --no-git-tag-version`. It updates
`app/package.json` and both version fields in `app/package-lock.json`.

### Version source

File: `app/package.json`

Read command (file content on stdin, prints one `X.Y.Z` line or nothing):

```sh
awk -F'"' '/^  "version":/{print $4; exit}'
```

## Documentation

- Index `docs/architecture/index.md`: concepts and testing concepts under
  `## Current Concepts`, AI reviews under `## Reviews`.
- Log `docs/architecture/log.md`: newest first, one row `| <YYYY-MM-DD> | <decision> |` at the
  top of the table.
- Shared docs: `docs/shared` — the shared architecture of all EduBuddy platforms
  (submodule of `EduBuddy-Architecture`, tracks `main`).

## Important Files

- `app/package.json` — scripts, dependencies and the version
- `app/src/data/content.ts` — language-independent constants (URLs incl. `APP_STORE_URL`) and
  asset URL helpers
- `app/src/data/landing.ts` — home page copy (German and English)
- `app/src/data/site.ts` — header, menu and footer copy (German and English), both pages
- `app/src/data/privacy.ts` — privacy notice copy (English and German)
- `app/index.html` — title, description and Open Graph tags of the home page
- `app/privacy/index.html` — title, description and Open Graph tags of the privacy page
- `.github/workflows/deploy.yml` — GitHub Pages deployment and `VITE_BASE_URL`

## Agent: architect

- Affected units: components, data modules, styles, tests.
- Also read `docs/architecture/stack.md`.
- **Technology stack:** Vue 3 Composition API, TypeScript, Vite, Vitest, Vue Test Utils, and ESLint, plus the client libraries recorded in `docs/architecture/stack.md`.
- **Project root:** Source code and package scripts are in `app/`. Do not introduce a backend, persistence layer, or abstraction pattern unless the ticket requires it.
- **App facts:** Copy about the app must match the EduBuddy app repository (`docs/architecture/`); do not invent features.

## Agent: developer

- **Vue:** Use Vue 3 Composition API with `<script setup lang="ts">`; keep presentation components focused and move reusable stateful behavior into composables where appropriate.
- **TypeScript:** Use explicit types at public boundaries and reuse types from `app/src/types/`.
- **Assets:** Build asset URLs from `import.meta.env.BASE_URL`, so the page keeps working if it is served below a sub-path again.
- **State and navigation:** Use Pinia and Vue Router only when an approved concept requires them.

## Agent: tester

Tests live in `app/src/__tests__/`.

### Tech Stack for Tests

- **Vitest** — unit-test runner
- **Vue Test Utils** — Vue component testing utilities
- **jsdom** — browser-like test environment

### Test Levels

- **Unit and component tests** (`app/src/__tests__/`, cheap, milliseconds each): data modules,
  and components mounted in jsdom (rendered content, props, links, alt texts). Use them for
  everything that can be checked this way.
- **Manual browser checks** (expensive): only for layout and visuals that jsdom cannot cover
  (responsive breakpoints, animations); record them in the test concept.

### Naming Convention

```
<ComponentName>.spec.ts        // Component test
<moduleName>.spec.ts           // Data or utility test
```

### Test Structure (Given / When / Then)

```ts
it('renders the expected content', () => {
  const wrapper = mount(Component, { props: { value: 'test' } })

  expect(wrapper.text()).toContain('test')
})
```

### Asynchronous work

Do not use fixed delays; await Vue updates and mocked asynchronous work deterministically.

## Agent: reviewer

No additional rules.
