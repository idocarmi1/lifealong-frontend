# Development stages

[Project overview](../README.md) · [Git workflow](git-workflow.md) · [QA evidence](testing.md)

These milestones organize the work retrospectively. A milestone can span multiple commits, and one commit can publish several local stages. The [public baseline](https://github.com/idocarmi1/lifealong-frontend/commits/5392b1a07fde620b337566239bd22da2099cb59a/) contains 12 development changesets and a publication guide. The first changeset, [`68c3f50`](https://github.com/idocarmi1/lifealong-frontend/commit/68c3f509ef4d3028a4b093bf7b54e2e40da89dbf), records the [design contract](../DESIGN.md).

Validation below identifies what can be checked in this edition. Results apply to the revision identified in each review.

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
- **Evidence.** Inspected the shared header in all eight mobile and desktop captures from that review.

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

- **Goal and implementation.** Connect the [README](../README.md), this history, [architecture](architecture.md), [workflow](git-workflow.md), [testing](testing.md) and [DevSecOps roadmap](devsecops-roadmap.md) with Mermaid and Chromium captures. The [current gallery](../README.md#application-preview) reflects a later frontend revision.
- **Decision.** Keep the screenshots and guides outside the application. Distinguish current controls from proposed automation.
- **Evidence.** See [Stage 6A checks](testing.md#stage-6a-checks) for the validation scope and limits.

## Stage 6B — Professional Documentation Publication

Three commits published the work prepared in 6A. [`cf6694b`](https://github.com/idocarmi1/lifealong-frontend/commit/cf6694bad4cf05f52bad17f4ed845a0b22e42351) added the architecture and development history. [`c78b021`](https://github.com/idocarmi1/lifealong-frontend/commit/c78b021262d997fc92eabebefac21ce057d57af4) added the workflow, test guide and DevSecOps roadmap. [`6944e33`](https://github.com/idocarmi1/lifealong-frontend/commit/6944e3330fd69227153d7f2653672fdac5d975a8) updated the README and introduced eight screenshots. [Pull request #1](https://github.com/idocarmi1/lifealong-frontend/pull/1) merged those changes into `main` in [`1f963c5`](https://github.com/idocarmi1/lifealong-frontend/commit/1f963c57d868720c77a12daa0971a3dbc3503d0f).

## Stage 6C — Planned Architecture Documentation

[`d569df0`](https://github.com/idocarmi1/lifealong-frontend/commit/d569df0302c5a693e61b6ed7146acc85477c4bec) added the [planned MVP diagram](architecture/lifealong-architecture.svg) and explained the difference between the running frontend and the proposed services. The browser demo continued to use fictional records.

## Stage 6D — CSS Design System Review

The local review identified presentation values and responsive rules spread across component styles. Changes to six stylesheets were prepared and checked together. Stage 6E published this work.

## Stage 6E — CSS Compliance Commit & Push

[`6bb5f01`](https://github.com/idocarmi1/lifealong-frontend/commit/6bb5f013c8b718592147c7d531d68bdebd0b7f8f) centralized design tokens and responsive thresholds. [Pull request #2](https://github.com/idocarmi1/lifealong-frontend/pull/2) combined this commit with the Stage 6C documentation. Its merge into `main` is recorded in [`4c9c301`](https://github.com/idocarmi1/lifealong-frontend/commit/4c9c301f918ec05854a3d817ece4f5adae142b9c).

The public history does not identify separate work for stages 6F or 6G. The next verified milestone is 6H.

## Stage 6H — Responsive Desktop Experience

Local development adapted the shared shell for a right-hand sidebar from 1024 px, kept bottom navigation on smaller screens and introduced a circular desktop summary. The same four routes and reporting flows served both layouts.

## Stage 6I — Premium Desktop Design

The next local iteration refined the sidebar, infinity mark, lake banner, medication cards and quick actions. The review compared the mobile views at the start and end of their scroll areas. Both 6H and 6I shipped together on the development branch in the next stage.

## Stage 6J — Desktop Implementation Commit & PR

[`5ac8bc3`](https://github.com/idocarmi1/lifealong-frontend/commit/5ac8bc36c33d0cc858049545efeca4a1b88b610b) records the combined desktop implementation. [Pull request #3](https://github.com/idocarmi1/lifealong-frontend/pull/3) opened from `work` to `main` for review. The desktop work preserved the mobile experience and existing routes.

## Stage 6K.1 — Centralized CSS Design Tokens

[`6ddacac`](https://github.com/idocarmi1/lifealong-frontend/commit/6ddacaca229804077b21d40546861957352b214a) moved 110 CSS declarations and 22 SVG presentation attributes to shared tokens and existing styles. The refactor retained the 98 original token values and brought the total to 198 unique names. It updated the same pull request. The [local checks](testing.md#stage-6k1-results) covered 340 layouts and 80 controlled visual comparisons.

## After Stage 6K.1

The remaining entries follow the work in order. Course module numbers identify the submission and walkthrough. A walkthrough part is a checkpoint within that module. Only published changes have commit links.

### Frontend documentation

[Engineering guides](https://github.com/idocarmi1/lifealong-frontend/commit/205e88f7df3c03af417a70f49854c96ca901d252) and the [screen gallery](https://github.com/idocarmi1/lifealong-frontend/commit/9d62c1447d9a4727884c578e972e505aa9613c2f) completed the documentation for [PR #3](https://github.com/idocarmi1/lifealong-frontend/pull/3).

## Stage 7 — Data Design

- **Goal.** Map each screen to its entities, typed fields, relationships and permitted operations. The [ERD](erd.md) was published in [2279375](https://github.com/idocarmi1/lifealong-frontend/commit/2279375ecd93964b91e6590cfc6ef5c9874911a8) and reviewed in [PR #4](https://github.com/idocarmi1/lifealong-frontend/pull/4).
- **Decision.** Keep scheduled occurrences separate from actual reports. The model contains six application entities, 44 fields, six primary keys, nine foreign keys and no additional unique key. The profile identifier is both PK and FK. Supabase manages the separate authentication table.
- **Evidence.** The worksheet and repository use the same Mermaid source. The updated worksheet illustrates a planned time of 08:00 and a reported time of 08:12 using the [practice dashboard](screenshots/practice-today.png). Submission files stay private.

### Desktop follow-up after the ERD

[Layout and keyboard fixes](https://github.com/idocarmi1/lifealong-frontend/commit/12dc22f7aefe6f92b60a4e75f73f0cadf4b9555c) and [updated screenshots](https://github.com/idocarmi1/lifealong-frontend/commit/9324b2dad1092674a99b69f9eac94e9390752993) were reviewed in [PR #5](https://github.com/idocarmi1/lifealong-frontend/pull/5). [PR #6](https://github.com/idocarmi1/lifealong-frontend/pull/6) covers the [QHD layout](https://github.com/idocarmi1/lifealong-frontend/commit/1caa8a490716760853629a58cdd87468d8efc5a3). The schema remained unchanged.

## Stage 8 — Backend walkthrough

The following entries describe the practice project and local source. They do not represent separate public commits.

| Part and steps | Work and verification |
| --- | --- |
| 1 · 1–3 | Create the dedicated practice project, identify its public client settings and review the dashboard. |
| 2 · 4–6 | Apply the [six-table schema](../supabase/README.md) using the Stage 7 model. Preserve the shared profile key. |
| 3 · 7–8 | Use fictional accounts and seed records. The database creates profiles automatically. |
| 4 · 9–11 | Connect [signup, login and logout](authentication.md). Confirm email and verify the user before opening protected routes. |
| 5 · 12–14 | Check [ownership and RLS](../supabase/tests/PART5.md) across accounts. |
| 6 · 15–19 | Connect [records](part6.md) to the four private screens. Sleep has policies but no screen. |
| 7 · 20 | Verify [client configuration](part7.md) and the exclusion of local settings from source control. |
| 8 · 21–22 | Conditional file storage remains pending. See below. |
| 9 · 23–24 | Existing checks are documented. The course test runner and UI remain pending. |

### Product work alongside the walkthrough

The [public home](screenshots/public-home.png), accessibility panel, privacy notices and [release review](release-review.md) supplement the coursework. The public demo resets in memory. The private practice workspace stores records. A later UI experiment formats pain descriptors into a single notes string. The Stage 7 model treats notes as free text. Review separate category relationships before using multiple selections as structured data.

### File storage

The walkthrough applies these steps when a user uploads files. Static assets and a Google account photo do not use this feature.

| Step | Current evidence | Check before marking complete |
| --- | --- | --- |
| 21 · Create a bucket | No file bucket in the project at review time. | Agree on the file type, choose private access for sensitive material and verify owner policies. |
| 22 · Connect upload | No upload form, object reference or upload request. | Verify upload, progress, error handling, retrieval after login, removal and refusal of access from another account using fictional files. |

Documents and voice recordings are proposals. Changing the data model, creating storage, publishing code and deploying are separate decisions.

[Browse public commits](https://github.com/idocarmi1/lifealong-frontend/commits/work/) · [Review the branch workflow](git-workflow.md)
