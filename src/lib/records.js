import { supabase } from './supabase.js'

const order = {
  medications: 'created_at', medication_schedules: 'scheduled_at',
  medication_intakes: 'taken_at', pain_reports: 'onset_at',
}

async function read(table, uid, signal) {
  const rows = []
  const limit = 500
  for (;;) {
    const { data, error } = await supabase.from(table).select('*').eq('user_id', uid)
      .order(order[table], { ascending: false }).order('id')
      .range(rows.length, rows.length + limit - 1).abortSignal(signal)
    if (error) throw error
    rows.push(...data)
    if (data.length < limit) return rows
  }
}

export async function loadRecords(uid, pain, signal) {
  const tables = pain ? ['pain_reports'] : ['medications', 'medication_schedules', 'medication_intakes']
  const records = await Promise.all(tables.map(async table => [table, await read(table, uid, signal)]))
  return Object.fromEntries(records)
}

// SQL policies enforce ownership. Also scope writes to the account that opened
// the form, so a session change cannot silently move a report to another user.
export async function saveRecord(uid, table, id, values) {
  let query
  if (table === 'profiles') {
    if (!id || id !== uid || !values) throw new Error('Invalid profile request')
    query = supabase.from(table).update({ display_name: values.display_name }).eq('id', uid)
  } else {
    if (!Object.hasOwn(order, table)) throw new Error('Unsupported table')
    if (!id) query = supabase.from(table).insert({ ...values, user_id: uid })
    else {
      if (!values && table === 'medications') throw new Error('No medication deletion')
      const source = supabase.from(table)
      query = (values ? source.update(values) : source.delete()).eq('id', id).eq('user_id', uid)
    }
  }
  const { data, error } = await query.select('*').single()
  if (error || !data) throw error || new Error('No row returned')
  return data
}

export function updatedRows(rows, table, id, saved, removed) {
  const next = rows.filter(r => r.id !== (id || saved.id))
  if (!removed) next.unshift(saved)
  return next.sort((a, b) => Date.parse(b[order[table]]) - Date.parse(a[order[table]]))
}
