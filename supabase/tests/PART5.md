# Part 5 | Authenticated RLS verification

This test uses the actual Vite development app, browser login forms and the Supabase JavaScript client from Part 4. It is intended only for the isolated fictional LifeAlong course project. No service-role key, bearer token or privileged SQL connection belongs in the browser test.

## Prerequisites

Use the Part 4 source tree. If you downloaded this test pack separately, extract the supabase/tests folder into the root of that project. Keep the app's ignored .env.local with its correct project URL and publishable key. The three dedicated fixture users must be the original fictional A, B and C accounts with the names and counts from the seed. The separate fourth test profile is excluded. Use known local demo passwords only. Never commit them or put them in Vite variables. Do not reset or reseed an existing project to run this check.

Use Node 24 and Python 3.12. In one terminal at the project root:

    npm ci
    npm run dev -- --host 127.0.0.1 --port 4195 --strictPort

In a second Windows terminal at the same root:

    py -m pip install playwright==1.62.0
    py -m playwright install chromium
    py supabase/tests/browser_rls.py

The test asks for the three passwords using hidden input. Run only against a trusted local checkout. By default it makes no clinical data writes. It creates and terminates real authentication sessions, so there may be authentication audit records. It verifies the dashboard identity response and profile request, unfiltered table reads, two directed peer checks per table per user, and anonymous access after logout.

For a disposable write test on this same development project only:

    py supabase/tests/browser_rls.py --writes

The option creates one randomly marked QA pain report as A. B checks visibility and update, C tries deletion. A checks the original, updates and removes it. A finally block attempts cleanup and a second set of table reads compares all fixture IDs. If interrupted, verify there are no QA rows remaining. Do not delete any pre-existing records.

Run the two statements in policy_inventory.sql separately in the authorized project SQL Editor for metadata and aggregate checks. These are read-only. The metadata query checks the presence of auth.uid references and does not prove policy semantics. The browser requests supply behavioral evidence.

## Scope of the recorded run

Chromium 158, 2026-12-30. Both the live test with --writes and the separate local PGlite suite passed. The temporary row was removed. The policy inventory found six protected tables and 21 policies. The project had four Auth users, four profiles, 24 public rows, one enabled profile trigger, and no temporary reports. Only the profile is connected on the current dashboard. The other five tables were read through the signed-in browser client from the test. The remaining CRUD combinations have local simulation coverage, not a complete live authorization audit. No mail or patient data was used.
