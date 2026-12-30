<h1 align="center">LifeAlong</h1>

<p align="center"><strong>Live alongside illness without letting it define your life.</strong></p>

<p align="center">
  A Hebrew-first course project for people managing ongoing treatment, starting with oncology care.
</p>

<p align="center">
  <code>React&nbsp;19</code> <code>Vite&nbsp;8</code> <code>Supabase</code> <code>React&nbsp;Router&nbsp;7</code> <code>Hebrew&nbsp;RTL</code> <code>Responsive&nbsp;CSS</code>
</p>

<p align="center">
  <a href="#development-status">Stages</a> ·
  <a href="#application-preview">Screens</a> ·
  <a href="#getting-started">Run locally</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quality-assurance">Quality</a> ·
  <a href="#engineering-documentation">Engineering guides</a>
</p>

[![Public LifeAlong home page with the invitation to try the Hebrew journal without signing up](docs/screenshots/public-home.png)](docs/screenshots/public-home.png)

## Development status

This snapshot follows the [development stages](docs/development-stages.md). The course submission and backend walkthrough have separate scopes. The site has no production deployment.

| Stage | Scope | Evidence |
| --- | --- | --- |
| 1A–6K.1 and desktop follow-ups | Responsive Hebrew web app, four original screens and desktop refinements | [Frontend checks](docs/testing.md) |
| 7 · Data Design | Six application tables, 44 fields and nine relationships, including the link to Supabase Auth | [Mermaid ERD and keys](docs/erd.md) |
| 8 · Backend, Parts 1–3 | Practice database, owner references and fictional fixtures | [Database setup](supabase/README.md) |
| 8 · Backend, Parts 4–5 | Email accounts, protected routes and row-level security (RLS) on six tables | [Authentication](docs/authentication.md) and [account isolation](supabase/tests/PART5.md) |
| 8 · Backend, Parts 6–7 | Connected records, local environment verification and checks | [Data operations](docs/part6.md) and [environment](docs/part7.md) |
| 8 · Backend, Part 8 | Conditional file storage. No bucket, upload form or stored file reference in this edition | [Scope and decision](docs/development-stages.md#file-storage) |

The public demo, account notices and accessibility controls are product additions. Private course submissions and identity documents stay outside this repository. Existing checks provide evidence for development. The walkthrough's Part 9 test UI and Module 9 deployment are separate future steps.

## Product overview

During a long course of treatment, even a simple question can take time to answer. *Did I already take this medication today?* LifeAlong puts the recorded time and quantity beside each medication’s purpose and source. Patients can review the day without reconstructing it from memory or checking several lists. Large controls, plain Hebrew and adjustable text support people with different levels of digital confidence.

**Practice only.** The development database stores submitted records for each account. Use fictional entries only. Recorded quantities describe past entries and cannot establish whether another dose is safe.

## Current features

**[Public introduction, privacy and accessibility](docs/part7.md)** · `/`, `/privacy`, `/accessibility`<br>
Guests can try a fictional journal without an account. The demo resets on reload or when leaving the page. Read the [release review](docs/release-review.md) before any pilot.

**[Account access](docs/authentication.md)** · `/login` and `/signup`<br>
Email and password authentication uses Supabase. The greeting comes from the signed-in profile. Only fictional data belongs in this course project.

**[Today Dashboard](src/pages/TodayDashboard.jsx)** · `/dashboard`<br>
Review the daily count, purpose, source, last intake and elapsed time. A scheduled occurrence counts once when any report references it.

**[My Medications](src/pages/MyMedications.jsx)** · `/medications`<br>
Add or edit medication details, manage future occurrences and inspect intake history. `/medications#history` focuses a section on this screen. This version has no medication deletion.

**[Record Medication Intake](src/pages/RecordMedicationIntake.jsx)** · `/intake`<br>
Select a medication, quantity, unit, date and time. Start from a medication card for preselection, then optionally link a scheduled occurrence.

**[Pain Tracking](src/pages/PainTracking.jsx)** · `/pain`<br>
Report pain intensity from 0 to 10, location and onset. Choose optional pain types, add notes and review the history. The rating is a personal report with no diagnostic meaning.

Intake history belongs to My Medications. All four routes share Hebrew right-to-left navigation and keyboard focus management. Both forms validate entries inline. The layout adapts to mobile and desktop widths.

## Application preview

### Practice dashboard

[![Dashboard showing one recorded occurrence out of two. The planned time is 08:00 and the reported time is 08:12.](docs/screenshots/practice-today.png)](docs/screenshots/practice-today.png)

This capture uses fictional responses in the current interface. A report linked to a planned occurrence counts once, even when several reports refer to that occurrence. An unlinked report appears in history without changing that percentage.

### Module 6 archive

The eight captures below predate sign-in and connected forms. [Backend Part 6](docs/part6.md) describes the current workflow.

#### Desktop

The desktop layout starts at 1024 px. The captures start at 1440 × 900 and include the full page where it extends below the window.

| Today Dashboard | My Medications |
| :---: | :---: |
| [![Today with recorded and unrecorded medication cards and a circular summary](docs/screenshots/dashboard-desktop.png)](docs/screenshots/dashboard-desktop.png) | [![Two medication detail cards with sources, actions and intake history below](docs/screenshots/medications-desktop.png)](docs/screenshots/medications-desktop.png) |

| Record Medication Intake | Pain Tracking |
| :---: | :---: |
| [![Desktop intake form with medication choices, quantity, unit, date and time](docs/screenshots/intake-desktop.png)](docs/screenshots/intake-desktop.png) | [![Desktop pain form with an eleven-point intensity scale, location, onset and notes](docs/screenshots/pain-desktop.png)](docs/screenshots/pain-desktop.png) |

#### Mobile

Each image shows the initial 390 × 844 viewport. Scroll the content between the header and bottom navigation to reach the rest of each screen.

| Today Dashboard | My Medications |
| :---: | :---: |
| [![Mobile Today with a progress bar and the first medication card](docs/screenshots/dashboard-mobile.png)](docs/screenshots/dashboard-mobile.png) | [![Mobile medication list with the first example's details and instructions](docs/screenshots/medications-mobile.png)](docs/screenshots/medications-mobile.png) |

| Record Medication Intake | Pain Tracking |
| :---: | :---: |
| [![Mobile intake form with two medication choices and stacked fields](docs/screenshots/intake-mobile.png)](docs/screenshots/intake-mobile.png) | [![Mobile pain report with numbered choices and a location field](docs/screenshots/pain-mobile.png)](docs/screenshots/pain-mobile.png) |

## Design system and accessibility

- [Shared CSS custom properties](src/styles/globals.css) define the palette, typography, spacing, interaction states and SVG presentation. Six local Heebo font files cover Hebrew and Latin.
- The same navigation links form a bottom bar on mobile and a right-hand sidebar on desktop. A progress bar and a circular indicator represent the same recorded count.
- **נגישות** adjusts text from 100% to 200% in five steps. The app remembers text size and reduced motion in the browser.
- Keyboard focus follows route changes, anchors and invalid fields. The text dialog returns focus on close. Reduced-motion settings remove animation and transition durations.

See the [design system](DESIGN.md) for component rules and responsive behavior.

## Architecture

**Current frontend.** React Router selects the page inside a shared shell. The Supabase client verifies identity and reads account-scoped data through Row Level Security. [Part 6](docs/part6.md) covers reporting and profile changes. The diagram below describes the proposed hosted system. Deployment remains future work.

[![Planned MVP architecture showing deployment, the Hebrew RTL client and Supabase Cloud with PostgreSQL access policies](docs/architecture/lifealong-architecture.svg)](docs/architecture/lifealong-architecture.svg)

[Explore the implemented components, routes and reporting flow](docs/architecture.md)

## Technology stack

| Technology | Version | Purpose |
| --- | --- | --- |
| React and React DOM | 19.3.1 | Render reusable JSX components and handle local state. |
| React Router DOM | 7.18.8 | Coordinate routes, selections, fragments and browser history. |
| Supabase JS | 2.121.0 | Authenticate users and access owner-scoped records. |
| Vite | 8.4.4 | Serve development builds and bundle the production frontend. |
| JavaScript and CSS | ES modules and native CSS | Implement form behavior, design tokens, layout and motion. |
| ESLint | 10.17.0 | Check JavaScript, React hooks and refresh rules with zero warnings allowed. |

[Package versions and scripts](package.json) · [Dependency lockfile](package-lock.json)

## Quality assurance

The Part 7 review covered nine routes at ten viewport sizes and two text scales (180 layouts) in headless Chromium. The browser used fictional API responses for account flows. The live service separately rejected guest reads on all six tables. The selected automated accessibility scans complement manual review. See the [release review](docs/release-review.md) for remaining work.

See [Part 6 checks](docs/part6.md) for the database-backed frontend. The historical [desktop review](docs/testing.md#desktop-layout-and-text-controls) covers all four routes, including keyboard navigation, text resizing and the simulated reports. The [QHD review](docs/testing.md#large-desktop-layout) covers the wider workspace and larger text on large displays. The older previews show the layout at the time of those checks.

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

Use Node.js 24 and npm 11. The public demo works without credentials. For the private workspace, follow [account setup and testing](docs/authentication.md). Copy `.env.example` to `.env.local` only if the local file is missing. Supply the project URL and publishable key. Never put a privileged credential in a browser variable.

```sh
npm ci
npm run dev -- --port 3000 --strictPort
```

Open http://localhost:3000/ to try the public demo. Use a confirmed test account for the private dashboard. The public pages work without backend settings.

| Command | Purpose |
| --- | --- |
| `npm ci` | Restore dependencies from the lockfile in a clean install. |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Generate the production assets in `dist/`. |
| `npm run preview` | Serve the latest production build locally after building. |

### Test a fictional report

1. Use the extracted project for this snapshot. Remote branches can differ. Keep the development configuration local. Do not rerun database migrations or seed data on the existing practice project.
2. Open the pain shortcut, select an intensity, location and optional types. Save a fictional entry. Sign out and back in. Check the history and correct your entry.
3. Cancel a deletion first. Confirm deletion only for your own temporary test entry.
4. The Part 7 review covered nine routes at ten viewport sizes and two text scales (180 layouts) in headless Chromium. The browser used fictional API responses for account flows. The live service separately rejected guest reads on all six tables. The selected automated accessibility scans complement manual review. See the [release review](docs/release-review.md) for remaining work.

See [Part 6 checks](docs/part6.md) for intake and schedule cases. Run `node --test tests/*.test.mjs` to check time conversion, categories and daily counts.

## Engineering documentation

| Guide | What it covers |
| --- | --- |
| [Design system](DESIGN.md) | Hebrew typography, color roles and responsive component behavior |
| [Frontend architecture](docs/architecture.md) | Shared shell, route transitions, validation and data boundaries |
| [Development stages](docs/development-stages.md) | Public history and local walkthrough progress |
| [Module 7 ERD](docs/erd.md) | Fields, keys, ownership and relationships |
| [Module 8 verification](docs/part7.md) | Environment checks and review scope |
| [Release review](docs/release-review.md) | Privacy, accessibility and security actions before a pilot |
| [Git workflow](docs/git-workflow.md) | Branches, pull requests and review decisions |
| [Testing](docs/testing.md) | Recorded results, limitations and a manual checklist |
| [DevSecOps roadmap](docs/devsecops-roadmap.md) | Current practices and proposed automation |

## Future roadmap

Future work includes sleep and nighttime disturbance tracking and a combined timeline. Reviewing events together would help patients describe their routine without inferring medical causation. Handling real records requires separate privacy, security and product review.

## Author

**Ido Carmi** · Sole Founder, Product Owner & Developer<br>
LifeAlong — Vibe Coding Course Project
