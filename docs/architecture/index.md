# Architecture Documentation

This directory holds current, durable architecture concepts for the web
application in `app/`.

## Baseline

- [Technology Stack and Tooling](stack.md) — Vue 3, TypeScript, Vite, test,
  lint, brand assets and deployment baseline.

## Shared Architecture

Platform-independent rules of all EduBuddy platforms live in the submodule `docs/shared/`
(start with [docs/shared/index.md](../shared/index.md)); the privacy notice page follows
[docs/shared/privacy-notice.md](../shared/privacy-notice.md).

## Current Concepts

<!-- New entries will be added here by the Architect and Tester Agents -->

* [EDU-45 — Privacy notice page](EDU-45-privacy-notice-page.md) - Second Vite entry `privacy/index.html` (/privacy → /privacy/), one bilingual EN/DE page from `src/data/privacy.ts` with the final copy, verified data inventory of both apps, footer "Privacy" link.
* [Tests for EDU-45 — Privacy notice page](EDU-45-tests.md) - Unit and component tests for the bilingual copy module, `PrivacyNotice`, `PrivacyApp`, footer, header and the multi-page entry; manual checks for 320–768 px layout and the post-deploy `/privacy` 301.
* [EDU-68 — Privacy page: Apple transcripts can be part of a backup](EDU-68-privacy-apple-transcript-backups.md) - Copy-only follow-up of Apple EDU-64: `history`, `device-and-backups` and `deleting` items (EN/DE) say that a pending transcript can be in a backup or device transfer on both platforms (Android cloud backup only end-to-end encrypted) and describe the damaged database kept for recovery; date 2026-12-09; regression tests; version 0.2.1.
* [Tests for EDU-68 — Privacy page: Apple transcripts can be part of a backup](EDU-68-tests.md) - 28 unit cases (EN/DE) in `privacy.spec.ts`, 26 of them fail on the old copy: outdated Apple "never backed up" and Android "only" claims gone, Apple platforms and Time Machine plus device transfer in `history`, pending transcript in the Android backup item, pending-transcript backup and damaged database stated, API key still never backed up, quoted section titles resolve; manual post-deploy check before Apple 1.18.0.

## Reviews

<!-- New entries will be added here by the Reviewer Agent -->
<!-- Format: * [Review for Ticket Title](story-id-review.md) - Short description of the latest verdict -->

* [Review for EDU-45 — Privacy notice page](EDU-45-review.md) - Round 4: positive — round-3 finding resolved (EDU-46 referenced in the concept, stack and log); tests, lint and build pass.
* [Review for EDU-68 — Privacy page: Apple transcripts can be part of a backup](EDU-68-review.md) - Round 2: positive — round-1 findings resolved (history names backup and device transfer, Android item names the pending transcript, test counts fixed: 28 cases, 26 fail on the old copy); tests, lint and build pass.

When a feature requires a durable architecture decision, add a concise
Markdown concept document here, list it in this section, and record the
decision in [log.md](log.md).
