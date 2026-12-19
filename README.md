# LifeAlong

**A Hebrew, right-to-left frontend for reviewing a daily medication schedule and practicing intake and pain reporting.**

[Preview](#application-preview) · [System plan](#high-level-architecture) · [Run locally](#run-locally) · [Try the demo](#review-a-complete-interaction) · [Engineering guides](#engineering-guides)

## Why LifeAlong

*Which intakes have I already recorded today?* When treatment spans days and nights, it can be hard to recall the last intake, the purpose of a medication or what to report later. LifeAlong aims to make the daily routine easier to follow for Hebrew-speaking people managing ongoing treatment, initially in oncology. Clear labels and adjustable text help people with different levels of digital confidence.

This frontend shows a fixed day with two planned medications and one recorded intake. The dashboard distinguishes a personal report from a documented instruction. The second medication illustrates what happens when its purpose is missing.

> **Use fictional data only.** Both forms simulate submission and retry. They never send or save reports, change the daily totals or provide medical advice. No account, credentials or environment file are needed.

## Application preview

Chromium captures from the production build. Select a mobile image for the original 390 px view or open the 1440 px desktop view to see the full page.

| Today Dashboard | My Medications | Record Medication Intake | Pain Tracking |
| :---: | :---: | :---: | :---: |
| [![Daily summary and medication status](docs/screenshots/dashboard-mobile.png)](docs/screenshots/dashboard-mobile.png) | [![Medication details and source](docs/screenshots/medications-mobile.png)](docs/screenshots/medications-mobile.png) | [![Medication selection and quantity fields](docs/screenshots/intake-mobile.png)](docs/screenshots/intake-mobile.png) | [![Pain scale and location field](docs/screenshots/pain-mobile.png)](docs/screenshots/pain-mobile.png) |
| [Desktop](docs/screenshots/dashboard-desktop.png) | [Desktop](docs/screenshots/medications-desktop.png) | [Desktop](docs/screenshots/intake-desktop.png) | [Desktop](docs/screenshots/pain-desktop.png) |

## High-level architecture

**Planned MVP.** The diagram shows how a future release could serve the React app through Vercel, authenticate patients with Supabase Auth and use PostgreSQL row-level security to restrict access to each patient's records.

![Planned LifeAlong architecture showing the GitHub to Vercel deployment path, Hebrew React interface, Supabase authentication and API, and PostgreSQL access policies.](docs/architecture/lifealong-architecture.svg)

**Current course demo.** The four screens run in the browser with fictional data. Sign-in, cloud storage, sleep tracking, the combined timeline and automatic deployment are future work. See the [implemented frontend and navigation diagrams](docs/architecture.md) for what you can test today.

## Run locally

Use Node.js 24 and npm 11 to match the development checks. From the directory containing `package.json`, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The root path redirects to `/dashboard`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Restore the dependency tree from the committed lockfile. |
| `npm run dev` | Start the local Vite development server. |
| `npm run lint` | Run ESLint with zero warnings allowed. |
| `npm run build` | Generate optimized production assets in `dist/`. |
| `npm run preview` | Serve the existing build locally after running the build command. |

## Explore the four screens

| Screen and source | Route | What to try |
| --- | --- | --- |
| [Today Dashboard](src/pages/TodayDashboard.jsx) | `/dashboard` | Compare recorded quantities and last intake times. Try `/dashboard?demo=empty` for the empty state. |
| [My Medications](src/pages/MyMedications.jsx) | `/medications` | Inspect details and sources. History in the bottom bar targets `/medications#history` on this same page. |
| [Record Medication Intake](src/pages/RecordMedicationIntake.jsx) | `/intake` | Follow a medication card or use `/intake?med=b`. Changing the selection clears previous intake fields. |
| [Pain Tracking](src/pages/PainTracking.jsx) | `/pain` | Use the dashboard shortcut. Select a self-reported intensity from 0 to 10, then enter location, date, time and optional notes. |

## Review a complete interaction

1. On Today, choose the intake action on the second medication card.
2. Submit the incomplete form. Focus moves to the first invalid field and a message appears beside it.
3. Enter a fictional positive quantity and select the example unit. Type `03122026` and `1345`. Leave each field to see `03/12/2026` and `13:45`.
4. Expand **בדיקת מצבי שמירה** (save scenarios), choose **ללא חיבור** (offline) and submit. The values remain visible. Activate retry to return to Today. The status explains why the count is still one of two.
5. Open **נגישות** (accessibility) in the header, increase text size and press Escape. Reload to check that the preference persists when browser storage is available.

## Frontend architecture

| Technology | Role in the current implementation |
| --- | --- |
| React 19 and JSX | Compose a shared shell, reusable cards and form controls with page-specific content. |
| Vite 8 | Serve the development app and bundle JavaScript, CSS and local fonts. |
| React Router 7 | Map browser locations to screens, medication selections and in-page destinations. |
| CSS custom properties and Heebo | Apply the [design system](DESIGN.md) across responsive layouts using [global tokens](src/styles/globals.css) and [locally hosted fonts](src/assets/fonts/heebo/LICENSE.txt). |
| ESLint 10 and npm | Check JavaScript and React usage and reproduce installs with the lockfile. |

[App](src/App.jsx) keeps the navbar, text-size control and bottom navigation around the active page. [Shared components](src/components/) handle headings, actions, medication cards and report validation. The dashboard and medication views read [fictional examples](src/data/demo.js). A successful simulation passes a status flag back to Today.

### Hebrew and accessibility

The interface uses Hebrew RTL layout with left-to-right numeric fields for dates and times. The text-size dialog offers five steps from 100% to 200%. Navigation moves focus to a heading or a requested section. Invalid fields receive a linked inline error. Short displays allow the whole page to scroll.

## Engineering guides

| Guide | What it covers |
| --- | --- |
| [Development stages](docs/development-stages.md) | Trace the project from infrastructure and design tokens through four screens, review and public export. |
| [Frontend architecture](docs/architecture.md) | Follow rendering, navigation, data flow and simulated form outcomes in two diagrams. |
| [Git workflow](docs/git-workflow.md) | Keep reviewed work on `main` and prepare changes on `work` for validation, review and a pull request. |
| [Testing and quality assurance](docs/testing.md) | Reproduce the 375 px and desktop checks, keyboard navigation, larger text, browser history, invalid dates, failure and retry. |
| [DevSecOps roadmap](docs/devsecops-roadmap.md) | Compare current manual checks with proposed CI, security scanning and controlled delivery. |

## Limits and future work

Add and edit controls explain the demo boundaries. There is no backend or authentication. Only the text-size preference is written to local storage under `lifealong.textSize`. The demo cannot serve as a treatment record.

Future work could automate the existing checks and broaden browser and assistive technology testing. Handling real patient information would require a separate privacy, security and product review.

## Author and course edition

**Ido Carmi** is the sole developer and product owner. This edition documents Lesson 6 of the Vibe Coding course.

The public baseline preserves 12 frontend changesets in development order, with their original author dates and commit subjects. A thirteenth commit added the original guide. The sanitized export uses a GitHub no-reply address, adapts contributor instructions and excludes private planning files and merge history. Its commit identifiers differ from the originals.

See [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) for development guidance.
