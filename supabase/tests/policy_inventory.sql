-- LifeAlong / Part 5. Read-only policy inventory, no user data.
select t.tablename as relation, t.rowsecurity as rls, count(p.policyname) as policies,
  string_agg(p.cmd, ',' order by p.cmd) as operations,
  bool_and(p.roles::text = '{authenticated}') as signed_in_only,
  bool_and(coalesce(p.qual, '') || coalesce(p.with_check, '') like '%auth.uid()%') as uid_scoped,
  not has_table_privilege('anon',format('public.%I',t.tablename),'select') as guest_blocked
from pg_tables t left join pg_policies p using(schemaname,tablename)
where t.schemaname='public'
group by t.tablename,t.rowsecurity order by t.tablename;

-- LifeAlong / Part 5. Check fixture counts after the isolated test.
select (select count(*) from auth.users) as accounts,
 (select count(*) from public.profiles) as profiles,
 (select count(*) from public.medications) as medications,
 (select count(*) from public.medication_schedules) as schedules,
 (select count(*) from public.medication_intakes) as intakes,
 (select count(*) from public.pain_reports) as pain,
 (select count(*) from public.sleep_logs) as sleep,
 (select count(*) from public.pain_reports where notes like 'LifeAlong-QA-%') as temporary_reports,
 (select count(*) from pg_trigger where tgrelid='auth.users'::regclass
    and tgname='lifealong_create_profile' and tgenabled in ('O','A')) as account_triggers;
