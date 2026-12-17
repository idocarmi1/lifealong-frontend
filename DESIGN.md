---
name: "LifeAlong — Calm Clinical Care"
description: "Authoritative design system for LifeAlong: accessible, calm, Hebrew-first RTL healthcare interface."
version: "1.0"
status: "Aligned with Vibe Coding Lesson 5"
---

# LifeAlong Design System

## 1. Purpose and source of truth

This document is the visual design contract for the LifeAlong frontend. All screens and reusable UI components must follow these rules.

### Product and design boundaries

- The product architecture and approved product requirements define **what the application does**.
- The approved site map, navigation flow, and wireframes define **which screens exist, what each screen contains, and how users move between them**.
- This document defines **how those approved screens and components look and behave visually**.
- Do not change screen structure, navigation, product scope, or medical logic as a design improvement.
- Do not add features or medical alerts that are not explicitly approved.
- Use fictional demonstration data only. Never use real patient information in development, screenshots, or examples.

### Conflict-resolution rule

This version reconciles the Stitch-generated design system with the explicit design values in Vibe Coding Lesson 5.

Where a value conflicted, the explicit Lesson 5 specification is used for the course-aligned implementation:
- Heading: 24px / Bold 700.
- Body: 18px / Regular 400.
- Caption and label: 16px / Medium 500.
- Input radius: 8px.
- Card and button radius: 12px.
- Primary button: deep navy with white text.
- Secondary button: light surface or teal outline.

The Stitch palette and overall calm clinical visual direction are retained.

If a future change conflicts with this document, do not silently choose a new value. Explain the conflict and request approval before changing the design contract.

## 2. Design principles

LifeAlong is a calm, trustworthy, accessible digital health companion, initially designed for people managing ongoing oncology treatment.

The interface must:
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

- Primary actions use `primary` with `on-primary` text.
- Secondary actions use a light surface or a teal outline; do not make teal the default primary-button fill.
- Use teal and tertiary colors for selected states, supportive emphasis, and progress—not as decoration everywhere.
- Use semantic success and error colors only for their stated meanings.
- Do not communicate status by color alone; include text or an icon as well.
- Maintain sufficient contrast for every actual foreground/background pairing. Do not assume that every palette color is suitable for text on every surface.

## 4. Typography

**Heebo** is the only typeface used throughout the application.

### Required typography roles

| Role | Font | Size | Weight | Line height |
|---|---|---:|---:|---:|
| Heading | Heebo | 24px | 700 Bold | 32px |
| Body | Heebo | 18px | 400 Regular | 28px |
| Caption / Label | Heebo | 16px | 500 Medium | 22px |
| Supporting body | Heebo | 16px | 400 Regular | 24px |

Additional hierarchy may use Heebo at 20px or 22px, provided it does not reduce the required readability or create inconsistent screen hierarchy.

### Typography rules

- No text smaller than 16px in the patient-facing interface.
- Use clear hierarchy: page heading, section heading, field label, value, supporting explanation.
- Labels must be visible above inputs; do not rely on placeholders as the only label.
- Use `font-variant-numeric: tabular-nums` for times and dates where it improves alignment.
- Use a consistent Israeli date format: `DD/MM/YYYY`.
- Use 24-hour time format: `HH:MM`.
- Avoid long paragraphs; break instructions into short, readable sentences.

## 5. Layout, spacing, and responsive behavior

### Responsive approach

- Mobile-first design.
- Reference viewport: 390px wide.
- Single-column layout on narrow screens.
- All screens use Hebrew language and right-to-left direction.
- Use `lang="he"` and `dir="rtl"` at the application level, with explicit direction handling for mixed Hebrew/English content where necessary.
- Content must remain usable on larger screens without stretching text into excessively wide lines.

### Spacing scale

The base spacing unit is 4px. Use the following standard spacing values:

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Micro-alignment |
| `space-2` | 8px | Compact spacing |
| `space-3` | 12px | Small component gaps |
| `space-4` | 16px | Standard spacing and page margins |
| `space-6` | 24px | Card groups and section spacing |
| `space-8` | 32px | Major layout separation |
| `space-10` | 40px | Section separation |

Rules:
- Standard horizontal page margin: 16px on mobile.
- Separate cards and form groups by 16px–24px.
- Use 4px only for small optical adjustments, not as the default gap between major elements.
- Keep spacing consistent across all screens.

## 6. Shape, borders, and elevation

### Border radius

| Element | Radius |
|---|---:|
| Input fields | 8px |
| Compact chips and badges | 8px |
| Cards | 12px |
| Buttons | 12px |
| Full navigation pills, if used | 9999px |

### Borders and shadows

- Cards use a white surface, a subtle `outline-variant` border where needed, and 16px internal padding.
- Use a subtle ambient shadow: `0 2px 8px rgba(21, 59, 91, 0.06)`.
- Prefer surface contrast and subtle borders over heavy shadows.
- Do not use glassmorphism, heavy drop shadows, decorative accent stripes, or excessive gradients.
- Inputs must have a visible boundary and a clear focus state.

## 7. Component styling

### Buttons

- Minimum height: 48px.
- Minimum touch target: 48px in both dimensions where practical.
- Primary button: `primary` background with `on-primary` text.
- Secondary button: light background or transparent background with a teal outline and readable dark text.
- Use concise Hebrew action labels that describe the action, such as "שמירת דיווח", "ביטול", or "תיעוד נטילה".
- Provide visible hover, pressed, focus, disabled, and loading states where applicable.
- Do not rely on color alone to communicate a button's state.

### Cards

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

- Use a fixed bottom navigation on mobile.
- Four primary navigation areas, consistent with the approved course design:
  1. היום
  2. תרופות
  3. תיעוד
  4. היסטוריה
- Each area includes an icon and a Hebrew label.
- Clearly distinguish the active destination using the primary color and/or teal accent.
- Keep labels readable and touch targets large.
- Do not add destinations or change navigation behavior without product approval.

## 8. Motion and interaction

- Motion is minimal, calm, and purposeful.
- Button and focus state transitions: 120ms, `ease-out`.
- Surface entry transitions: up to 200ms, used sparingly.
- No looping animations, pulsing indicators, or decorative motion.
- Respect `prefers-reduced-motion`.
- Every interactive element must have a visible focus state and a clear action outcome.

## 9. Hebrew content and clinical boundaries

### Language and writing

- All patient-facing headings, buttons, labels, inputs, navigation, and alerts are in Hebrew.
- `LifeAlong` remains in English as the brand name.
- Use warm, clear, respectful, matter-of-fact language.
- Never use patronizing, frightening, or judgmental wording.

### Medical information display

Clearly distinguish between:
- `דיווח מטופלת בלבד` — information entered or reported by the patient.
- `הוראה רפואית כפי שתועדה` — a medical instruction recorded in the system.

Additional rules:
- If a medication purpose was not entered, display `לא הוזנה`.
- Never invent medication instructions, dosages, schedules, or clinical recommendations.
- Never recommend changing, skipping, or stopping medication.
- Do not present AI-generated interpretations as medical facts.
- Do not imply that symptom tracking is a diagnosis.
- The pain intensity value shown in the approved Pain Tracking screen is a patient self-report on the specified 0–10 input scale, not an independent clinical assessment.
- The application does not replace a doctor, nurse, or qualified healthcare professional.

## 10. Screen and wireframe consistency

The visual layer must preserve the approved wireframe structure and navigation flow.

For each screen:
- Preserve the approved purpose and primary call to action.
- Preserve the approved component order and content grouping unless a structural change is explicitly approved.
- Reuse shared components instead of creating visually different copies.
- Apply the same typography, spacing, button, card, input, and navigation rules.
- Keep empty, loading, validation, success, and failure states understandable and calm.
- Do not add new product functionality as part of visual implementation.

The initial designed screens covered by Lesson 5 are:
- Today Dashboard
- My Medications
- Record Medication Intake
- Pain Tracking

The broader product site map may include additional screens. Their implementation and visual details remain governed by the approved product scope and subsequent course instructions.

## 11. Reusable component implementation

Implement reusable UI components in the application code using the tokens and rules in this document.

Before reusing any exported Stitch HTML component or sticker sheet:
- Confirm that the corresponding source file is actually present in the project.
- Read the source file and inspect its component variants.
- Do not assume that a referenced path such as `components/button.html` exists merely because it is mentioned in an exported design-system document.
- Do not copy inaccessible or unverified component paths into imports.

The design system is authoritative for visual tokens. The application component implementation remains the source of truth for actual React behavior and accessibility.

## 12. Accessibility checklist

Before considering a screen complete, verify:
- Text is at least 16px.
- Text/background combinations have sufficient contrast.
- Controls have clear labels and visible focus states.
- Touch targets are at least 48px where practical.
- Status is not conveyed by color alone.
- Hebrew RTL reading order is correct.
- Keyboard navigation is logical.
- Reduced-motion preferences are respected.
- Forms explain errors in clear Hebrew and identify the field that needs attention.

## 13. Change control

- Treat this file as the approved visual design contract.
- Do not independently change the palette, type scale, spacing scale, radii, navigation, or component behavior.
- If a screen, wireframe, course requirement, or product decision conflicts with this document, stop and report the exact conflict.
- Propose the smallest change that resolves the conflict.
- Wait for Ido's approval before making a material design or product change.
