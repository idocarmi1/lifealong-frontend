<h1 align="center">LifeAlong</h1>

<p align="center"><strong>Live alongside illness without letting it define your life.</strong></p>

<p align="center">
  A Hebrew-first frontend demo for people managing ongoing treatment, starting with oncology care.
</p>

<p align="center">
  <code>React&nbsp;19</code> <code>Vite&nbsp;8</code> <code>React&nbsp;Router&nbsp;7</code> <code>Hebrew&nbsp;RTL</code> <code>Responsive&nbsp;CSS</code>
</p>

<p align="center">
  <a href="#application-preview">Screens</a> ·
  <a href="#getting-started">Run locally</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quality-assurance">Quality</a> ·
  <a href="#engineering-documentation">Engineering guides</a>
</p>

[![Today Dashboard in Hebrew with a navy sidebar, text-size control, lake banner, 50% intake ring, two medication cards and quick actions](docs/screenshots/dashboard-desktop.png)](docs/screenshots/dashboard-desktop.png)

## Product overview

During a long course of treatment, even a simple question can take time to answer. *Did I already take this medication today?* LifeAlong puts the recorded time and quantity beside each medication’s purpose and source. Patients can review the day without reconstructing it from memory or checking several lists. Large controls, plain Hebrew and adjustable text support people with different levels of digital confidence.

**Frontend demo · fictional data only.** The example day has two medications and one recorded intake. The forms simulate saving and retrying. They never send or store a report, change the daily totals or recommend a dose. Recorded quantities describe past entries. They cannot establish whether another dose is safe.

## Current features

**[Today Dashboard](src/pages/TodayDashboard.jsx)** · `/dashboard`<br>
Review the daily count, purpose, source, last intake and elapsed time. Try `/dashboard?demo=empty` to see the empty state.

**[My Medications](src/pages/MyMedications.jsx)** · `/medications`<br>
Inspect example instructions and three history entries. `/medications#history` focuses a section on this screen. Add and edit controls explain the demo limits.

**[Record Medication Intake](src/pages/RecordMedicationIntake.jsx)** · `/intake`<br>
Select a medication, quantity, unit, date and time. Open `/intake?med=a` to start with the first example selected.

**[Pain Tracking](src/pages/PainTracking.jsx)** · `/pain`<br>
Report pain intensity from 0 to 10, location and onset. Describe symptoms in optional notes. The rating is a personal report with no diagnostic meaning.

History belongs to My Medications. All four routes share Hebrew right-to-left navigation and keyboard focus management. Both forms validate entries inline. The layout adapts to mobile and desktop widths.

## Application preview

Select any image for the original PNG. These Chromium captures use the production build, default demo data and 100% text size.

### Desktop

The desktop layout starts at 1024 px. The captures start at 1440 × 900 and include the full page where it extends below the window.

| Today Dashboard | My Medications |
| :---: | :---: |
| [![Today with recorded and unrecorded medication cards and a circular summary](docs/screenshots/dashboard-desktop.png)](docs/screenshots/dashboard-desktop.png) | [![Two medication detail cards with sources, actions and intake history below](docs/screenshots/medications-desktop.png)](docs/screenshots/medications-desktop.png) |

| Record Medication Intake | Pain Tracking |
| :---: | :---: |
| [![Desktop intake form with medication choices, quantity, unit, date and time](docs/screenshots/intake-desktop.png)](docs/screenshots/intake-desktop.png) | [![Desktop pain form with an eleven-point intensity scale, location, onset and notes](docs/screenshots/pain-desktop.png)](docs/screenshots/pain-desktop.png) |

### Mobile

Each image shows the initial 390 × 844 viewport. Scroll the content between the header and bottom navigation to reach the rest of each screen.

| Today Dashboard | My Medications |
| :---: | :---: |
| [![Mobile Today with a progress bar and the first medication card](docs/screenshots/dashboard-mobile.png)](docs/screenshots/dashboard-mobile.png) | [![Mobile medication list with the first example's details and instructions](docs/screenshots/medications-mobile.png)](docs/screenshots/medications-mobile.png) |

| Record Medication Intake | Pain Tracking |
| :---: | :---: |
| [![Mobile intake form with two medication choices and stacked fields](docs/screenshots/intake-mobile.png)](docs/screenshots/intake-mobile.png) | [![Mobile pain report with numbered choices and a location field](docs/screenshots/pain-mobile.png)](docs/screenshots/pain-mobile.png) |

## Design system and accessibility

- [198 unique CSS custom properties](src/styles/globals.css) define the palette, typography, spacing, interaction states and SVG presentation. Six local Heebo font files cover Hebrew and Latin.
- The same navigation links form a bottom bar on mobile and a right-hand sidebar on desktop. A progress bar and a circular indicator represent the same recorded count.
- **נגישות** adjusts text from 100% to 200% in five steps. Text size is the only preference the app writes to local storage.
- Keyboard focus follows route changes, anchors and invalid fields. The text dialog returns focus on close. Reduced-motion settings remove animation and transition durations.

See the [design system](DESIGN.md) for component rules and responsive behavior.

## Architecture

**Current frontend.** Vite builds a React application. React Router selects the page inside a shared shell. CSS controls layout and presentation. [Fictional records](src/data/demo.js) supply the examples. Form values stay in the browser while a report is open.

**Planned MVP.** The diagram describes a future deployment on Vercel with Supabase Auth, an authenticated Supabase API and PostgreSQL. Row Level Security would restrict access at the database level. These services and the additional screens in the diagram are outside the running demo.

[![Planned MVP architecture showing deployment, the Hebrew RTL client and Supabase Cloud with PostgreSQL access policies](docs/architecture/lifealong-architecture.svg)](docs/architecture/lifealong-architecture.svg)

[Explore the implemented components, routes and reporting flow](docs/architecture.md)

## Technology stack

| Technology | Version | Purpose |
| --- | --- | --- |
| React and React DOM | 19.3.1 | Render reusable JSX components and handle local state. |
| React Router DOM | 7.18.8 | Coordinate routes, selections, fragments and browser history. |
| Vite | 8.4.4 | Serve development builds and bundle the production frontend. |
| JavaScript and CSS | ES modules and native CSS | Implement form behavior, design tokens, layout and motion. |
| ESLint | 10.17.0 | Check JavaScript, React hooks and refresh rules with zero warnings allowed. |

[Package versions and scripts](package.json) · [Dependency lockfile](package-lock.json)

## Quality assurance

The [desktop review](docs/testing.md#desktop-layout-and-text-controls) covers all four routes, including keyboard navigation, text resizing and the simulated reports. The [QHD review](docs/testing.md#large-desktop-layout) covers the wider workspace and larger text on large displays. The 1440 × 900 previews still represent the standard desktop layout.

### Earlier baseline

The [6K.1 review](docs/testing.md#stage-6k1-results) used Chromium on Linux during development. ESLint and the production build passed.

| Local check | Result |
| --- | --- |
| Responsive layouts | 340/340 across four screens, 17 window sizes and five text settings |
| Controlled visual comparisons | 80/80 with zero changed pixels |
| Interaction states | 48/48 |
| Form scenarios | 24/24 |
| Anchor navigation | 24/24 |

The browser checks ran outside this repository. The [test guide](docs/testing.md) covers manual reproduction, a native select rendering variation, a keyboard timeout on an earlier run and browser coverage limits.

## Git workflow and DevSecOps

Development takes place on [work](https://github.com/idocarmi1/lifealong-frontend/tree/work). Changes go through local quality checks, code review, approved commits and a [pull request](https://github.com/idocarmi1/lifealong-frontend/pulls) before an approved merge into [main](https://github.com/idocarmi1/lifealong-frontend/tree/main).

[Commit history](https://github.com/idocarmi1/lifealong-frontend/commits/work/) · [Desktop review #3](https://github.com/idocarmi1/lifealong-frontend/pull/3) · [Git workflow](docs/git-workflow.md)

The current process includes manual privacy review and file integrity checks. CI/CD, automated security scanning and deployment are [future work](docs/devsecops-roadmap.md).

## Getting started

Use Node.js 24 and npm 11 to match the development environment. The demo requires no account, credentials or environment file.

```sh
git clone https://github.com/idocarmi1/lifealong-frontend.git
cd lifealong-frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. The root URL redirects to `/dashboard`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Restore dependencies from the lockfile in a clean install. |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Generate the production assets in `dist/`. |
| `npm run preview` | Serve the latest production build locally after building. |

### Reviewing the Development Branch

The `work` branch contains changes in development or under review. To preview changes that have not yet reached `main`, switch branches in the cloned repository before installing dependencies.

```sh
git switch work
npm ci
npm run dev
```

### Try a report

1. On Today, open the second medication's intake action. Submit with required fields empty to see focus move to the first error.
2. Enter a fictional positive quantity and the demo unit. Type `03122026` and `1345`. Tab out to see `03/12/2026` and `13:45`.
3. Open **בדיקת מצבי שמירה** and choose **ללא חיבור** (offline) or **טרם אושרה** (pending). Submit and check that the fields retain their values.
4. Activate retry. Today shows a demo notice and still reports one of two. Repeat in normal mode or try the pain shortcut. Cancel returns without a completion notice.

## Engineering documentation

| Guide | What it covers |
| --- | --- |
| [Design system](DESIGN.md) | Hebrew typography, color roles and responsive component behavior |
| [Frontend architecture](docs/architecture.md) | Shared shell, route transitions, validation and data boundaries |
| [Development stages](docs/development-stages.md) | Milestones and their public commits |
| [Git workflow](docs/git-workflow.md) | Branches, pull requests and review decisions |
| [Testing](docs/testing.md) | Recorded results, limitations and a manual checklist |
| [DevSecOps roadmap](docs/devsecops-roadmap.md) | Current practices and proposed automation |

## Future roadmap

The planned MVP adds account access, persistent medication and intake records, basic sleep and nighttime disturbance tracking, and a combined timeline. Reviewing events together would help patients describe their routine without inferring medical causation. Handling real records requires separate privacy, security and product review.

## Author

**Ido Carmi** · Sole Founder, Product Owner & Developer<br>
LifeAlong — Vibe Coding Course Project
