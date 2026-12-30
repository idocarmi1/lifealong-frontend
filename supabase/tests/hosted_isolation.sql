-- Only for the isolated course project with the 3 original fictional accounts.
-- Run the whole script including rollback. Does not exercise browser sign-in.
begin;
do $$
declare
  who uuid;
  other_user uuid;
  other_med uuid;
  own_med uuid;
  own_schedule uuid;
  report uuid;
  i int;
  seen int[];
begin
  for i in 1..3 loop
    select id into strict who from auth.users where email='lifealong.demo.'||chr(i+96)||'@example.com';
    select user_id,id into strict other_user,other_med from public.medications where user_id<>who limit 1;
    perform set_config('request.jwt.claim.sub',who::text,true);
    set local role authenticated;
    if auth.uid() is distinct from who then raise exception 'Wrong simulated identity'; end if;
    select array[(select count(*) from public.profiles),(select count(*) from public.medications),
      (select count(*) from public.medication_schedules),(select count(*) from public.medication_intakes),
      (select count(*) from public.pain_reports),(select count(*) from public.sleep_logs)] into seen;
    if seen is distinct from (case when i=1 then array[1,2,3,2,2,1] else array[1,1,1,1,1,1] end)
      then raise exception 'Unexpected visible rows %',seen; end if;
    if exists(select from public.profiles where id<>who) or exists(select from public.medications where user_id<>who)
       or exists(select from public.medication_intakes where user_id<>who)
       or exists(select from public.medication_schedules where user_id<>who)
       or exists(select from public.pain_reports where user_id<>who)
       or exists(select from public.sleep_logs where user_id<>who) then raise exception 'Unexpected owner'; end if;
    begin
      insert into public.pain_reports(user_id,intensity,location,onset_at) values(other_user,1,'test',now());
      raise exception 'Cross user write allowed';
    exception when insufficient_privilege then null;
    end;
    begin
      insert into public.medication_intakes(medication_id,quantity,unit,taken_at) values(other_med,1,'test',now());
      raise exception 'Cross user link allowed';
    exception when check_violation then null;
    end;
    insert into public.pain_reports(intensity,location,onset_at) values(0,'test',now()) returning id into report;
    update public.pain_reports set intensity=10 where id=report;
    if not found then raise exception 'Own update failed'; end if;
    delete from public.pain_reports where id=report;
    if not found then raise exception 'Own delete failed'; end if;
    select id,medication_id into strict own_schedule,own_med from public.medication_schedules limit 1;
    insert into public.medication_intakes(medication_id,schedule_id,quantity,unit,taken_at)
      values(own_med,own_schedule,1,'test',now());
    reset role;
  end loop;
  set local role anon;
  begin
    perform 1 from public.medications;
    raise exception 'Anonymous access allowed';
  exception when insufficient_privilege then null;
  end;
  reset role;
end $$;
select 'PASS' as isolation_and_crud, 3 as identities_tested;
rollback;
