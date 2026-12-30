-- Optional course fixtures for a NEW test project only. Use the Auth dashboard to
-- create three fictional users after the migration. Replace just the three NULLs
-- with their quoted UIDs. Do not commit the configured copy or use real accounts.
-- No Auth user, email, credential, diagnosis or actual medication is stored here.
do $$
declare
  a uuid := NULL; -- DEMO_A
  b uuid := NULL; -- DEMO_B
  c uuid := NULL; -- DEMO_C
  day_il date := (now() at time zone 'Asia/Jerusalem')::date;
  morning timestamptz := (day_il + time '08:00') at time zone 'Asia/Jerusalem';
  evening timestamptz := (day_il + time '20:00') at time zone 'Asia/Jerusalem';
  med1 uuid := gen_random_uuid();
  med2 uuid := gen_random_uuid();
  med3 uuid := gen_random_uuid();
  med4 uuid := gen_random_uuid();
  plan1 uuid := gen_random_uuid();
  plan2 uuid := gen_random_uuid();
  plan3 uuid := gen_random_uuid();
  plan4 uuid := gen_random_uuid();
  plan5 uuid := gen_random_uuid();
  -- Before 08:00 use the previous day for the completed morning example.
  completed timestamptz := case when morning>now() then morning-interval '1 day' else morning end;
begin
  if a is null or b is null or c is null or a=b or b=c or c=a then
    raise exception 'Provide three distinct demo Auth UIDs in the private working copy';
  end if;
  if (select count(*) from public.profiles where id in (a,b,c))<>3 then
    raise exception 'Missing demo profiles. Create the three test accounts after installing the schema';
  end if;
  if exists(select from public.medications where user_id in(a,b,c))
    or exists(select from public.pain_reports where user_id in(a,b,c))
    or exists(select from public.sleep_logs where user_id in(a,b,c)) then
    raise exception 'Demo accounts already contain data. No changes made';
  end if;
  update public.profiles set display_name=case id when a then 'רונית לדוגמה'
    when b then 'בדיקה ב׳' else 'בדיקה ג׳' end where id in (a,b,c);
  insert into public.medications(id,user_id,name,purpose,source) values
    (med1,a,'תרופה א׳','מטרה לדוגמה','נתוני ניסיון'),
    (med2,a,'תרופה ב׳',null,'נתוני ניסיון'),
    (med3,b,'תרופה ג׳',null,'נתוני ניסיון'),
    (med4,c,'תרופה ד׳',null,'נתוני ניסיון');
  insert into public.medication_schedules(id,user_id,medication_id,scheduled_at) values
    (plan1,a,med1,completed),(plan2,a,med2,evening),
    (plan3,a,med2,evening-interval '2 days'),
    (plan4,b,med3,now()-interval '3 hours'),(plan5,c,med4,now()+interval '1 day');
  insert into public.medication_intakes(user_id,medication_id,schedule_id,quantity,unit,taken_at) values
    (a,med1,plan1,1,'יחידה לדוגמה',completed),
    (a,med2,plan3,1,'יחידה לדוגמה',evening-interval '2 days'),
    (b,med3,plan4,1,'יחידה לדוגמה',now()-interval '3 hours'),
    (c,med4,null,1,'יחידה לדוגמה',now()-interval '4 hours');
  insert into public.pain_reports(user_id,intensity,location,onset_at,notes) values
    (a,0,'גב',now()-interval '2 hours','דיווח לדוגמה'),
    (a,4,'כתף',now()-interval '2 days',null),
    (b,3,'יד',now()-interval '5 hours',null),
    (c,2,'רגל',now()-interval '1 day',null);
  insert into public.sleep_logs(user_id,sleep_date,duration_minutes,quality,awakening_count) values
    (a,day_il-1,360,'בינונית',2),(b,day_il-1,420,'טובה',0),(c,day_il-1,390,null,null);
end $$;
