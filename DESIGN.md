---
name: "LifeAlong — Calm Clinical Care"
description: "Authoritative design system for LifeAlong: accessible, calm, Hebrew-first RTL healthcare interface."
version: "1.0"
status: "Approved responsive design system for the public frontend"
---

# LifeAlong Design System

## 1. Purpose and source of truth

This contract defines visual and accessibility requirements for the Hebrew-first LifeAlong frontend. The [product overview](README.md#product-overview) defines the problem. The [architecture guide](docs/architecture.md) describes the four routes and their behavior.

### Reading the contract

When a visual reference conflicts with an explicit design requirement, the requirement takes precedence. Apply the shared rules at every width and use the layout-specific values below for typography, spacing, shape and elevation.

- Preserve screen structure, navigation, medical boundaries and the purpose of each primary action.
- Use fictional examples throughout development, testing and documentation.
- Bring conflicts to the product owner before changing a value, interaction or requirement.

### Approved Responsive Design System

LifeAlong has two approved layouts within one design system. The original mobile layout and the desktop experience developed in stages 6H and 6I share the same screens, actions and clinical boundaries. The [responsive frontend at `6ddacac`](https://github.com/idocarmi1/lifealong-frontend/commit/6ddacaca229804077b21d40546861957352b214a) uses the 26 original palette colors alongside desktop-specific tokens.

| Design element | Mobile and smaller layouts · below 1024px | Desktop · from 1024px |
| --- | --- | --- |
| Navigation | Bottom navigation with four destinations | Right-hand sidebar with the same four destinations |
| Daily summary | Linear progress bar and recorded count | Circular progress indicator and recorded count on a panoramic lake banner |
| Surfaces | Light surfaces with subtle borders and shadows | Deep navy and teal, layered shadows, approved gradients and decorative artwork |
| Card radius | 12px | 24px |
| Button radius | 12px | 16px for page actions |
| Typography | Base Heebo scale with a 24px heading at 100% | Responsive Heebo scale for the dashboard greeting and secondary page headings |
| Spacing | Base spacing scale with 16px page margins | 16px or 24px group gaps and responsive card padding |

Both layouts preserve Hebrew RTL reading order, a 16px minimum text size, keyboard navigation and visible focus, text scaling from 100% to 200%, and reduced-motion support.

### Token architecture

[globals.css](src/styles/globals.css) defines **199 unique CSS custom properties**. There are 114 names defined on `:root` and 85 additional names scoped to the desktop shell. Reduced-motion, form width, sidebar focus and short-window rules reuse existing names. The source file holds the complete definitions.

| Token family | Examples | Use |
| --- | --- | --- |
| Brand, surface, text and status | `--color-primary`, `--color-on-surface`, `--color-error-container` | Pair foregrounds with their intended surfaces. |
| Type and accessibility | `--font-size-body`, `--text-scale`, `--scaled-root-size`, `--focus-ring` | Scale readable text and identify keyboard focus. |
| Spacing, borders and depth | `--space-4`, `--radius-input`, `--rule`, `--shadow-card` | Keep component dimensions and elevation consistent. |
| Forms and feedback | `--input-border`, `--choice-selected-shadow`, `--error-marker` | Distinguish selection, validation and interaction states. |
| Desktop layout and navigation | `--sidebar-width`, `--desktop-gap`, `--desktop-nav-active-background` | Size the workspace and indicate the current destination. |
| Dashboard and medication cards | `--desktop-summary-background`, `--desktop-ring-size`, `--desktop-status-recorded` | Style the daily summary and recorded state. |
| SVG and motion | `--brand-mark-start`, `--progress-midpoint`, `--duration-surface-max` | Share gradient colors and transition timing. |

Choose an existing token by meaning before adding one. Define new fixed presentation values in the global stylesheet. Keep geometry in SVG paths, layout mechanics in component styles and supported literal thresholds in media and container queries. React sets `--text-scale` from the user's preference.

## 2. Design principles

LifeAlong is a calm, trustworthy, accessible digital health companion for people managing ongoing conditions, initially focused on oncology care.

Apply these principles across the interface.
- Feel calm, respectful, reassuring, and clinically credible.
- Be easy to understand for older adults and people with limited digital confidence.
- Prioritize legibility, clear hierarchy, and simple actions.
- Avoid visual clutter, dense tables, unnecessary decoration, and alarming language.
- Work comfortably on mobile, including use at night.
- Distinguish patient-reported information from documented medical instructions.
- Never imply that the application replaces a doctor, nurse, or other qualified healthcare professional.

## 3. Color system

Use the following tokens consistently. Do not introduce one-off colors without approval.

### Brand and surface colors

| Token | Hex | Intended use |
|---|---|---|
| `primary` | `#153B5B` | Main brand color, headings, structural elements, active navigation, primary buttons |
| `on-primary` | `#FFFFFF` | Text and icons on primary surfaces |
| `primary-container` | `#E9F1FF` | Soft navy-tinted backgrounds |
| `on-primary-container` | `#083252` | Text on primary containers |
| `secondary` | `#159E9A` | Teal accents, selected states, secondary emphasis |
| `on-secondary` | `#00201F` | Text/icons on teal surfaces |
| `secondary-container` | `#D8F6F4` | Soft teal backgrounds |
| `on-secondary-container` | `#003735` | Text on teal containers |
| `tertiary` | `#65CFC7` | Subtle highlights, progress indicators, supportive accents |
| `on-tertiary` | `#00201F` | Text/icons on tertiary surfaces |
| `surface` | `#F5F8FA` | Main application background |
| `on-surface` | `#243746` | Main text |
| `surface-container-lowest` | `#FFFFFF` | Cards and raised content surfaces |
| `surface-container-low` | `#EDF1F9` | Secondary surface areas |
| `surface-container` | `#E4EBF2` | Subtle grouped surface areas |
| `on-surface-variant` | `#4D6171` | Secondary text |
| `outline` | `#73777E` | Input and component outlines where stronger definition is needed |
| `outline-variant` | `#C3C7CE` | Subtle borders and dividers |

### Semantic colors

| Token | Hex | Intended use |
|---|---|---|
| `success` | `#237A57` | Confirmed successful actions only |
| `on-success` | `#FFFFFF` | Text on success surfaces |
| `success-container` | `#E3F5EC` | Soft success background |
| `on-success-container` | `#003824` | Text on success container |
| `error` | `#B42318` | Validation errors and failed actions |
| `on-error` | `#FFFFFF` | Text on error surfaces |
| `error-container` | `#FFEDEA` | Soft error background |
| `on-error-container` | `#690001` | Text on error container |

### Color usage rules

- Mobile primary actions use `primary` with `on-primary` text. Desktop page actions use the approved desktop surface and text tokens.
- Secondary actions use a light surface or a teal outline. Do not make teal the default primary-button fill.
- Use teal and tertiary colors for selected states, supportive emphasis, and progress—not as decoration everywhere.
- Use semantic success and error colors only for their stated meanings.
- Do not communicate status by color alone. Include text or an icon as well.
- Maintain sufficient contrast for every actual foreground/background pairing. Do not assume that every palette color is suitable for text on every surface.

### Desktop colors and gradients

The sidebar runs from deep navy `#002036` to `#013147`. White navigation text and a pale teal subtitle sit on this surface. The active link uses a mint gradient, a teal edge and dark ink. The edge marks the current location. The link also carries `aria-current`. Keep decorative accents out of clinical feedback.

The workspace uses a light layered background. The banner, cards, status badges and primary actions have separate surface tokens. The recorded state combines a check, a time and a green surface. The unrecorded state combines a clock, a label and a neutral surface. Preserve the text in both cases.

## 4. Typography

**Heebo** is the primary typeface. Six [local WOFF2 files](src/assets/fonts/heebo/) cover Hebrew and Latin at weights 400, 500 and 700. Unicode ranges choose the subset. `font-display: swap` allows the Arial and sans-serif fallbacks while fonts load. The [font license](src/assets/fonts/heebo/LICENSE.txt) covers the bundled typeface.

### Base typography roles

| Role | Font | Size | Weight | Line height |
|---|---|---:|---:|---:|
| Heading | Heebo | 24px | 700 Bold | 32px |
| Body | Heebo | 18px | 400 Regular | 28px |
| Caption / Label | Heebo | 16px | 500 Medium | 22px |
| Supporting body | Heebo | 16px | 400 Regular | 24px |

Additional hierarchy may use Heebo at 20px or 22px, provided it does not reduce the required readability or create inconsistent screen hierarchy.

### Responsive desktop typography

At a 16px browser default and 100% text, for desktop viewports up to 1920px wide, the dashboard greeting ranges from 32px to 36px with the window width. Other page titles use 32px. Desktop section headings use 24px, with 22px for medication and shortcut sections on short dashboards. The daily summary title remains 24px. Medication names use 20px on both Today and My Medications. Body and supporting text remain 18px and 16px respectively.

For windows wider than 1920px and taller than 880px, increase type and spacing gradually using both available dimensions. At 2560 × 1200 and above, page titles reach 40px, sections 26px and medication names 22px. Labels and supporting copy reach 18px, matching the existing body text. These measurements assume a 16px browser default and 100% text.

Use the same roles across desktop widths. At 1440 × 900, increasing the text preference from 100% to 200% changes the greeting from 36px to 72px and medication titles from 20px to 40px. Let content wrap and scroll at larger settings.

### Typography rules

- No text smaller than 16px in the patient-facing interface.
- Use clear hierarchy: page heading, section heading, field label, value, supporting explanation.
- Labels must be visible above inputs. Do not rely on placeholders as the only label.
- Use `font-variant-numeric: tabular-nums` for times and dates where it improves alignment.
- Use a consistent Israeli date format: `DD/MM/YYYY`.
- Use 24-hour time format: `HH:MM`.
- Avoid long paragraphs. Break instructions into short, readable sentences.

## 5. Layout, spacing, and responsive behavior

### Responsive approach

- Mobile-first design. Use the [actual captures](README.md#application-preview) to review both layouts.
- Reference viewports are 1440 × 900 for desktop and 390 × 844 for mobile.
- Single-column layout on narrow screens.
- All screens use Hebrew language and right-to-left direction.
- Use `lang="he"` and `dir="rtl"` at the application level, with explicit direction handling for mixed Hebrew/English content where necessary.
- Content must remain usable on larger screens without stretching text into excessively wide lines.

### Layout behavior

| Condition | Current behavior |
| --- | --- |
| Below 1024 px | The top bar holds the brand and text-size control. The main region normally scrolls between the header and bottom navigation. The footer accounts for the device safe area. |
| Narrow navigation container | Below 18em of available inline space, the four destinations wrap into two columns. |
| Short mobile window | The shell lets the document scroll and releases the sticky header so the main area stays reachable. The exact height conditions live in `globals.css`. |
| From 1024 px | The document scrolls. The same footer navigation becomes a sticky right sidebar, 240–260px wide at the default text size and 304–324px at 200%. Short windows reduce decorative spacing before the sidebar needs to scroll. The accessibility control stays at the top of the content column. |
| Desktop workspace below 38rem | The heading moves below the toolbar controls. Card and form grids adapt to the available width as text grows. |

### Desktop report forms

Center each report in the available workspace and limit it to 50rem (800px at the default text size). The mobile width limit remains 40rem. Use the workspace width relative to the current text size to decide which controls fit together.

- From 38rem, show the two medication choices side by side. Keep the guidance and any validation message above both choices.
- From 46rem, place pain location, date and time on one line in Hebrew reading order. Keep the pain scale left to right and the optional notes across the full card.
- From 38rem, the collapsed demo selector, Save and Cancel share a row. The expanded selector and any retry message occupy their own rows before the actions.
- Keep all fields, guidance and actions in document flow. When text grows or feedback appears, allow vertical scrolling. The visual order must follow the keyboard order. Reveal the focused field with minimal scrolling, and keep validation messages in view when reporting errors.

### Spacing scale

The spacing scale uses a 4px base unit.

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Micro-alignment |
| `space-2` | 8px | Compact spacing |
| `space-3` | 12px | Small component gaps |
| `space-4` | 16px | Standard spacing and page margins |
| `space-6` | 24px | Card groups and section spacing |
| `space-8` | 32px | Major layout separation |
| `space-10` | 40px | Section separation |

### Spacing guidance

- Standard horizontal page margin: 16px on mobile.
- Separate cards and form groups by 16px–24px.
- Use 4px only for small optical adjustments, not as the default gap between major elements.
- Keep spacing consistent across all screens.

## 6. Shape, borders, and elevation

### Base border radii

| Element | Radius |
|---|---:|
| Input fields | 8px |
| Compact chips and badges | 8px |
| Cards | 12px |
| Buttons | 12px |
| Full navigation pills, if used | 9999px |

### Base borders and shadows

- Cards use a white surface, a subtle `outline-variant` border where needed, and 16px internal padding.
- Use a subtle ambient shadow: `0 2px 8px rgba(21, 59, 91, 0.06)`.
- Prefer surface contrast and subtle borders over heavy shadows.
- Do not use glassmorphism, heavy drop shadows, decorative accent stripes, or excessive gradients.
- Inputs must have a visible boundary and a clear focus state.

### Desktop sizing and elevation

The [desktop stylesheet](src/styles/desktop.css) uses 24 px corners on cards and the banner, and 16 px on page actions. Dashboard card padding adapts from the 16 px base to the desktop gap. Desktop sections use a 24 px gap, reduced to 16 px on dashboards with a daily summary at heights up to 55rem. Content uses 24–32 px side insets before centering. At the default text size the width limit grows from 1280px at a viewport width of 1920px to 1440px at 2560px. With enough height, the vertical section gap grows to 32px, the banner minimum height to 202px and the minimum height for action buttons and form inputs to 52px. Keep the sidebar and form width rules unchanged. Raised surfaces use a light two-layer shadow. Active navigation, hover feedback and the capsule illustration each have a separate shadow token.

Apply these desktop values from 1024px. Keep the base card and button radii on smaller screens. Use the approved gradients and shadows only on their designated surfaces.

## 7. Component styling

### Buttons

- Minimum height: 48px.
- Minimum touch target: 48px in both dimensions where practical.
- Follow the primary action colors for the active layout in section 3.
- Secondary button: light background or transparent background with a teal outline and readable dark text.
- Use concise Hebrew action labels that describe the action, such as "שמירת דיווח", "ביטול", or "תיעוד נטילה".
- Provide visible hover, pressed, focus, disabled, and loading states where applicable.
- Do not rely on color alone to communicate a button's state.

### Cards

The following rules apply to mobile and smaller layouts. Section 6 defines the approved desktop sizing and elevation.

- White background on the `surface` canvas.
- 12px radius.
- 16px internal padding.
- Use a clear title and consistent grouping of related information.
- Keep medication name, dose, schedule, and source information visually distinct.
- Avoid presenting dense medical details as a single uninterrupted paragraph.

### Input fields

- Minimum height: 48px.
- 8px radius.
- Label positioned above the field.
- Placeholder is supplementary and never replaces the label.
- Use a visible focus indicator.
- Show validation messages close to the relevant field, in plain Hebrew.
- Preserve entered values when validation fails, where safe and appropriate.

### Alerts and information banners

- Use neutral information styling for explanatory guidance.
- Use success styling only after a confirmed successful action.
- Use error styling for an actual validation or action failure.
- Keep messages short, calm, and actionable.
- Medical disclaimers must not be styled like emergency warnings.

### Navigation

- Keep bottom navigation visible during ordinary mobile scrolling. Allow document scrolling in short windows as described in section 5.
- Keep the four approved navigation areas in this order.
  1. היום
  2. תרופות
  3. תיעוד
  4. היסטוריה
- Each area includes an icon and a Hebrew label.
- Clearly distinguish the active destination using the primary color and/or teal accent.
- Keep labels readable and touch targets large.
- Do not add destinations or change navigation behavior without product approval.

The [same four links](src/components/Footer/Footer.jsx) appear in both layouts. History moves to a section of My Medications. Pain Tracking is reached from Today and marks Record as the current location. A visible keyboard outline uses navy on light surfaces and white in the sidebar.

### Daily summary and artwork

- The mobile summary uses a labeled native progress bar. The desktop summary uses a panoramic lake banner and an SVG ring. Both count the fictional medications marked as recorded. The count conveys no clinical target or permission to take medication.
- Keep the desktop count in text. The ring and its percentage are hidden from assistive technology to avoid a duplicate announcement.
- [Lake](src/assets/lake.webp), [waves](src/assets/waves.webp) and [capsule](src/assets/capsule.svg) are local decorative assets applied by CSS. The [landscape illustration](src/assets/landscape.svg) is retained separately and is unused in the current four views.
- The infinity mark is inline SVG in [Brand](src/components/Navbar/Navbar.jsx). Use its existing gradient and path. The mobile header shows the wordmark. The sidebar shows the mark and wordmark together.

### Text size and feedback

The [text-size dialog](src/components/TextSizeControl/TextSizeControl.jsx) offers 100%, 125%, 150%, 175% and 200%. Keep the value visible, identify limits with `aria-disabled` and return focus to the trigger on close. Tab and Shift+Tab cycle inside the open dialog. Only the size preference is stored. If storage is unavailable, the current session retains the selection in memory.

Hover and keyboard focus provide visible feedback. Pressed actions change appearance briefly. Underlined, bold labels reinforce selected pain values. Keep inline errors associated with the first invalid control and preserve valid entries during retry. The pending scenario simulates an unconfirmed save, with an explicit retry action.

## 8. Motion and interaction

- Motion is minimal, calm, and purposeful.
- Button and focus state transitions: 120ms, `ease-out`.
- Surface entry transitions: up to 200ms, used sparingly.
- No looping animations, pulsing indicators, or decorative motion.
- Respect `prefers-reduced-motion`. In this implementation both duration tokens become zero. Desktop entry and ring animations play once when motion is enabled.
- Every interactive element must have a visible focus state and a clear action outcome.

## 9. Hebrew content and clinical boundaries

### Language and writing

- All patient-facing headings, buttons, labels, inputs, navigation, and alerts are in Hebrew.
- `LifeAlong` remains in English as the brand name.
- Use warm, clear, respectful, matter-of-fact language.
- Never use patronizing, frightening, or judgmental wording.

### Medical information display

Keep these two sources of information distinct.
- `דיווח מטופלת בלבד` — information entered or reported by the patient.
- `הוראה רפואית כפי שתועדה` — a medical instruction recorded in the system.

Apply the following rules to clinical content.
- If a medication purpose was not entered, display `לא הוזנה`.
- Never invent medication instructions, dosages, schedules, or clinical recommendations.
- Never recommend changing, skipping, or stopping medication.
- Do not present AI-generated interpretations as medical facts.
- Do not imply that symptom tracking is a diagnosis.
- The pain intensity value shown in the approved Pain Tracking screen is a patient self-report on the specified 0–10 input scale, not an independent clinical assessment.
- The application does not replace a doctor, nurse, or qualified healthcare professional.

## 10. Screen and wireframe consistency

The visual layer must preserve the approved wireframe structure and navigation flow.

Apply the same review criteria to all four screens.
- Preserve the approved purpose and primary call to action.
- Preserve the approved component order and content grouping unless a structural change is explicitly approved.
- Reuse shared components instead of creating visually different copies.
- Apply the same typography, spacing, button, card, input, and navigation rules.
- Keep empty, loading, validation, success, and failure states understandable and calm.
- Do not add new product functionality as part of visual implementation.

The initial design covers four screens.
- Today Dashboard
- My Medications
- Record Medication Intake
- Pain Tracking

The broader product site map may include additional screens. Their implementation and visual details remain governed by the approved product scope and subsequent course instructions.

## 11. Reusable component implementation

Use the shared [shell](src/App.jsx), [medication card](src/components/Medication/MedicationCard.jsx) and [report controls](src/components/Report/Report.jsx). Verify the corresponding source and interaction requirements before adapting a visual reference. Keep the reference assets independent of runtime code and implement approved behavior in React and CSS.

## 12. Accessibility checklist

Review each screen against these requirements.
- Text is at least 16px.
- Text/background combinations have sufficient contrast.
- Controls have clear labels and visible focus states.
- Touch targets are at least 48px where practical.
- Status is not conveyed by color alone.
- Hebrew RTL reading order is correct.
- Keyboard navigation is logical.
- Reduced-motion preferences are respected.
- Forms explain errors in clear Hebrew and identify the field that needs attention.

See the [manual review checklist](docs/testing.md#manual-review-checklist) and the [recorded browser results](docs/testing.md#stage-6k1-results).

## 13. Change control

- Treat this file as the approved visual design contract.
- Do not independently change the palette, type scale, spacing scale, radii, navigation, or component behavior.
- If a screen, wireframe, course requirement, or product decision conflicts with this document, stop and report the exact conflict.
- Propose the smallest change that resolves the conflict.
- Wait for Ido's approval before making a material design or product change.
