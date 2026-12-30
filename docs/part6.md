# LifeAlong · Backend Part 6

Course steps 15–19 apply to the four existing pages. Use fictional entries only. The hosted practice database already exists. Do not rerun the migrations or seed there.

## Implemented scope

| Subject | Behavior |
| --- | --- |
| Profiles | Supabase creates each profile at signup using the existing trigger. The account holder can edit the display name. This intentionally differs from StudyFlow's manual profile insertion. |
| Medications | List, add and edit. No delete action or client delete permission. |
| Schedules | View by medicine. Add future occurrences. Only future occurrences without linked reports can be changed or removed. |
| Intakes | Create, review, correct or delete after confirmation. Linking to an occurrence is optional. Multiple linked reports count once per planned occurrence. Unlinked reports remain in history. |
| Pain reports | Select intensity from 0 to 10. Zero skips location and types. For other ratings, select a location or type one. Multiple optional descriptors share the first line of notes. Reports can be reviewed, corrected or removed after confirmation. |
| Sleep | Database policies and tests exist. The four current pages do not include a sleep form. |

The time fields use Asia/Jerusalem and start at form opening for past events. Use the update-to-now action or enter a different time. Ambiguous or skipped local times are rejected for new timestamps. Intake and pain reports cannot be future dated in the UI. The local day updates on focus and every 30 seconds. Data is reloaded on page entry. There is no realtime sync across devices.

The categories are a product addition within the existing schema. A notes line in the exact category format could be interpreted as tags during editing. Dedicated structured fields would require a separate data-model decision.

## Checks on the development build

- In headless Chromium, a confirmed fictional account created, read, corrected and deleted temporary pain, schedule and intake rows through the hosted API. A pain entry survived logout and login. Selecting a medication by its link preselected it. A zero intake was rejected. Cancellation retained each row. Only the three new rows were removed.
- Profile rename and medication creation and editing used intercepted write responses in the UI to preserve the fixtures. Empty medication results and a failed read followed by retry were simulated. The isolated database suite checks grants and ownership independently.
- Screen-level horizontal overflow checks covered the four routes at 320, 390, 768, 1024, 1280, 1366, 1440, 1920 and 2560 CSS pixels with 100% and 200% app text. These checks do not certify accessibility or other browsers.
- Run `npm run lint`, `npm run build` and `node --test tests/*.test.mjs`. Install test dependencies with `npm --prefix supabase/tests ci` and run `npm --prefix supabase/tests test` for the isolated database checks.
- A fresh signup through actual email delivery and all subsequent writes in that new account remain a separate end-to-end check. Use an authorized test inbox. Never use personal health data.

## Follow-up

- [Part 7](part7.md) verified local environment configuration. Hosting settings remain pending.
- [Part 8](part8.md) implements the subsequent proposal for an optional recording attached to a pain report. Ask for microphone access on explicit start, allow stop, play, discard and confirm before upload. Use a private bucket and account-scoped object paths. Verify owner and report linkage, enforce storage policies and file limits, support deletion and retry, and test denial from another account. No public links or transcription service.
- Vercel preview should use isolated test configuration. Verify direct route refresh, auth redirects, email, logout, access isolation and data cleanup before any production release. Real medical use needs separate review.
