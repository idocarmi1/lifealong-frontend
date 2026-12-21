# Frontend architecture

[Project overview](../README.md) · [Test the behavior](testing.md) · [Design system](../DESIGN.md)

LifeAlong renders four pages inside one browser application. The URL identifies the current view and optional medication selection. Form entries stay in the current form. The only preference written to browser storage is text size.

## Implementation boundary

The four pages run in a browser with [fixed example data](../src/data/demo.js). There is no application server, account session or database in this build. [The planned MVP diagram](architecture/lifealong-architecture.svg) covers future Vercel hosting, Supabase Auth and API access, and PostgreSQL with account-level Row Level Security. The diagrams below describe the frontend that runs today.

## Rendering and components

[The HTML document](../index.html) sets Hebrew and RTL direction. [main.jsx](../src/main.jsx) imports the global stylesheet and mounts `App` in React `StrictMode`. [App.jsx](../src/App.jsx) wraps the shell in `BrowserRouter` and imports the shared screen layout. The shared `.app-shell` keeps the header and navigation mounted. Only the view inside `main` changes with the route.

```mermaid
flowchart TB
    Entry["index.html and main.jsx"] -->|Mount| App["App and BrowserRouter"]
    App -->|Location changes| Focus["PageFocus"]
    App -->|Persistent header| Nav["Navbar"]
    App -->|Active view| Routes["Routes in main"]
    App -->|Shared navigation| Foot["Footer · bottom bar or sidebar"]
    Nav -->|Text controls| Size["TextSizeControl"]
    Size <-->|Text size only| Store["localStorage"]
    Routes -->|/dashboard| Today["Today Dashboard"]
    Routes -->|/medications| Med["My Medications"]
    Routes -->|/intake| Intake["Record Medication Intake"]
    Routes -->|/pain| Pain["Pain Tracking"]
    Today -->|Summary view| Card["MedicationCard"]
    Med -->|Detailed view| Card
    Intake -->|Intake fields| Report["Report"]
    Pain -->|Pain fields| Report
```

| Source | Responsibility |
| --- | --- |
| [Navbar](../src/components/Navbar/Navbar.jsx) and [TextSizeControl](../src/components/TextSizeControl/TextSizeControl.jsx) | Render the text-size trigger and dialog. The shared `Brand` component appears in the header on mobile and the sidebar on desktop. |
| [Footer](../src/components/Footer/Footer.jsx) | Link to Today, Medications, Record and History. On Pain, the Record link uses `aria-current="location"`. |
| [Shared](../src/components/Shared/Shared.jsx) | Provide page headings, links or buttons, icons and information banners. Secondary pages include a link back to Today. |
| [MedicationCard](../src/components/Medication/MedicationCard.jsx) | Show the name and purpose. Today uses the default status and intake summary. My Medications supplies detailed content as children. |
| [Report](../src/components/Report/Report.jsx) | Share date and time fields, validation, error descriptions, scenario selection and completion between both forms. |

## Navigation and interaction

The diagram follows the main reporting paths. Rectangles with route names represent pages. Other nodes describe actions, decisions or sections inside a page.

```mermaid
flowchart TB
    Start(["Root or unmatched path"]) -->|Replace URL| D["Today Dashboard"]
    D -->|View medications| M["My Medications"]
    M -->|History link| H(["Focus history section on this page"])
    D -->|Quick action or card| I["Record Medication Intake"]
    M -->|Intake action| I
    D -->|Pain shortcut| P["Pain Tracking"]
    I -->|Submit| V{"Valid fields?"}
    P -->|Submit| V
    V -->|No| E(["Focus field and show error"])
    E -->|Correct and resubmit| V
    V -->|Yes| S{"Selected scenario"}
    S -->|Offline or pending| R(["Keep entries and focus retry"])
    R -->|Retry in normal mode| Done(["Simulated completion"])
    S -->|Normal| Done
    Done -->|Replace URL and show status| D
```

- **[Today Dashboard](../src/pages/TodayDashboard.jsx)** reads `demo=empty` to replace the summary and medication cards with an empty state. Its add action links to `/medications#add`, which opens an explanation.
- **[My Medications](../src/pages/MyMedications.jsx)** contains the history list. From any page the footer's History link goes to `/medications#history`. The history heading and list belong to this route. Add and edit controls cannot mutate records.
- **[Record Medication Intake](../src/pages/RecordMedicationIntake.jsx)** preselects only a single recognized `med` value. Missing, unknown or duplicate values leave the group unselected. Selecting a radio option replaces the query string. A location key remounts `Report` so earlier quantities cannot follow a different selection through Back or Forward. An explicit radio change restores focus to that option.
- **[Pain Tracking](../src/pages/PainTracking.jsx)** opens from the Today shortcut. The 0–10 scale is a personal report. It has no diagnostic meaning.

After navigation, `PageFocus` updates the document title and focuses the matching fragment or the page heading. A fragment scrolls into view. Otherwise the page and main scroll positions return to the top. Cancel links return to Today without a completion flag. A resize handler scrolls a focused control into view when the scroll container changes. A `ResizeObserver` also keeps a focused fragment in view as fonts or text preferences change the layout.

## Data and validation

[demo.js](../src/data/demo.js) exports two example medications and three history entries. Today and My Medications read the medication list. My Medications also reads the history entries. Intake looks up the selected example by ID. Today counts medications whose `recorded` flag is true and divides by the number of examples to calculate the rounded percentage. The empty state skips this calculation. Simulated submissions leave the flags and history unchanged.

1. `Report` prevents a native submission. It checks browser validity and custom rules in form order. Intake requires a medication, positive quantity and unit. Pain requires a selected intensity, including zero as a valid choice, and a nonblank location. Notes are optional.
2. Both forms require a calendar date and a 24-hour time. On blur, valid numeric input becomes `DD/MM/YYYY` and `HH:MM`. Checking the year, month and day against a UTC date rejects calendar rollover.
3. The first invalid field gets focus. Its group receives `aria-invalid` and `aria-describedby` pointing to the inline alert. Existing example descriptions are retained. Editing the affected field clears the error.
4. Offline and pending are selectable simulations. The mounted form retains entries and focuses retry. Retry completes the simulation directly. Normal submission and retry replace the current location with `/dashboard` and pass `simulated: true` in router state. A status message explains that nothing was saved. No report payload leaves the browser.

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
