# Frontend architecture

[Project overview](../README.md) · [Test the behavior](testing.md) · [Design system](../DESIGN.md)

LifeAlong has a public home page, two information pages, two account screens and four protected pages. [App.jsx](../src/App.jsx) handles session state and [PrivateScreens](../src/pages/PrivateScreens.jsx) mounts the authenticated routes after verification. The browser stores the Supabase session and the text-size and motion preferences. Reports are submitted to the development database. Only fictional records belong here.

## Rendering and data

1. [useAccount](../src/components/Auth/useAccount.js) checks the identity with Auth and reads the current profile. The signup trigger creates profiles. The profile dialog updates only the display name. See [authentication](authentication.md).
2. The private workspace is keyed by user ID. [Records](../src/components/Records/Records.jsx) loads the tables required for each route, aborts obsolete requests and provides loading, empty, error and retry states. Private components are lazy-loaded.
3. [The data layer](../src/lib/records.js) scopes queries to the active account and orders results by timestamp and then ID, in pages of 500 records. Writes request the affected row. A rejected operation or missing row cannot produce a success message. Database policies and constraints remain authoritative.
4. [Tracking helpers](../src/lib/tracking.js) map the current instant into the Israel calendar, group quantities by medicine and unit and count linked daily occurrences. [Part 6](part6.md) explains reporting and editing.

## Navigation and interaction

Guests can use the in-memory demo at `/` or open `/login` or `/signup`. The routes `/privacy` and `/accessibility` work both before and after sign-in. Signed-in users enter `/dashboard`. `/medications#history` focuses the intake history after loading. A medication link passes a single account-owned ID to `/intake`. A correction uses the report ID. Switching medicine resets quantity, unit and plan selection. `/pain` includes the report form and its own history. PageFocus resets the heading or fragment on route changes. The shared header and footer maintain the text control and sign-out access.

## Responsive shell

| Responsibility | Below 1024 px | From 1024 px |
| --- | --- | --- |
| Shell | Header, scrollable main area and footer occupy three grid rows. | One grid column holds the sidebar on the right. The other holds the page and text controls. |
| Navigation | Four bottom links can wrap into two columns. | The same links form a vertical list in the sticky sidebar. |
| Scrolling | Short windows switch to document scrolling so the main region remains reachable. | The document scrolls. The sidebar can scroll independently in short windows. |
| Daily count | A native `progress` element exposes the value and accessible label. | A text summary accompanies a decorative SVG ring. The ring is hidden from assistive technology. |

A layout change reuses the same router, form and navigation instances. It does not create a second set of routes or reset an in-progress report. At narrow content widths, the toolbar and heading split into rows even when the shell is in desktop mode.

## Styles, assets and text preferences

[Global CSS](../src/styles/globals.css) defines color, spacing, type and interaction tokens. Six local WOFF2 faces cover Hebrew and Latin at weights 400, 500 and 700 using Unicode ranges and `font-display: swap`. The [font license](../src/assets/fonts/heebo/LICENSE.txt) applies to Heebo.

[Screen styles](../src/styles/screens.css) constrain page width and let card grids adapt to available space. [Footer.css](../src/components/Footer/Footer.css) defines the mobile shell. The first rule in `globals.css` imports [desktop.css](../src/styles/desktop.css) under `(min-width: 1024px)`. This condition controls when the rules apply. A production bundler can include them in the same CSS file.

The [design system](../DESIGN.md#token-architecture) has 198 unique custom properties. Root tokens supply shared values, the desktop shell adds scoped values, and reduced-motion and sidebar focus rules override inherited values. Media and container thresholds remain literal CSS lengths. React updates the text preference without switching stylesheets.

The sidebar uses [waves](../src/assets/waves.webp), the banner uses [a lake](../src/assets/lake.webp) and medication tiles use [a capsule](../src/assets/capsule.svg). CSS positions these local images on decorative pseudo-elements. The [landscape SVG](../src/assets/landscape.svg) is retained separately. The infinity mark and progress ring use inline SVG so their colors can inherit the shared presentation tokens.

The [native text-size dialog](../src/components/TextSizeControl/TextSizeControl.jsx) cycles Tab focus among its controls and returns focus to the trigger on close. It changes `--text-scale` in 25-point steps from 100% to 200%. The control reads `lifealong.textSize`, defaults to 100% for missing or invalid values and retains changes in memory if writing fails.

[Check keyboard, focus and reporting behavior](testing.md#manual-review-checklist) · [View the application](../README.md#application-preview)
