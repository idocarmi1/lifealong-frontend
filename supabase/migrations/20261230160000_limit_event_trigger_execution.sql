-- The hosted project has a public event trigger function. Leave its trigger enabled.
-- On installations without that helper there is nothing to restrict.
begin;
do $guard$
declare
  fn oid := to_regprocedure('public.rls_auto_enable()');
begin
  if fn is null then return; end if;
  if not exists (select 1 from pg_proc where oid=fn and prorettype='event_trigger'::regtype)
    or not exists (select 1 from pg_event_trigger where evtfoid=fn and evtenabled in ('O','A')) then
    raise exception 'Unexpected event trigger setup. No changes applied.';
  end if;
  revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  if has_function_privilege('anon',fn,'execute') or has_function_privilege('authenticated',fn,'execute')
     or not has_function_privilege(current_user,fn,'execute') then
    raise exception 'Unexpected grants. No changes applied.';
  end if;
end $guard$;
commit;
