// The course dataset uses the Israel calendar day, even when the browser travels.
const timeZone = 'Asia/Jerusalem'
const short = new Intl.DateTimeFormat('en-GB', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})
const long = new Intl.DateTimeFormat('he-IL', { timeZone, dateStyle: 'full' })
export function localParts(value) {
  const parts = Object.fromEntries(short.formatToParts(new Date(value)).map(p => [p.type, p.value]))
  return { date: [parts.day, parts.month, parts.year].join('/'), time: parts.hour + ':' + parts.minute }
}
export const displayTime = value => short.format(new Date(value))
export const dayTitle = value => long.format(new Date(value))

export function normalizeDate(text) {
  const match = /^(?:(\d{2})(\d{2})(\d{4})|(\d{1,2})\/(\d{1,2})\/(\d{4}))$/.exec(text.trim())
  if (!match) return ''
  const day = match[1] ?? match[4]
  const month = match[2] ?? match[5]
  const year = match[3] ?? match[6]
  const date = new Date(0)
  date.setUTCFullYear(Number(year), Number(month) - 1, Number(day))
  if (Number(year) === 0 || date.getUTCFullYear() !== Number(year) ||
    date.getUTCMonth() + 1 !== Number(month) || date.getUTCDate() !== Number(day)) return ''
  return [day.padStart(2, '0'), month.padStart(2, '0'), year].join('/')
}

export function normalizeTime(text) {
  const match = /^([01]?\d|2[0-3]):?([0-5]\d)$/.exec(text.trim())
  return match ? match[1].padStart(2, '0') + ':' + match[2] : ''
}

export function instant(dateText, timeText, original) {
  const date = normalizeDate(dateText)
  const time = normalizeTime(timeText)
  if (!date || !time) return null
  const matches = value => {
    const parts = localParts(value)
    return parts.date === date && parts.time === time
  }
  // Preserve seconds and the original offset when editing an unchanged timestamp.
  if (original && matches(original)) return original
  const ymd = date.split('/').reverse().join('-')
  // Try both Israeli offsets. Reject skipped and ambiguous wall times.
  const values = ['+02:00', '+03:00'].map(zone => ymd + 'T' + time + ':00' + zone).filter(matches)
  return values.length === 1 ? new Date(values[0]).toISOString() : null
}

export function summarize(medications, schedules, intakes, now) {
  const today = localParts(now).date
  const planned = schedules.filter(s => localParts(s.scheduled_at).date === today)
  const linked = new Set(intakes.map(r => r.schedule_id).filter(Boolean))
  const byMedicine = new Map()
  for (const med of medications) {
    byMedicine.set(med.id, { ...med, latest: null, today: null, amounts: new Map(), plans: [] })
  }
  for (const s of planned) byMedicine.get(s.medication_id)?.plans.push(s)
  // The API orders intakes by taken_at descending. Group only like units.
  for (const r of intakes) {
    const info = byMedicine.get(r.medication_id)
    if (!info) continue
    info.latest ??= r.taken_at
    if (localParts(r.taken_at).date !== today) continue
    info.today ??= r.taken_at
    const unit = r.unit.trim()
    const sum = (info.amounts.get(unit) ?? 0) + Number(r.quantity)
    info.amounts.set(unit, sum)
  }
  return {
    total: planned.length,
    recorded: planned.filter(s => linked.has(s.id)).length,
    medicines: Array.from(byMedicine.values()),
  }
}

export function elapsed(time, now) {
  if (!time) return 'אין דיווח'
  const minutes = Math.floor((now - Date.parse(time)) / 60000)
  if (minutes < 0) return 'מועד עתידי'
  if (!minutes) return 'פחות מדקה'
  return Math.floor(minutes / 60) + ' שע׳ ו־' + (minutes % 60) + ' דק׳'
}

export const locations = ['ראש', 'צוואר', 'כתף', 'חזה', 'בטן', 'גב', 'יד', 'רגל']
export const kinds = ['דוקר', 'שורף', 'לוחץ', 'פועם', 'עמום', 'מקרין']
const prefix = 'סוג הכאב: '
export function parseDescription(notes) {
  const text = notes || ''
  const [first, ...rest] = text.split('\n')
  const selected = first.slice(prefix.length).split(', ')
  if (!first.startsWith(prefix) || !selected.every(x => kinds.includes(x))) {
    return { selected: [], text }
  }
  return { selected, text: rest.join('\n') }
}
export function description(selected, text) {
  return [selected.length ? prefix + selected.join(', ') : '', text.trim()].filter(Boolean).join('\n') || null
}
