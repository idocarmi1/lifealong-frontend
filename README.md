# LifeAlong

**A Hebrew, right-to-left frontend for reviewing a daily medication schedule and recording personal reports.**

Developed by **Ido Carmi** for the Vibe Coding course, Lesson 6. The demo starts with a single question a patient might ask at the end of the day. Which intakes have I already recorded? The dashboard shows a fixed example of two planned medications and one recorded intake.

> **Use fictional data only.** This is a course demonstration. The forms simulate submission and retry. They do not send or save reports, update the daily totals or provide medical advice.

## Run locally

Use Node.js 24 and npm 11, the versions used for the development checks. From the directory containing `package.json`, run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The root path redirects to `/dashboard`. No account, API credentials or environment file are required.

## Explore the four screens

| Screen | Route | What to try |
| --- | --- | --- |
| [Today](src/pages/TodayDashboard.jsx) | `/dashboard` | Compare the two medication cards. Open `/dashboard?demo=empty` to see the empty state. |
| [My medications](src/pages/MyMedications.jsx) | `/medications` | Review the example details. Select History in the bottom bar to reach `/medications#history`. |
| [Record intake](src/pages/RecordMedicationIntake.jsx) | `/intake` | Follow a medication card or open `/intake?med=b` to preselect the second example. Changing medication clears the previous intake fields. |
| [Pain report](src/pages/PainTracking.jsx) | `/pain` | Choose a self-reported intensity from 0 to 10, enter a location and time, and optionally add notes. |

The add and edit controls explain the limits of the demo. There is no account system or backend. Only the text-size preference is written to local storage, under `lifealong.textSize`.

## Review a complete interaction

1. Open **Today** and choose the intake action on the second medication card.
2. Submit the incomplete form. Focus moves to the first invalid field and a message appears beside it.
3. Complete the form with fictional values. Enter `03122026` and `1345` and leave each field. The display changes to `03/12/2026` and `13:45`.
4. Expand **בדיקת מצבי שמירה** and choose **ללא חיבור** to simulate an offline submission. The form keeps its values. Select the retry action to return to Today.
5. Open **נגישות** in the header, increase text size and press Escape. Reload the page to check that the size persists.

## Implementation

React and Vite render the interface. React Router handles navigation and browser history. Shared [components](src/components/) use the [design system](DESIGN.md) and [CSS variables](src/styles/globals.css). The app loads Heebo locally under the [SIL Open Font License](src/assets/fonts/heebo/LICENSE.txt). All example records live in [demo.js](src/data/demo.js).

## Development checks

```sh
npm run lint
npm run build
npm run preview
```

The preview command serves the production build locally. Check all four routes at 375px and desktop widths, then repeat with larger text. Test keyboard navigation, browser Back and Forward, invalid dates, failed submissions and retry. The layout supports five text sizes from 100% to 200%.

## Course edition

This repository preserves 12 frontend changesets in development order, with their original author dates and commit subjects. The course export uses a GitHub no-reply address, adapts the contributor instructions and omits private planning files and merge history. Its commit identifiers differ from the originals. A separate documentation commit adds this guide.

Development guidance is in [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md).
