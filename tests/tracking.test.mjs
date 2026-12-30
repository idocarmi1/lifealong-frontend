import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeDate, normalizeTime, instant, localParts, description, parseDescription, summarize } from '../src/lib/tracking.js'

test('compact entry and validation of dates and times', () => {
  assert.equal(normalizeDate('29022024'), '29/02/2024')
  assert.equal(normalizeDate('29/2/2026'), '')
  assert.equal(normalizeTime('1345'), '13:45')
  assert.equal(normalizeTime('2400'), '')
})
test('Israel calendar changes at local midnight, in winter and summer', () => {
  assert.equal(localParts('2026-12-29T22:00:00Z').date, '30/12/2026')
  assert.equal(instant('1/7/2026','00:00'), '2026-06-30T21:00:00.000Z')
})
test('skipped and repeated local times require a different time unless editing a known instant', () => {
  assert.equal(instant('27/03/2026','02:14'), null)
  assert.equal(instant('25/10/2026','01:20'), null)
  const original = '2026-10-24T22:20:39Z'
  assert.equal(instant('25/10/2026','01:20',original), original)
})
test('multiple categories and existing free text both survive edits', () => {
  const selected = ['לוחץ','דוקר']
  const text = 'דוגמה\nנוספת'
  assert.deepEqual(parseDescription(description(selected,text)), { selected, text })
  assert.deepEqual(parseDescription(text),{ selected: [], text })
  assert.equal(description([], ' '), null)
})
const now = Date.parse('2026-12-30T09:00:00Z')
const meds = [{ id:'m' }]
const plan = { medication_id:'m', scheduled_at: now }
const report = { medication_id:'m', taken_at: now, quantity: 1, unit:'x', schedule_id:'a' }
test('count distinct scheduled occurrences and group reported amounts by unit', () => {
  const { total, recorded, medicines } = summarize(meds, [{...plan,id:'a'}, {...plan,id:'b'}], [
    report, report, {...report, unit:'y',schedule_id:null}, {...report,taken_at:now-86400000},
  ], now)
  assert.equal(total, 2)
  assert.equal(recorded, 1)
  assert.deepEqual([...medicines[0].amounts], [['x',2],['y',1]])
})
test('no scheduled occurrences even with an unscheduled report', () => {
  const { total, recorded } = summarize(meds, [], [{...report, schedule_id:null}], now)
  assert.equal(total, 0)
  assert.equal(recorded, 0)
})
