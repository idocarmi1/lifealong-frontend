/**
 * Runs in a disposable PGlite database only. Supabase Auth is simulated here.
 * No network, key, credentials, or hosted project required.
 */
import { PGlite } from '@electric-sql/pglite'
import { readFileSync, readdirSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const db = new PGlite()
const sql = (s) => db.exec(s)
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
const one = async (s) => (await db.query(s)).rows[0]
const val = async (s) => Object.values(await one(s))[0]
const log = (x) => console.log('PASS', x)
async function reject(s, code) {
  await assert.rejects(sql(s), (e) => e.code === code)
}
const [a,b,c]=[1,2,3].map(n=>'00000000-0000-4000-8000-00000000000'+n)
const login = (id) => sql("reset role;set role authenticated;set request.jwt.claim.sub='"+id+"'")
const tables=['profiles','medications','medication_schedules','medication_intakes','pain_reports','sleep_logs']
try {
  await sql(`create role anon;create role authenticated;
    create schema auth;create table auth.users(id uuid primary key,raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql stable as
      $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    grant usage on schema auth to authenticated;`)
  const file = readdirSync(new URL('../migrations/',import.meta.url)).find(s=>s.endsWith('_lifealong_course_schema.sql'))
  await sql(read('../migrations/'+file))
  const guard=read('../migrations/20261230160000_limit_event_trigger_execution.sql')
  await sql(guard)
  await sql(`create function public.rls_auto_enable() returns event_trigger language plpgsql security definer as
    $$begin return; end;$$;
    create event trigger sample_rls_event on ddl_command_end execute function public.rls_auto_enable();
    grant execute on function public.rls_auto_enable() to anon, authenticated;`)
  await sql(guard)
  for (const role of ['anon','authenticated']) {
    assert.equal(await val(`select has_function_privilege('${role}','public.rls_auto_enable()','execute')`),false)
  }
  assert.equal(await val("select evtenabled from pg_event_trigger where evtname='sample_rls_event'"),'O')
  log('Event trigger helper grants restricted when present, trigger still enabled')
  const erd=read('../../docs/erd.md').split('```mermaid')[1].split('```')[0]
  let fields=0
  for(const t of tables){
    const model=erd.split('\n    '+t+' {')[1].split('}')[0].trim().split('\n').map(s=>s.trim().split(/\s+/).slice(0,2))
    const cols=(await db.query("select udt_name,column_name from information_schema.columns where table_schema='public' and table_name=$1 order by ordinal_position",[t])).rows
    assert.deepEqual(cols.map(o=>[o.udt_name==='int4'?'int':o.udt_name,o.column_name]),model)
    fields+=cols.length
    assert.equal(await val(`select relrowsecurity from pg_class where oid='public.${t}'::regclass`),true)
  }
  assert.equal(fields,44)
  for(const [key,count] of [['p',6],['f',9],['u',0]]){
    assert.equal(await val(`select count(*)::int from pg_constraint where connamespace='public'::regnamespace and contype='${key}'`),count)
  }
  log('ERD types, 44 fields, six PK, nine FK, no extra UK, RLS on six tables')
  const template=read('../seed.demo.sql')
  await reject(template,'P0001')
  const fixtures=[a,b,c].reduce((s,id)=>s.replace(':= NULL;',":= '"+id+"';"),template)
  await reject(fixtures,'P0001')
  await sql(`insert into auth.users(id) values ('${a}'),('${b}'),('${c}')`)
  assert.equal(await val('select count(*)::int from profiles'),3)
  await sql(fixtures)
  await reject(fixtures,'P0001')
  for(const [i,t] of tables.entries())assert.equal(await val('select count(*)::int from '+t),[3,4,5,4,4,3][i])
  log('Automatic profiles, 23 fictional rows and seed guards')
  await sql('set role anon')
  for(const t of tables) await reject('select * from '+t,'42501')
  log('Anonymous reads blocked for every table')
  for(const id of [a,b,c]){
    await login(id)
    for(const t of tables){
      const col=t==='profiles'?'id':'user_id'
      const rows=(await db.query('select '+col+' as owner from '+t)).rows
      assert(rows.length>0 && rows.every(r=>r.owner===id))
    }
  }
  log('Three owners only see their own rows across six tables')
  await login(b)
  const foreignMed=await val('select id from medications')
  const foreignPlan=await val('select id from medication_schedules')
  await login(a)
  const med=await val('select id from medications order by name')
  const past=await val(`select id from medication_schedules where medication_id='${med}'`)
  const other=await val(`select id from medications where id<>'${med}'`)
  await reject(`insert into medication_schedules(medication_id,scheduled_at) values ('${foreignMed}',now())`,'23514')
  const intake=(m,s,q=1)=>`insert into medication_intakes(medication_id,schedule_id,quantity,unit,taken_at) values ('${m}',${s?"'"+s+"'":'null'},${q},'test',now())`
  await reject(intake(med,foreignPlan),'23514')
  await reject(intake(other,past),'23514')
  await reject(intake(foreignMed,null),'23514')
  await reject(intake(med,null,0),'23514')
  await reject(intake(med,null,-1),'23514')
  await sql(intake(med,past))
  await sql(intake(med,null))
  assert.equal(await val(`select count(distinct schedule_id)::int from medication_intakes where medication_id='${med}'`),1)
  log('Cross-links rejected, retrospective, duplicate and unlinked reports checked')
  const addPlan=async(offset)=>val(`insert into medication_schedules(medication_id,scheduled_at) values ('${med}',now()+interval '${offset}') returning id`)
  const old=await addPlan('-1 day'), future=await addPlan('1 day')
  const move=(id,offset)=>`update medication_schedules set scheduled_at=now()+interval '${offset}' where id='${id}'`
  const remove=async id=>(await db.query(`delete from medication_schedules where id='${id}' returning id`)).rows.length
  await reject(move(old,'5 days'),'23514')
  assert.equal(await remove(old),0)
  await reject(move(future,'-1 hour'),'23514')
  assert.equal(await val(move(future,'2 days')+' returning id'),future)
  await sql(intake(med,future))
  await reject(move(future,'3 days'),'23514')
  assert.equal(await remove(future),0)
  assert.equal(await remove(await addPlan('4 days')),1)
  log('Only unused future occurrences can be changed or deleted')
  await reject("delete from profiles",'42501')
  await reject("delete from medications",'42501')
  await reject(`update medications set user_id='${b}'`,'42501')
  assert.equal(await val("update profiles set display_name='demo' returning id"),a)
  await sql("insert into medications(name) values ('Example')")
  await sql("update medications set purpose='example' where name='Example'")
  log('Profile and medication privileges')
  const pain=n=>`insert into pain_reports(location,intensity,onset_at) values ('test',${n},now())`
  await reject(pain(11),'23514');await reject(pain(-1),'23514')
  await reject(`insert into pain_reports(user_id,location,intensity,onset_at) values ('${b}','test',2,now())`,'42501')
  const report=await val(pain(0)+' returning id')
  const where=" where id='"+report+"'"
  assert.equal(await val('update pain_reports set intensity=10'+where+' returning intensity'),10)
  await login(b)
  for(const cmd of ['select id from pain_reports','update pain_reports set intensity=1','delete from pain_reports']){
    assert.equal((await db.query(cmd+where+(cmd.startsWith('select')?'':' returning id'))).rows.length,0)
  }
  await login(a)
  assert.equal(await val('select intensity from pain_reports'+where),10)
  // Disposable metadata fixture only. Hosted objects must use the Storage API.
  await sql(`reset role;
    create schema storage;
    create table storage.buckets(id text primary key,name text,public bool,file_size_limit bigint,allowed_mime_types text[]);
    create table storage.objects(bucket_id text,name text,owner_id text default auth.uid()::text,primary key(bucket_id,name));
    alter table storage.objects enable row level security;
    grant usage on schema storage to anon,authenticated;
    grant select,insert,update,delete on storage.objects to anon,authenticated;`)
  await sql(read('../migrations/20261230174508_private_pain_recordings.sql'))
  assert.equal(await val("select not public and file_size_limit=5242880 from storage.buckets where id='pain-recordings'"),true)
  const path=a+'/'+report
  const insertAudio=(key,bucket='pain-recordings')=>`insert into storage.objects(bucket_id,name) values ('${bucket}','${key}')`
  await sql('set role anon')
  await reject(insertAudio(path),'42501')
  await login(a)
  await reject(insertAudio(a+'/'+c),'42501')
  await reject(insertAudio(b+'/'+report),'42501')
  await reject(insertAudio(path+'/extra'),'42501')
  await reject(insertAudio(path,'other'),'42501')
  await sql(insertAudio(path))
  assert.equal(await val('select count(*)::int from storage.objects'),1)
  await reject(insertAudio(path),'23505')
  assert.equal((await db.query("update storage.objects set name='other' returning name")).rows.length,0)
  await reject('delete from pain_reports'+where,'23503')
  await login(b)
  await reject(insertAudio(b+'/'+report),'42501')
  await reject(insertAudio(path),'42501')
  assert.equal(await val('select count(*)::int from storage.objects'),0)
  assert.equal((await db.query('delete from storage.objects returning name')).rows.length,0)
  await login(a)
  assert.equal(await val('delete from storage.objects returning name'),path)
  log('Private recording fixture: owner, path, uniqueness, deletion order and isolation')
  assert.equal(await val('delete from pain_reports'+where+' returning id'),report)
  log('Pain CRUD, 0 and 10 accepted, out-of-range rejected, other user read/update/delete blocked')
  await sql('insert into sleep_logs(sleep_date,duration_minutes) values(current_date,100)')
  await sql('update sleep_logs set awakening_count=0 where sleep_date=current_date')
  assert.equal(await val('delete from sleep_logs where sleep_date=current_date returning awakening_count'),0)
  await sql("update medication_intakes set quantity=2 where schedule_id is null")
  assert.equal(await val('delete from medication_intakes where schedule_id is null returning quantity::int'),2)
  log('Sleep and intake CRUD')
} catch (e) {
  console.error(e.message,e.code,e.where,e.stack?.split('\n').filter(s=>s.includes('isolation.mjs')))
  process.exitCode=1
} finally { await db.close() }
