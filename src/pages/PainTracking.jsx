import Recording from '../components/Records/Recording.jsx'
import { useRef, useState } from 'react'
import Report, { FormField, DateTimeField } from '../components/Report/Report.jsx'
import { useRecords } from '../components/Records/context.js'
import { Remove } from '../components/Records/Actions.jsx'
import { description, displayTime, kinds, locations, parseDescription } from '../lib/tracking.js'

function PainEditor({ item, close }) {
  const { write } = useRecords()
  const [intensity, setIntensity] = useState(item?.intensity ?? null)
  const [location, setLocation] = useState(item?.location === 'ללא כאב' ? '' : item?.location || '')
  const existing = parseDescription(item?.notes)
  const [types, setTypes] = useState(existing.selected)
  const other = useRef(null)
  const noPain = intensity === 0

  async function save(form, date) {
    if (intensity == null) return 'בחרי את עוצמת הכאב.'
    if (!noPain && !location.trim()) return 'בחרי מיקום או כתבי במילים שלך.'
    await write('pain_reports', item?.id, {
      intensity, location: noPain ? 'ללא כאב' : location.trim(), onset_at: date,
      notes: description(noPain ? [] : types, form.get('notes')),
    }, item ? 'דיווח הכאב עודכן.' : 'דיווח הכאב נשמר.')
    close()
  }

  return <Report submitLabel={item ? 'שמירת תיקון' : 'שמירת דיווח כאב'} original={item?.onset_at}
    onCancel={item ? close : undefined} onSave={save}
    hint="הדיווח משקף את התחושה האישית שלך ואינו מהווה אבחנה רפואית.">
    <fieldset className="stack">
      <legend>עוצמת הכאב <bdi dir="ltr">0–10</bdi></legend>
      <p className="muted">0 מציין שאין כאב. 10 מציין את הכאב החזק ביותר שניתן לתאר.</p>
      <div className="scale" dir="ltr">{Array.from({ length: 11 }, (_, value) =>
        <label className="choice" key={value}>
          <input type="radio" name="intensity" required value={value} checked={intensity === value}
            onChange={() => setIntensity(value)}/>{value}
        </label>)}</div>
    </fieldset>
    {!noPain && <>
      <fieldset className="stack">
        <legend>איפה כואב?</legend>
        <div className="pain-options">
          {locations.map(place => <button key={place} type="button" aria-pressed={location === place}
            onClick={() => setLocation(place)}>{place}</button>)}
          <button type="button" onClick={() => { setLocation(''); other.current.focus() }}>אחר</button>
        </div>
        <input aria-label="מיקום הכאב" ref={other} name="location" required
          value={location} onChange={e => setLocation(e.target.value)} placeholder="אפשר גם לכתוב מיקום אחר או לדייק את הבחירה"/>
      </fieldset>
      <fieldset className="stack">
        <legend>איך הכאב מרגיש? (רשות)</legend>
        <div className="pain-options">{kinds.map(kind =>
          <button type="button" key={kind} aria-pressed={types.includes(kind)}
            onClick={() => setTypes(prev => prev.includes(kind) ? prev.filter(t => t !== kind) : [...prev, kind])}>
            {kind}</button>)}</div>
      </fieldset>
    </>}
    <DateTimeField event="הדיווח או הופעת הכאב" original={item?.onset_at}/>
    <FormField label="תיאור נוסף (רשות)">
      <textarea name="notes" rows="2" defaultValue={existing.text} placeholder="אפשר להוסיף פרטים במילים שלך"/>
    </FormField>
  </Report>
}

export default function PainTracking() {
  const { pain_reports: reports } = useRecords()
  const [edit, setEdit] = useState(null)
  const [version, setVersion] = useState(0)
  const top = useRef(null)
  function reset(item) {
    setEdit(item)
    setVersion(v => v + 1)
    top.current?.focus()
    top.current?.scrollIntoView({ block: 'start' })
  }

  return <>
    <div className="pain-block" ref={top} tabIndex={-1}>
      {edit && <div className="row info"><b>תיקון דיווח מ־<bdi>{displayTime(edit.onset_at)}</bdi></b>
        <button type="button" className="record-link" onClick={() => reset(null)}>יציאה מתיקון</button></div>}
      <PainEditor key={version} item={edit} close={() => reset(null)}/>
    </div>
    <section className="stack" aria-label="היסטוריית דיווחי כאב">
      <h2>דיווחי כאב קודמים</h2>
      {!reports.length && <p className="muted">עדיין אין דיווחי כאב בחשבון.</p>}
      <ol className="stack history-list">{reports.map(item => <li className="card row" key={item.id}>
        <div><strong>{item.location} · <bdi>{item.intensity}/10</bdi></strong>
          <p className="muted"><bdi>{displayTime(item.onset_at)}</bdi></p>
          <p className="notes">{item.notes}</p>
        </div>
        <div className="record-actions">
          <button type="button" className="record-link" onClick={() => reset(item)}>תיקון</button>
          <Recording report={item}/>
          <Remove table="pain_reports" id={item.id} label={'דיווח הכאב מ־' + displayTime(item.onset_at)}
            onRemoved={() => { if (edit?.id === item.id) reset(null) }}/>
        </div>
      </li>)}</ol>
    </section>
  </>
}
