"""Integration test for the isolated LifeAlong course fixtures. See PART5.md."""
import argparse
import asyncio
from getpass import getpass
import os
from pathlib import Path
import secrets
import sys
from urllib.parse import urlparse, parse_qs
from playwright.async_api import async_playwright

APP = 'http://127.0.0.1:4195'
ROOT = Path(__file__).resolve().parents[2]
TABLES = ['profiles', 'medications', 'medication_schedules', 'medication_intakes',
          'pain_reports', 'sleep_logs']
EXPECTED = [[1, 2, 3, 2, 2, 1], [1]*6, [1]*6]
NAMES = ['רונית לדוגמה','בדיקה ב׳','בדיקה ג׳']


def check(ok, label):
    if not ok:
        raise RuntimeError(label)


def endpoint():
    file = ROOT / '.env.local'
    url = next((s.split('=',1)[1].strip() for s in file.read_text().splitlines()
                if s.startswith('VITE_SUPABASE_URL=')), '')
    parts = urlparse(url)
    check(parts.scheme == 'https' and parts.hostname and parts.hostname.endswith('.supabase.co')
          and not parts.username and not parts.password, 'Check development URL')
    return url.rstrip('/')


async def sign_in(page, i, password, url):
    await page.goto(APP + '/dashboard')
    await page.wait_for_url(APP + '/login')
    check(await page.locator('nav').count()==0, 'Private navigation visible to guest')
    email = 'lifealong.demo.' + 'abc'[i] + '@example.com'
    await page.locator('[name=email]').fill(email)
    await page.locator('#password').fill(password)
    async with page.expect_response(lambda r: r.url.startswith(url+'/auth/v1/user')
                                    and r.request.method=='GET') as auth, \
               page.expect_response(lambda r: r.url.startswith(url+'/rest/v1/profiles?')
                                    and r.request.method=='GET') as profile:
        await page.locator('button[type=submit]').click()
    a, p = await auth.value, await profile.value
    check(a.status == p.status == 200, 'Unexpected identity or profile response')
    user = await a.json()
    uid = user['id']
    check(user['email'] == email and uid, 'Unexpected Auth identity')
    q = parse_qs(urlparse(p.url).query)
    data = await p.json()
    check(q.get('id') == ['eq.'+uid] and q.get('select') == ['display_name'], 'Profile filter mismatch')
    # maybeSingle() can normalize a one-element server array into one object.
    rows = data if isinstance(data,list) else [data]
    check(rows == [{'display_name':NAMES[i]}], 'Profile payload mismatch')
    print('Profile', 'ABC'[i], 'HTTP', p.status, 'rows', len(rows), 'format',type(data).__name__)
    await page.wait_for_url(APP + '/dashboard')
    check(await page.locator('h1').inner_text() == 'שלום '+NAMES[i], 'Wrong greeting')
    return uid


# Run the real JS client in each isolated Vite browser context, with its own session.
# Only anonymous access, existing course fixtures and new temporary demo reports are tested.
async def read(page, keys=None):
    result = await page.evaluate("""async ({tables,keys}) => {
      const {supabase:db}=await import('/src/lib/supabase.js')
      return Promise.all(tables.map(async (table,i)=>{
        const cols=table==='profiles'?'id':'id,user_id'
        let q=db.from(table).select(cols)
        if(keys) q=q.eq('id',keys[i])
        const {data,error,status}=await q
        return {data,status,code:error?.code}
      }))
    }""", {'tables':TABLES,'keys':keys})
    return result


def verify_rows(result, i, uid):
    ids = []
    for j, r in enumerate(result):
        check(r['status']==200 and not r.get('code'), f'Owner read {TABLES[j]}')
        rows = r['data']
        check(len(rows)==EXPECTED[i][j], f'Unexpected row count for {TABLES[j]} / {"ABC"[i]}')
        owner = 'id' if not j else 'user_id'
        check(all(row[owner]==uid for row in rows), f'Unexpected owner in {TABLES[j]}')
        ids.append(sorted(row['id'] for row in rows))
    return ids


async def pain(page, op, marker, rid=None):
    return await page.evaluate("""async ({op,marker,id})=>{
      const {supabase:db}=await import('/src/lib/supabase.js')
      const table=db.from('pain_reports')
      const cols='id,user_id,intensity,notes'
      if(op==='create') return await table.insert({location:'QA',notes:marker,
        intensity:0,onset_at:new Date().toISOString()}).select(cols)
      let query=op==='read'?table.select(cols):op==='delete'?table.delete():table.update({intensity:10})
      query=query.eq('notes',marker)
      if(id) query=query.eq('id',id)
      return await (op==='read'?query:query.select(cols))
    }""", {'op':op,'marker':marker,'id':rid})


async def writes(pages, users):
    # Never operate on a pre-existing row. Match a random marker and newly returned ID.
    owner, other, third = pages
    marker = 'LifeAlong-QA-' + secrets.token_hex(16)
    rid = None
    cleaned = False
    try:
        created = await pain(owner,'create',marker)
        check(created['status']==201 and len(created['data'])==1, 'Create temporary report')
        row = created['data'][0]
        check(row['user_id']==users[0] and row['notes']==marker and row['intensity']==0,'Created report')
        rid = row['id']
        for action in ('read','update','delete'):
            r=await pain(other if action!='delete' else third,action,marker,rid)
            check(r['status']==200 and r['data']==[] and not r['error'], 'Non-owner '+action)
        r=await pain(owner,'read',marker,rid)
        check(r['data']==[row], 'Original test report must be unchanged')
        r=await pain(owner,'update',marker,rid)
        check(r['data']==[dict(row,intensity=10)], 'Owner update')
        r=await pain(owner,'delete',marker,rid)
        check(r['data']==[dict(row,intensity=10)], 'Owner delete')
        cleaned=True
    finally:
        if not cleaned:
            # Recover when the create response was interrupted, using only this run's marker.
            left=await pain(owner,'read',marker)
            if left.get('data') and len(left['data'])==1 and left['data'][0]['user_id']==users[0]:
                await pain(owner,'delete',marker,left['data'][0]['id'])
        final=await pain(owner,'read',marker)
        check(final['status']==200 and final['data']==[], 'Verify removal of QA row')


async def logout(page, url):
    async with page.expect_response(lambda r:r.request.method=='POST'
                                    and r.url.startswith(url+'/auth/v1/logout')) as event:
        await page.get_by_role('button', name='התנתקות').click()
        await page.wait_for_url(APP+'/login')
    check((await event.value).ok,'Sign out failed')
    await page.goto(APP+'/medications')
    await page.wait_for_url(APP+'/login')


async def run(args, passwords):
    url = endpoint()
    opts = {}
    if os.getenv('TEST_BROWSER'):
        opts['executable_path']=os.environ['TEST_BROWSER']
    if os.getenv('TEST_PROXY'):
        opts['proxy']={'server':os.environ['TEST_PROXY'],'bypass':'127.0.0.1,localhost'}
    async with async_playwright() as pw:
        browser=await pw.chromium.launch(**opts)
        print('Chromium', browser.version, flush=True)
        pages=[await browser.new_page(viewport={'width':1440,'height':900}) for _ in range(3)]
        for page in pages:
            page.set_default_timeout(45000)
        try:
            users=await asyncio.gather(*(sign_in(pg,i,passwords[i],url) for i,pg in enumerate(pages)))
            check(len(set(users))==3, 'Three distinct users required')
            print('PASS 3 Auth responses, profile filters, payloads and dashboard greetings')
            raw=await asyncio.gather(*(read(pg) for pg in pages))
            ids=[verify_rows(r,i,users[i]) for i,r in enumerate(raw)]
            for j,t in enumerate(TABLES):
                check(len(set(x for group in ids for x in group[j]))==sum(x[j] for x in EXPECTED), 'Shared ID '+t)
            print('PASS 18 unfiltered reads, exact ownership and disjoint IDs', EXPECTED)
            for offset in [1,2]:
                targeted=await asyncio.gather(*(read(pg,[rows[0] for rows in ids[(i+offset)%3]])
                                              for i,pg in enumerate(pages)))
                for group in targeted:
                    for j,r in enumerate(group):
                        check(r['status']==200 and r['data']==[] and not r.get('code'), 'Direct read '+TABLES[j])
                print('PASS 18 direct reads of other fixture IDs, round',offset)
            if args.writes:
                await writes(pages,users)
                print('PASS temporary pain report, owner CRUD, non-owner read/update/delete, cleanup')
                after=await asyncio.gather(*(read(pg) for pg in pages))
                check([verify_rows(r,i,users[i]) for i,r in enumerate(after)]==ids, 'Check final fixture IDs')
                print('PASS original IDs restored in all 18 user/table combinations')
            await asyncio.gather(*(logout(pg,url) for pg in pages))
            print('PASS 3 logouts and 3 protected-route redirects')
            anon=await read(pages[0])
            print('Guest response codes',[(x['status'],x.get('code')) for x in anon])
            check(all(r['status'] in (401,403) and r['data'] is None and r.get('code')=='42501'
                      for r in anon),'Guest denial expected for all tables')
            print('PASS guest access denied for all 6 tables')
        finally:
            for pg in pages:
                if pg.url.startswith(APP+'/dashboard'):
                    try:
                        await logout(pg,url)
                    except Exception:
                        print('Warning: could not verify cleanup logout')
            await browser.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--writes',action='store_true',help='Test and remove one temporary pain report')
    args=parser.parse_args()
    secrets_in=[getpass('Fixture '+i+' password: ') if sys.stdin.isatty() else sys.stdin.readline().rstrip('\n')
                for i in 'ABC']
    check(all(secrets_in),'Three fixture passwords required')
    asyncio.run(run(args,secrets_in))
