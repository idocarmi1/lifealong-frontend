# Testing and quality assurance

[Project overview](../README.md) · [Architecture](architecture.md) · [Git workflow](git-workflow.md)

Use fictional entries throughout. A successful submission should return to Today with the demo notice and the original progress value. A changed medication count or a saved report would be a regression.

## Previously reported Lesson 6 results

The earlier development review reported **200 successful Chromium layout cases** across four screens, ten viewport sizes and five text settings (100%, 125%, 150%, 175%, 200%). The checks included narrow and short screens. This figure describes a historical run. It is neither a coverage percentage nor a count of tests committed to this repository.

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
| Screenshots | Eight [captures](../README.md#application-preview) were visually reviewed at 390 and 1440 px widths. The mobile images show the initial viewport. Desktop heights fit the page content. Chromium used local Heebo for Hebrew headings and the English brand. |
| Browser diagnostics | No console errors, warnings, failed HTTP responses or external requests were observed in the exercised flows. |

This focused run did not repeat the entire historical matrix. It does not establish cross-browser support, assistive technology compatibility, automated coverage or accessibility certification.

## Manual review checklist

### Prepare the environment

- [ ] Follow [local setup](../README.md#run-locally). Run `npm run lint` and `npm run build`, then `npm run preview`. Open the printed URL in a clean browser profile.
- [ ] Open Console and Network. Check for exceptions, warnings, failed assets and off-site requests. Confirm Hebrew and Latin font files load from the application origin.
- [ ] Use 375 px and desktop widths. Repeat the main routes at 100% and 200% using the application's text-size dialog.

### Routes and focus

- [ ] Visit `/`. Expect `/dashboard`, one recorded intake out of two and two medication cards. Try `/dashboard?demo=empty` and follow the add link to `/medications#add`.
- [ ] Follow History in the bottom navigation. Expect `/medications#history`, a focused history heading and three example entries. Open an edit disclosure and check that it explains the demo limitation.
- [ ] Visit `/intake?med=a`. Activate Record in the footer, select the second medication and enter `3`. Press browser Back and then Forward. Expect A then B, an empty quantity in both cases and a matching query string.
- [ ] Try `/intake?med=unknown` and `/intake?med=a&med=b`. Neither should preselect an option.
- [ ] Open `/pain` from the Today shortcut. Use the keyboard to select an intensity. Cancel should return to Today.

### Validation and simulated submission

- [ ] Submit each form empty. Confirm the first invalid control receives focus, the inline alert is visible and `aria-describedby` references it. Correct the field and check that the message clears.
- [ ] For intake, reject zero and negative quantities. Choose a positive example quantity and the demo unit. For pain, try 0 and 10, reject a whitespace-only location and leave notes empty.
- [ ] Reject `31/04/2026`, `29/02/2025`, `24:00` and `13:60`. Accept `29/02/2024`. Type `03122026` and `1345` and tab out to check `03/12/2026` and `13:45`.
- [ ] Submit valid examples in normal mode. Repeat with offline and pending under **בדיקת מצבי שמירה**. Check preserved inputs, focus on retry and the unchanged dashboard after retry.
- [ ] Confirm that no report request was sent. Check local storage for the text-size preference only.

### Readability and keyboard access

- [ ] Open **נגישות** with Enter, cycle through controls with Tab and Shift+Tab, increase the size, press Escape and reload. Check focus restoration before reloading and persistence afterwards.
- [ ] Confirm that text and controls remain reachable without horizontal scrolling. Try a short viewport such as 320 × 256 and scroll from the header to all four footer links.
- [ ] Restore 100% and check reading order, visible focus, Hebrew labels and left-to-right numbers. Record the route, dimensions, text setting and reproduction steps for any issue.
