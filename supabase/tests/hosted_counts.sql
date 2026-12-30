-- Read-only validation on the dedicated hosted demo. Run separately for each result.
select count(*) as tables, count(*) filter(where relrowsecurity) as protected,
 (select count(*) from information_schema.columns where table_schema='public') as fields,
 (select count(*) from pg_policies where schemaname='public') as policies,
 (select count(*) from pg_constraint where connamespace='public'::regnamespace and contype='p') as pk,
 (select count(*) from pg_constraint where connamespace='public'::regnamespace and contype='f') as fk,
 count(*) filter(where has_table_privilege('anon',oid,'select')) as anonymous_reads
 from pg_class where relnamespace='public'::regnamespace and relkind='r';
select (select count(*) from auth.users) as accounts, (select count(*) from profiles) as profiles, (select count(*) from medications) as meds, (select count(*) from medication_schedules) as schedules, (select count(*) from medication_intakes) as intakes, (select count(*) from pain_reports) as pain, (select count(*) from sleep_logs) as sleep;
