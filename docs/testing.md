# Testing and quality assurance

[Project overview](../README.md) · [Architecture](architecture.md) · [Git workflow](git-workflow.md)

**Historical frontend baseline, before backend integration.** For the current practice project follow [Part 6](part6.md) and [Part 7](part7.md). The rest of this document applies to the old demo only. Use fictional entries throughout. A successful submission should return to Today with the demo notice and the original progress value. A changed medication count or a saved report would be a regression.

## Large desktop layout

The QHD review compared the original layout at `d7b784c`, a wider layout and the adopted layout with larger type and spacing. ESLint and the production build passed. Chrome Headless Shell 159 on Linux passed 280 route, viewport and text-size comparisons across the three layouts. All 84 comparisons at widths up to 1920px retained the original element geometry. The adopted layout also passed 24 keyboard journeys and 12 simulated form scenarios.

For a manual comparison, use 100% browser zoom, a 16px browser default and 100% app text. Measure the browser viewport, excluding the browser toolbar.

| Viewport | Content width | Side gutters | Form width |
| --- | ---: | ---: | ---: |
| 1920 × 1080 | 1280px | 190px each | 800px |
| 2240 × 1100 | 1360px | 310px each | 800px |
| 2560 × 1274 | 1440px | 430px each | 800px |

The right sidebar occupies another 260px. At 2560 × 1274, check that the medication history ends above the fold at 100% text. Confirm that both save buttons are visible on the initial report screens. At 200% text, allow vertical scrolling and check that Tab reaches all controls. Native Windows, Edge and Safari checks remain separate from these Linux results.

## Desktop layout and text controls

ESLint and the production build passed. The earlier desktop review at `d7b784c` used Chrome Headless Shell 159, Firefox 153 and WebKit 26.5. The desktop previews use a 1440 × 900 viewport.

| Check | Result | Coverage |
| --- | --- | --- |
| Layout | 672/672 | Four routes, 28 window sizes from 320 to 1920 px wide, 100% and 200% app text, three engines. Checked RTL, overflow, clipping and control height. |
| Forms | 36/36 | Intake and pain, including completion, simulated offline and pending states with retry. |
| Navigation | 6/6 | Navigation at both text sizes in all three engines. |
| Keyboard | 36/36 | Keyboard journeys on all four routes, including narrow windows and enlarged text. |
| axe-core | 20 scans with no reported violations | Chrome at 1440 and 320 px, including the open text dialog and form validation errors. |

The accessible names `A− הקטנת הטקסט` and `A+ הגדלת הטקסט` start with the visible labels. The browser accessibility tree exposed both names on all four routes. The 44 Chrome screenshots matched the pre-label-change captures.

Manual checks remain for screen reader pronunciation, voice activation and contrast that axe-core could not resolve. The Linux runs do not establish WCAG conformance or cover native Windows scaling, Microsoft Edge or Safari.

## Stage 6K.1 results

The [design token refactor](https://github.com/idocarmi1/lifealong-frontend/commit/6ddacaca229804077b21d40546861957352b214a) was checked against the [desktop implementation](https://github.com/idocarmi1/lifealong-frontend/commit/5ac8bc36c33d0cc858049545efeca4a1b88b610b). The local review used Chromium 156 on Linux, Hebrew locale, device scale factor 1 and the production build. ESLint and the build passed. The reviewed browser runs produced the following results.

| Check | Result | Scope |
| --- | --- | --- |
| Responsive layouts | 340/340 | Four routes × 17 window sizes × five text settings. Checked RTL, horizontal overflow, clipping, control placement and navigation. |
| Mobile comparisons | 32/32 | Four screens at 375 × 812 and 390 × 844, at 100% and 200%, at the top and end of the content. |
| Desktop comparisons | 40/40 | Four screens at five desktop sizes, each at 100% and 200%. |
| Full-page comparisons | 8/8 | Four desktop pages at 1586 px wide, in both text sizes. |
| Computed styles and geometry | 1,104,432 matching values | Compared dimensions, spacing, colors, type, gradients, shadows and other properties. |
| Interaction states | 48/48 | Compared focus, hover, pressed states, text controls, inline errors and SVG gradient stops. |
| Form scenarios | 24/24 | Intake and pain forms at 375 and 1440 px, two text sizes, normal completion, offline and pending simulations with retry. |
| Anchor navigation | 24/24 | Checked the History and Add sections at six widths and two text settings. |
| Pointer and navigation | 16/16 | Exercised navigation targets, pointer actions and screen changes. |
| Short-window scrolling | 48/48 | Four routes × six short windows × two text sizes. Checked reachability from header to navigation. |
| Additional keyboard journeys | 12/12 | Closed the text dialog, tabbed to Medications, activated the link and checked heading focus. |

**Visual comparison method.** The 80 controlled pairs covered 85,447,846 decoded RGBA pixels with zero changed pixels. The review used identical demo data and scroll positions, waited for local fonts and animations, and applied no resizing, masking or tolerance. Separate checks covered empty data, reduced motion, browser Back and Forward, and retained form values after a simulated failure.

**Layout matrix.** The text settings were 100%, 125%, 150%, 175% and 200%. Window sizes are in CSS pixels.

| Group | Width × height |
| --- | --- |
| Mobile, tablet and transition | 320×640, 375×812, 390×844, 430×932, 768×1024, 1023×768 |
| Desktop | 1024×768, 1280×800, 1440×900, 1586×992, 1920×1080 |
| Short windows | 1024×300, 1280×320, 1586×360, 320×256, 375×300, 568×320 |

### Limits and observations

- In a direct-load run, 79 of 80 images matched. The native unit selector on Intake at 1920 × 1080 and 100% showed a one-pixel vertical text shift affecting 255 pixels. The variation also occurred on the baseline. Matched asset caching and navigation after font loading both produced identical pairs. A cold load can still differ from a warm one.
- An earlier keyboard run timed out waiting for Medications after the text dialog closed. The unchanged scenario passed on rerun. The twelve additional journeys above also passed.
- Browser coverage was limited to Chromium on Linux. Physical devices, Firefox, Safari and external screen readers were not tested. This review provides no formal accessibility certification.

### What you can run from this repository

After [local setup](../README.md#getting-started), run `npm run lint` and `npm run build`. Use `npm run preview` for the checklist below. The browser automation and comparison scripts used for these historical measurements ran outside the public repository. There is no `npm test` script or CI job for these results.

## Previously reported Lesson 6 results

The earlier development review reported **200 successful Chromium layout cases** across four screens, ten viewport sizes and five text settings (100%, 125%, 150%, 175%, 200%). The checks included narrow and short screens. This count describes the historical run.

Earlier checks also covered ESLint, the production build, navigation, validation, browser history, keyboard focus, simulated failures and retry. Review exposed three issues that were corrected before publication.

| Finding | Expected behavior after the fix |
| --- | --- |
| Selection and URL could diverge | Back and Forward select the medication in the URL without carrying over a previous quantity. |
| Validation feedback was hard to locate | Focus moves to the first invalid control and the visible message is associated with the field. |
| Date and time presentation depended on locale | Numeric input normalizes on blur to `DD/MM/YYYY` and 24-hour `HH:MM`. |

The subsequent public export passed `npm ci`, lint and build checks. Its publication review compared the 13 commits and 36 files to the sanitized bundle.

## Stage 6A checks

The documentation review used the [public baseline](https://github.com/idocarmi1/lifealong-frontend/commit/5392b1a07fde620b337566239bd22da2099cb59a), Node.js 24, npm 11 and Chromium 156. Existing dependencies were available. The browser ran the local Vite production preview. The checks used an external browser session without adding a test runner to the application.

| Check | Result and scope |
| --- | --- |
| Static checks and production output | ESLint and Vite build passed. The build contained HTML, JavaScript, CSS and six WOFF2 files. No documentation or screenshots were bundled. |
| Responsive layout | All four routes passed at widths of 375 and 1440 px, each at 100% and 200% text. These 16 combinations checked Hebrew RTL, titles and horizontal overflow in the document and main area. |
| Keyboard and navigation | The root redirected to Today. The text dialog opened from the keyboard, reached 200%, closed with Escape and restored focus. Size persisted on later loads. History focused the section inside My Medications. The empty-state link opened the add explanation. |
| Selection | Back and Forward restored the selected medication and cleared the quantity after switching examples. |
| Both forms | At both widths and default text size, missing fields produced linked alerts. Negative quantity, blank location, invalid dates and invalid times were rejected. Numeric formatting, normal completion, offline and pending scenarios, retained date and time, and retry passed. |
| Screenshots | Eight historical captures were visually reviewed at 390 and 1440 px widths. The mobile images show the initial viewport. Desktop heights fit the page content. Chromium used local Heebo for Hebrew headings and the English brand. |
| Browser diagnostics | No console errors, warnings, failed HTTP responses or external requests were observed in the exercised flows. |

This focused run did not repeat the entire historical matrix. It does not establish cross-browser support, assistive technology compatibility, automated coverage or accessibility certification.

## Manual review checklist

### Prepare the environment

- [ ] Follow [local setup](../README.md#getting-started). Run `npm run lint` and `npm run build`, then `npm run preview`. Open the printed URL in a clean browser profile.
- [ ] Open Console and Network. Check for exceptions, warnings, failed assets and off-site requests. Confirm Hebrew and Latin font files load from the application origin.
- [ ] Use 375 px and desktop widths. Repeat the main routes at 100% and 200% using the application's text-size dialog.

### Routes and focus

- [ ] Visit `/`. Expect `/dashboard`, one recorded intake out of two and two medication cards. Try `/dashboard?demo=empty` and follow the add link to `/medications#add`.
- [ ] Follow History in the bottom bar or desktop sidebar. Expect `/medications#history`, a focused history heading and three example entries. Open an edit disclosure and check that it explains the demo limitation.
- [ ] Visit `/intake?med=a`. Activate Record in the footer, select the second medication and enter `3`. Press browser Back and then Forward. Expect A then B, an empty quantity in both cases and a matching query string.
- [ ] Try `/intake?med=unknown` and `/intake?med=a&med=b`. Neither should preselect an option.
- [ ] Open `/pain` from the Today shortcut. Use the keyboard to select an intensity. Cancel should return to Today.

### Validation and simulated submission

- [ ] Submit each form empty. Confirm the first invalid control receives focus, the inline alert is visible and `aria-describedby` references it. Correct the field and check that the message clears.
- [ ] For intake, reject zero and negative quantities. Choose a positive example quantity and the demo unit. For pain, try 0 and 10, reject a whitespace-only location and leave notes empty.
- [ ] Reject `31/04/2026`, `29/02/2025`, `24:00` and `13:60`. Accept `29/02/2024`. Type `03122026` and `1345` and tab out to check `03/12/2026` and `13:45`.
- [ ] Submit valid examples in normal mode. Repeat with offline and pending under **בדיקת מצבי שמירה**. Check preserved inputs, focus on retry and the unchanged dashboard after retry.
- [ ] Confirm that no report request was sent. Check local storage for the text-size preference only.

### Responsive layout and motion

- [ ] Compare 1023 px with 1024 px. Confirm the same four links move from the bottom bar to the right sidebar. Keep the time field focused while resizing and check its value.
- [ ] On Today, compare the mobile progress bar with the desktop ring. Both should convey one recorded intake out of two. Check the lake, waves and capsule on desktop.
- [ ] Enable reduced motion and reload. Check that entry and ring animation durations and control transitions are zero. Hover and keyboard focus should still give visible feedback.

### Readability and keyboard access

- [ ] Open **נגישות** with Enter, cycle through controls with Tab and Shift+Tab, increase the size, press Escape and reload. Check focus restoration before reloading and persistence afterwards.
- [ ] Confirm that text and controls remain reachable without horizontal scrolling. Try a short viewport such as 320 × 256 and scroll from the header to all four navigation links.
- [ ] Restore 100% and check reading order, visible focus, Hebrew labels and left-to-right numbers. Record the route, dimensions, text setting and reproduction steps for any issue.
