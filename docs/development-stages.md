# Development stages

[Project overview](../README.md) · [Git workflow](git-workflow.md) · [QA evidence](testing.md)

These milestones organize the work retrospectively. They describe engineering goals, not a one-to-one record of branches or commits. The [public baseline](https://github.com/idocarmi1/lifealong-frontend/commits/5392b1a07fde620b337566239bd22da2099cb59a/) contains 12 development changesets and a publication guide. The first changeset, [`68c3f50`](https://github.com/idocarmi1/lifealong-frontend/commit/68c3f509ef4d3028a4b093bf7b54e2e40da89dbf), records the [design contract](../DESIGN.md).

Validation below identifies what can be checked in this edition. Current checks exercise the combined frontend. They do not establish that each historical commit was built independently.

## Stage 1A — React and Vite Infrastructure

**Complete** · [`3327601`](https://github.com/idocarmi1/lifealong-frontend/commit/33276017ee9c13db025589cef16a96408aa81ba0)

- **Goal and implementation.** Establish a reproducible JavaScript application. Vite serves [index.html](../index.html), React mounts from [main.jsx](../src/main.jsx) and [ESLint](../eslint.config.js) checks JSX and hooks.
- **Decision.** Commit the [npm lockfile](../package-lock.json) alongside the [scripts](../package.json) so another reviewer can reproduce the installation with `npm ci`.
- **Evidence.** The public export passed a clean install, lint and production build. Stage 6A repeated lint and build with the existing install.

## Stage 1B — Global Design Tokens

**Complete** · [`8680e2f`](https://github.com/idocarmi1/lifealong-frontend/commit/8680e2fa71ee64bef92ec4bf9374a16600c4ff92)

- **Goal and implementation.** Give the Hebrew interface shared CSS custom properties for colors, text roles, spacing and interaction states in [globals.css](../src/styles/globals.css).
- **Decision.** Import the stylesheet once at the application entry point. Relative type sizes allow later scaling without separate styles for each screen.
- **Evidence.** Reviewed token and stylesheet imports and checked RTL layouts at 100% and 200% text.

## Stage 1C — Design Handoff and Documentation

**Historical handoff complete** · No standalone public handoff commit

- **Goal and implementation.** Translate design references into a common vocabulary for the four views and reusable controls. The public reference is [DESIGN.md](../DESIGN.md), recorded in [`68c3f50`](https://github.com/idocarmi1/lifealong-frontend/commit/68c3f509ef4d3028a4b093bf7b54e2e40da89dbf).
- **Decision.** Keep the Markdown contract and implement the interface in React and CSS. Private reference exports and planning materials stay outside this edition.
- **Evidence.** Compared the four screen names, typography and RTL rules with the public code and captures. The original handoff assets were outside the review scope.

## Stage 2A — Self-Hosted Heebo Typography

**Complete** · [`d4a9a72`](https://github.com/idocarmi1/lifealong-frontend/commit/d4a9a7263372bdb9d43498bb68eee133641a1dec)

- **Goal and implementation.** Load Hebrew and Latin typography from [six local WOFF2 files](../src/assets/fonts/heebo/) and keep the [font license](../src/assets/fonts/heebo/LICENSE.txt) with them.
- **Decision.** Use separate CSS Unicode ranges for three weights. This avoids a third-party font request.
- **Evidence.** Chromium loaded all six faces and reported Heebo glyphs in the Hebrew heading and English brand. The production build contains the six font assets.

## Stage 2B — Shared Responsive Navbar

**Complete** · [`fa55fa4`](https://github.com/idocarmi1/lifealong-frontend/commit/fa55fa41a4cde9a715f62ca3485f15f45515f752)

- **Goal and implementation.** Provide a consistent header with the English brand and Hebrew context in [Navbar](../src/components/Navbar/Navbar.jsx) and its [stylesheet](../src/components/Navbar/Navbar.css).
- **Decision.** Keep the header outside the routed page. Isolate the English brand direction within the RTL document.
- **Evidence.** Inspected the shared header in all eight [mobile and desktop captures](../README.md#application-preview).

## Stage 2C — Footer, Bottom Navigation and Accessibility

**Complete** · [`9c889a6`](https://github.com/idocarmi1/lifealong-frontend/commit/9c889a65b0668154dba13bf7ebbd8114b0252522) · Later route integration in [`c78ef18`](https://github.com/idocarmi1/lifealong-frontend/commit/c78ef1822ed2377e2396eef0465255bdca81aae6)

- **Goal and implementation.** Add [bottom navigation](../src/components/Footer/Footer.jsx), [short-screen scrolling](../src/components/Footer/Footer.css) and a [native text-size dialog](../src/components/TextSizeControl/TextSizeControl.jsx). This grouping includes the text-size follow-up.
- **Decision.** Keep navigation visible when height permits. Let the document scroll on short screens and store only the chosen text size.
- **Evidence.** Keyboard checks covered opening the dialog, increasing size, closing with Escape, restoring focus and following the History link.

## Stage 3 — Application Screens, Routing and Forms

**Complete** · Companion [contributor guidance](../CLAUDE.md) in [`301d77c`](https://github.com/idocarmi1/lifealong-frontend/commit/301d77cf7564e22c8f75e27d0e13587bbb7f268f)

| Public change | Implementation and decision |
| --- | --- |
| [`4d0fb0e`](https://github.com/idocarmi1/lifealong-frontend/commit/4d0fb0e4ebb475e9d15b8dfd8388d1fc832caadb) | Add React Router, [fixtures](../src/data/demo.js), shared styles and [Today](../src/pages/TodayDashboard.jsx). Keep the summary deterministic. |
| [`18f7cfd`](https://github.com/idocarmi1/lifealong-frontend/commit/18f7cfd171ccbc421836f40c4f52a955e005897e) | Reuse the medication card in [My Medications](../src/pages/MyMedications.jsx) and expose history through a fragment. |
| [`f04713a`](https://github.com/idocarmi1/lifealong-frontend/commit/f04713ad32b56a3468faa9aa9e9f47c0bd6b512e) | Add [Intake](../src/pages/RecordMedicationIntake.jsx) and [Report](../src/components/Report/Report.jsx). Let the URL determine the selected medication. |
| [`f7b81c4`](https://github.com/idocarmi1/lifealong-frontend/commit/f7b81c4655c040d20bbefaa7856c36b3a9beccad) | Compose [Pain Tracking](../src/pages/PainTracking.jsx) from a self-report scale and the same form controls. |
| [`c78ef18`](https://github.com/idocarmi1/lifealong-frontend/commit/c78ef1822ed2377e2396eef0465255bdca81aae6) | Connect all four pages in [App.jsx](../src/App.jsx) and coordinate focus with route changes. |

**Goal and validation.** Make the daily review and both reporting paths usable without sending records. Chromium checks exercised all four routes, form errors, normal completion and retry.

## Stage 4 — Quality Assurance and Bug Fixes

**Complete for the reviewed scope** · Fixes included in [`f04713a`](https://github.com/idocarmi1/lifealong-frontend/commit/f04713ad32b56a3468faa9aa9e9f47c0bd6b512e), [`f7b81c4`](https://github.com/idocarmi1/lifealong-frontend/commit/f7b81c4655c040d20bbefaa7856c36b3a9beccad) and [`c78ef18`](https://github.com/idocarmi1/lifealong-frontend/commit/c78ef1822ed2377e2396eef0465255bdca81aae6)

- **Goal and implementation.** Resolve incorrect selection after history navigation, unclear validation feedback and locale-dependent date and time input.
- **Decision.** Remount the intake form on location changes, link inline alerts to invalid controls and normalize numeric input on blur in [Report](../src/components/Report/Report.jsx).
- **Evidence.** [Browser checks](testing.md) covered Back and Forward, invalid calendar dates and times, keyboard focus and preserved values after failure. The public history contains the corrected files without a separate fix commit.

## Stage 5 — Public Academic Repository Publication

**Complete** · [`5392b1a`](https://github.com/idocarmi1/lifealong-frontend/commit/5392b1a07fde620b337566239bd22da2099cb59a)

- **Goal and implementation.** Publish a reproducible course edition. The sanitized Git bundle retained the development order and author dates. The final baseline commit added the [README](../README.md).
- **Decision.** Publish the reviewed history with a GitHub no-reply address and omit private materials, merge history and submission files.
- **Evidence.** Publication checks matched all 13 commit IDs and 36 files against the export, verified the Git tree and confirmed anonymous access to the rendered README.

## Stage 6A — Professional Documentation

Professional documentation prepared and validated against the approved public frontend baseline.

- **Goal and implementation.** Connect the [README](../README.md), this history, [architecture](architecture.md), [workflow](git-workflow.md), [testing](testing.md) and [DevSecOps roadmap](devsecops-roadmap.md) with Mermaid and [Chromium captures](screenshots/).
- **Decision.** Keep the screenshots and guides outside the application. Distinguish current controls from proposed automation.
- **Evidence.** See [Stage 6A checks](testing.md#stage-6a-checks) for the validation scope and limits.
