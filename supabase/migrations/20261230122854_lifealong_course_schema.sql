-- LifeAlong / Module 8. Apply once in a dedicated, empty Supabase project.
-- Schema, profiles and access rules are installed together. Seed separately.
begin;
create schema lifealong_internal;
revoke all on schema lifealong_internal from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (btrim(display_name) <> ''),
  created_at timestamptz not null default now()
);
create table public.medications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  name text not null check (btrim(name) <> ''),
  purpose text,
  strength numeric check (strength > 0 and strength < 'Infinity'::numeric),
  strength_unit text,
  dosage_form text,
  interval_text text,
  instructions text,
  source text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create table public.medication_schedules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  medication_id uuid not null references public.medications(id),
  scheduled_at timestamptz not null,
  planned_quantity numeric check (planned_quantity > 0 and planned_quantity < 'Infinity'::numeric),
  planned_unit text,
  created_at timestamptz not null default now(),
  check (planned_quantity is null or nullif(btrim(planned_unit),'') is not null)
);
create table public.medication_intakes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  medication_id uuid not null references public.medications(id),
  schedule_id uuid references public.medication_schedules(id),
  quantity numeric not null check (quantity > 0 and quantity < 'Infinity'::numeric),
  unit text not null check (btrim(unit) <> ''),
  taken_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table public.pain_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  intensity integer not null check (intensity between 0 and 10),
  location text not null check (btrim(location) <> ''),
  onset_at timestamptz not null,
  notes text,
  created_at timestamptz not null default now()
);
create table public.sleep_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  sleep_date date not null,
  duration_minutes integer not null check (duration_minutes >= 0),
  quality text,
  awakening_count integer check (awakening_count >= 0),
  created_at timestamptz not null default now()
);

create index medications_owner on public.medications(user_id);
create index schedules_user_time on public.medication_schedules(user_id, scheduled_at);
create index schedules_medication on public.medication_schedules(medication_id);
create index intakes_user_time on public.medication_intakes(user_id, taken_at desc);
create index intakes_medication on public.medication_intakes(medication_id);
create index intakes_schedule on public.medication_intakes(schedule_id);
create index pain_user_time on public.pain_reports(user_id, onset_at desc);
create index sleep_user_date on public.sleep_logs(user_id, sleep_date desc);

-- The Auth service creates profiles. The application cannot supply another user's id.
create function lifealong_internal.new_profile()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles(id, display_name)
    values (new.id, coalesce(nullif(btrim(new.raw_user_meta_data->>'display_name'),''),'משתמשת'));
  return new;
end $$;
revoke all on function lifealong_internal.new_profile() from public, anon, authenticated;
create trigger lifealong_create_profile after insert on auth.users
  for each row execute function lifealong_internal.new_profile();

create function lifealong_internal.touch_medication()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
revoke all on function lifealong_internal.touch_medication() from public, anon, authenticated;
create trigger lifealong_update_medication before update on public.medications
  for each row execute function lifealong_internal.touch_medication();

-- Single-column FKs alone cannot enforce a shared owner. Also lock the schedule
-- during linking so that editing the schedule cannot race with a new report.
create function lifealong_internal.check_links()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if not exists (select 1 from public.medications m
      where m.id = new.medication_id and m.user_id = new.user_id) then
    raise exception 'Medication does not belong to this profile' using errcode='23514';
  end if;
  if tg_table_name = 'medication_intakes' then
    if new.schedule_id is not null then
      perform 1 from public.medication_schedules s
        where s.id=new.schedule_id and s.user_id=new.user_id
          and s.medication_id=new.medication_id for share;
      if not found then
        raise exception 'Schedule must match both profile and medication' using errcode='23514';
      end if;
    end if;
  elsif tg_op='UPDATE' then
    if old.scheduled_at <= now() or new.scheduled_at <= now() then
      raise exception 'Only future schedules may be edited' using errcode='23514';
    end if;
    if exists (select 1 from public.medication_intakes where schedule_id=old.id) then
      raise exception 'Cannot change a linked schedule' using errcode='23514';
    end if;
  end if;
  return new;
end $$;
revoke all on function lifealong_internal.check_links() from public, anon, authenticated;
create trigger lifealong_check_schedule before insert or update on public.medication_schedules
  for each row execute function lifealong_internal.check_links();
create trigger lifealong_check_intake before insert or update on public.medication_intakes
  for each row execute function lifealong_internal.check_links();

-- Explicit privileges. Owners, identifiers and audit fields are not editable.
revoke all on table public.profiles, public.medications, public.medication_schedules,
  public.medication_intakes, public.pain_reports, public.sleep_logs from public, anon, authenticated;
grant select on table public.profiles, public.medications, public.medication_schedules,
  public.medication_intakes, public.pain_reports, public.sleep_logs to authenticated;
grant update(display_name) on public.profiles to authenticated;
grant insert(user_id,name,purpose,strength,strength_unit,dosage_form,interval_text,instructions,source),
  update(name,purpose,strength,strength_unit,dosage_form,interval_text,instructions,source)
  on public.medications to authenticated;
grant insert(user_id,medication_id,scheduled_at,planned_quantity,planned_unit),
  update(medication_id,scheduled_at,planned_quantity,planned_unit), delete
  on public.medication_schedules to authenticated;
grant insert(user_id,medication_id,schedule_id,quantity,unit,taken_at),
  update(medication_id,schedule_id,quantity,unit,taken_at), delete
  on public.medication_intakes to authenticated;
grant insert(user_id,intensity,location,onset_at,notes),
  update(intensity,location,onset_at,notes), delete on public.pain_reports to authenticated;
grant insert(user_id,sleep_date,duration_minutes,quality,awakening_count),
  update(sleep_date,duration_minutes,quality,awakening_count), delete on public.sleep_logs to authenticated;

alter table public.profiles enable row level security;
alter table public.medications enable row level security;
alter table public.medication_schedules enable row level security;
alter table public.medication_intakes enable row level security;
alter table public.pain_reports enable row level security;
alter table public.sleep_logs enable row level security;
create policy profile_read on public.profiles for select to authenticated using (id=(select auth.uid()));
create policy profile_edit on public.profiles for update to authenticated
  using (id=(select auth.uid())) with check (id=(select auth.uid()));

do $$
declare t text;
begin
  foreach t in array array['medications','medication_schedules','medication_intakes','pain_reports','sleep_logs'] loop
    execute format('create policy owner_read on public.%I for select to authenticated using (user_id=(select auth.uid()))',t);
    execute format('create policy owner_add on public.%I for insert to authenticated with check (user_id=(select auth.uid()))',t);
    if t <> 'medication_schedules' then
      execute format('create policy owner_edit on public.%I for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()))',t);
    end if;
    if t in ('medication_intakes','pain_reports','sleep_logs') then
      execute format('create policy owner_delete on public.%I for delete to authenticated using (user_id=(select auth.uid()))',t);
    end if;
  end loop;
end $$;
-- FOR SHARE checks the UPDATE visibility policy even when only linking an intake.
-- The trigger enforces old/new timestamps and rejects edits to linked schedules.
create policy edit_unused_future on public.medication_schedules for update to authenticated
  using (user_id=(select auth.uid()))
  with check (user_id=(select auth.uid()) and scheduled_at>now());
create policy delete_unused_future on public.medication_schedules for delete to authenticated
  using (user_id=(select auth.uid()) and scheduled_at>now()
    and not exists(select 1 from public.medication_intakes i where i.schedule_id=medication_schedules.id));
commit;
