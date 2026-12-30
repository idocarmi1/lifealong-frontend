-- Part 8. Apply once to a dedicated Supabase practice project.
-- The Storage API manages object bytes and metadata. No public URLs.
begin;
do $$
begin
  if not exists (select 1 from pg_class where oid='storage.objects'::regclass and relrowsecurity)
     or exists (select from pg_policies where schemaname='storage' and tablename='objects')
  then raise exception 'Review Storage RLS and existing policies before installation';
  end if;
end $$;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('pain-recordings','pain-recordings',false,5242880,
        array['audio/webm','audio/ogg','audio/mp4']);

-- Take a row lock while authorizing an upload. A concurrent report deletion
-- waits for the insert, or wins first and leaves no report to attach to.
create policy pain_audio_add on storage.objects for insert to authenticated
with check (
  bucket_id='pain-recordings'
  and exists (
    select 1 from public.pain_reports r
    where r.user_id=(select auth.uid())
      and r.id::text=split_part(storage.objects.name,'/',2)
      and storage.objects.name=r.user_id::text||'/'||r.id::text
    for key share
  )
);
create policy pain_audio_read on storage.objects for select to authenticated
using (
  bucket_id='pain-recordings' and owner_id=(select auth.uid())::text
  and split_part(name,'/',1)=(select auth.uid())::text
);
create policy pain_audio_remove on storage.objects for delete to authenticated
using (
  bucket_id='pain-recordings' and owner_id=(select auth.uid())::text
  and split_part(name,'/',1)=(select auth.uid())::text
);

create function lifealong_internal.keep_attached_report()
returns trigger language plpgsql security definer set search_path='' as $$
begin
  if exists (select from storage.objects where bucket_id='pain-recordings'
              and name=old.user_id::text||'/'||old.id::text)
  then raise exception 'Remove the recording before deleting its report' using errcode='23503';
  end if;
  return old;
end $$;
revoke all on function lifealong_internal.keep_attached_report() from public,anon,authenticated;
create trigger guard_pain_recording before delete on public.pain_reports
for each row execute function lifealong_internal.keep_attached_report();
commit;
