# LifeAlong | Supabase development baseline, 2026-12-30

## Current project

The original two migrations and sample data are already installed in the dedicated Free development project through the dashboard SQL Editor. Do not reapply them there. Only the [Part 8 storage migration](migrations/20261230174508_private_pain_recordings.sql) is recorded in the hosted migration ledger. Compare remote and local schema and reconcile migration history before any future db push.

- The hosted database matches the Module 7 ERD with 6 tables, 44 fields, 6 primary keys, 9 foreign keys, 21 RLS policies and zero anonymous table reads.
- The original seed uses 3 Auth accounts with 3 profiles, 4 medications, 5 scheduled occurrences, 4 intakes, 4 pain reports and 3 sleep logs. No real personal data. Keep these accounts for testing only.
- The second migration removes direct client execution privileges on the existing automatic RLS event trigger function. Verified that the trigger remains enabled. Security Advisor reported zero errors and one warning for disabled leaked password protection. Performance Advisor reported zero errors, zero warnings and three unused-index notices.
- Hosted tests simulated three authenticated roles using request claims, plus anonymous access. The final row counts were unchanged after rollback. See tests/hosted_counts.sql and tests/hosted_isolation.sql. The latter assumes the exact original test accounts and row counts.
- Email signup and email confirmation remain enabled. Part 4 added a fourth test profile. [Part 5](tests/PART5.md) verified three browser sessions against Supabase. Part 6 connects the existing pages to account-specific practice records. No credentials or environment values are included.
- Both code and tests are provided as a development snapshot, not a database backup. Use fictional data only.

## Run the isolated checks

From the root of the LifeAlong frontend with the original docs/erd.md in place, use Node.js 24 and run

    npm --prefix supabase/tests ci --ignore-scripts
    npm --prefix supabase/tests test

The Node script creates a disposable PostgreSQL instance using PGlite. A minimal auth.users table and auth.uid() function **simulate** Supabase Auth. The migration, triggers, RLS, grants and fixture code run as SQL. A successful run is not a test of hosted Supabase, Auth tokens, API grants in the actual project, or the connected UI.

## Reproducing in a separate empty development project

1. Verify the target is the dedicated LifeAlong development project. Inspect existing migrations, public tables and Auth configuration before running anything. This first migration expects no LifeAlong tables and fresh Auth accounts. Do not apply it to an existing budget app or shared database.
2. Review all three migrations in migrations/ in filename order. The first creates six tables and enables RLS within one transaction. It relies on Supabase-managed auth.users and auth.uid(). The second only applies when the corresponding helper exists. Check the profile trigger in a test project before using signup. A failing trigger can prevent new accounts.
3. For the included hosted isolation test use lifealong.demo.a@example.com, lifealong.demo.b@example.com and lifealong.demo.c@example.com via the Auth dashboard without sending email. Use distinct random passwords. The trigger creates their profiles. The role of display_name is cosmetic. Authorization uses the user ID only. The migration does not retroactively populate existing accounts.
4. For the optional seed, copy seed.demo.sql into the SQL Editor, replace the three NULL values with the quoted demo UIDs in that private editor only, and execute once. It rejects missing IDs and pre-existing fixture data. The sample calendar uses Asia/Jerusalem. No password, key or real UID belongs in source control.
5. Verify the row counts and policies in Supabase and test with actual signed-in sessions for two different demo users plus a signed-out browser. Check list, direct lookup, attempted writes across accounts, correct login and logout, refresh and error handling. Review the security and performance advisors. Keep private values out of screenshots.
6. Later, use a publishable client key and project URL via the ignored environment file. Never put a secret or service role key in Vite. See [Private recordings](../docs/part8.md) for the third migration and verification.

## Access model

| Table | Create | Read | Update | Delete |
|---|---|---|---|---|
| profiles | Auth trigger | own | own display name | no |
| medications | own | own | own editable fields | no |
| medication_schedules | own | own | future and unlinked | future and unlinked |
| medication_intakes | own | own | own correction | own |
| pain_reports | own | own | own correction | own |
| sleep_logs | own | own | own correction | own |

The frontend must ask for confirmation before report deletion. Database policies do not establish that a user confirmed a dialog. Profile IDs match auth.users.id directly. The link trigger rejects medication/schedule ownership mismatches. Multiple intakes can refer to one planned occurrence. A dashboard must count distinct linked occurrences and exclude unlinked intake reports from the completion rate.
