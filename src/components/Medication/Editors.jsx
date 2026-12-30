import { useState } from 'react'
import { FormField, DateTimeField } from '../Report/Report.jsx'
import { Remove, SaveForm } from '../Records/Actions.jsx'
import { useRecords } from '../Records/context.js'
import { displayTime, instant } from '../../lib/tracking.js'

const fields = [
  ['name', 'שם התרופה'], ['purpose', 'מטרת התרופה'], ['strength', 'חוזק התרופה'],
  ['strength_unit', 'יחידת חוזק'], ['dosage_form', 'צורת מתן'], ['interval_text', 'מרווח בין נטילות'],
  ['instructions', 'הנחיות כפי שתועדו'], ['source', 'מקור המידע'],
]

export function MedicationEditor({ medicine, close }) {
  const { write } = useRecords()
  async function save(form) {
    const values = Object.fromEntries(fields.map(([key]) => [key, form.get(key).trim() || null]))
    if (!values.name) return 'יש להזין שם תרופה.'
    if (Boolean(values.strength) !== Boolean(values.strength_unit)) return 'יש למלא את החוזק והיחידה יחד או להשאיר את שניהם ריקים.'
    if (values.strength && !(Number(values.strength) > 0)) return 'החוזק צריך להיות גדול מאפס.'
    await write('medications', medicine?.id, values, medicine ? 'פרטי התרופה עודכנו.' : 'התרופה נוספה לרשימה.')
    close()
  }
  return <SaveForm onSave={save} cancel={close} submitLabel="שמירת תרופה">
    <p className="muted">שם התרופה נדרש. יתר הפרטים לבחירתך. השתמשי בנתוני תרגול בלבד.</p>
    <div className="cards">{fields.map(([key, label]) =>
      <FormField key={key} label={label}>
        <input name={key} defaultValue={medicine?.[key] ?? ''} required={key === 'name'}
          {...(key === 'strength' ? { type: 'number', min: '0', step: 'any', inputMode: 'decimal' } : {})}/>
      </FormField>)}</div>
  </SaveForm>
}

function ScheduleEditor({ medId, plan, close }) {
  const { write } = useRecords()
  async function save(form) {
    const date = instant(form.get('date'), form.get('time'), plan?.scheduled_at)
    if (!date || Date.parse(date) <= Date.now()) return 'יש לבחור מועד עתידי תקין לפי שעון ישראל.'
    const quantity = form.get('planned_quantity')
    const unit = form.get('planned_unit').trim()
    if (Boolean(quantity) !== Boolean(unit) || (quantity && !(Number(quantity) > 0))) {
      return 'הזיני כמות חיובית ויחידה יחד או השאירי את שתיהן ריקות.'
    }
    await write('medication_schedules', plan?.id, {
      medication_id: medId, scheduled_at: date,
      planned_quantity: quantity || null, planned_unit: unit || null,
    }, 'המועד נשמר.')
    close()
  }
  return <SaveForm onSave={save} cancel={close} submitLabel="שמירת מועד">
    <DateTimeField future event="הנטילה המתוכננת" original={plan?.scheduled_at}/>
    <div className="cards">
      <FormField label="כמות מתוכננת (רשות)">
        <input type="number" name="planned_quantity" min="0" step="any" inputMode="decimal"
          defaultValue={plan?.planned_quantity ?? ''}/>
      </FormField>
      <FormField label="יחידה (רשות)">
        <input name="planned_unit" defaultValue={plan?.planned_unit ?? ''}/>
      </FormField>
    </div>
  </SaveForm>
}

export function Schedules({ medicine }) {
  const { medication_schedules: plans, medication_intakes: reports, now } = useRecords()
  const [editing, setEditing] = useState(null)
  const list = plans.filter(p => p.medication_id === medicine.id)
  const close = () => setEditing(null)
  return <details>
    <summary className="plain">מועדי נטילה ({list.length})</summary>
    <div className="stack">
      {!list.length && <p className="muted">אין מועדים לתרופה זו.</p>}
      {list.map(p => {
        const linked = reports.some(r => r.schedule_id === p.id)
        const editable = Date.parse(p.scheduled_at) > now && !linked
        return <div className="stack plan" key={p.id}>
          <div><bdi>{displayTime(p.scheduled_at)}</bdi>
            {p.planned_quantity != null && <span> · {p.planned_quantity} {p.planned_unit}</span>}
            {linked && <span> · מקושר לדיווח</span>}
          </div>
          {editing === p.id ? <ScheduleEditor plan={p} medId={medicine.id} close={close}/> :
            editable && !editing && <div className="record-actions">
              <button type="button" className="record-link" onClick={() => setEditing(p.id)}>עריכת מועד</button>
              <Remove table="medication_schedules" id={p.id} label={'המועד של ' + medicine.name + ' ' + displayTime(p.scheduled_at)}/>
            </div>}
        </div>
      })}
      {editing === 'new' ? <ScheduleEditor medId={medicine.id} close={close}/> :
        !editing && <button type="button" className="record-link" onClick={() => setEditing('new')}>הוספת מועד</button>}
    </div>
  </details>
}
