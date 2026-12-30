import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ActionButton } from '../components/Shared/Shared.jsx'
import { useRecords } from '../components/Records/context.js'
import Report, { FormField, DateTimeField } from '../components/Report/Report.jsx'
import { displayTime } from '../lib/tracking.js'

function IntakeEditor({ initial, item }) {
  const { medications, medication_schedules, write } = useRecords()
  const [selected, setSelected] = useState(initial)
  const plans = medication_schedules.filter(p => p.medication_id === selected)
  const navigate = useNavigate()

  async function save(form, date) {
    const unit = form.get('unit').trim()
    const quantity = form.get('quantity')
    if (!selected || !unit || !(Number(quantity) > 0)) return 'בחרי תרופה, כמות חיובית ויחידת מידה.'
    await write('medication_intakes', item?.id, {
      medication_id: selected, schedule_id: form.get('schedule_id') || null,
      quantity, unit, taken_at: date,
    })
    navigate(item ? '/medications#history' : '/dashboard', {
      replace: true, state: item ? { corrected: true } : { savedIntake: true },
    })
  }

  return <Report submitLabel={item ? 'שמירת תיקון' : 'שמירת דיווח'} onSave={save}
    cancelTo={item ? '/medications#history' : '/dashboard'} original={item?.taken_at}
    hint="בדקי שהפרטים תואמים למה שנלקח בפועל. בחירת תרופה אחרת מאפסת את פרטי הכמות והמועד המתוכנן.">
    <fieldset className="stack"><legend>בחירת תרופה</legend>
      {medications.map(m => <label className="choice" key={m.id}>
        <input type="radio" name="medication" required value={m.id}
          checked={selected === m.id} onChange={() => setSelected(m.id)}/>
        <span><strong>{m.name}</strong><br/>{[m.strength, m.strength_unit, m.dosage_form].filter(Boolean).join(' ') || m.purpose}</span>
      </label>)}
    </fieldset>
    <div className="stack" key={selected}>
      <div className="cards">
        <FormField label="כמות שנלקחה"><input type="number" name="quantity" min="0" step="any"
          inputMode="decimal" defaultValue={selected === item?.medication_id ? item.quantity : ''} required/></FormField>
        <FormField label="יחידת מידה">
          <input list="units" name="unit" required defaultValue={selected === item?.medication_id ? item.unit : ''}/>
        </FormField>
        <datalist id="units">{['יחידה', 'טבליה', 'כמוסה', 'טיפה', 'מ״ל', 'מ״ג'].map(unit => <option key={unit}>{unit}</option>)}</datalist>
      </div>
      {plans.length > 0 && <FormField label="שיוך למועד מתוכנן (רשות)">
        <select name="schedule_id" defaultValue={selected === item?.medication_id ? item.schedule_id || '' : ''}>
          <option value="">ללא שיוך למועד</option>
          {plans.map(p => <option key={p.id} value={p.id}>{displayTime(p.scheduled_at)}</option>)}
        </select>
      </FormField>}
    </div>
    <DateTimeField event="הנטילה בפועל" original={item?.taken_at}/>
  </Report>
}

export default function RecordMedicationIntake() {
  const [params] = useSearchParams()
  const { medications, medication_intakes } = useRecords()
  const item = medication_intakes.find(i => i.id === params.get('edit'))
  if (params.has('edit') && !item) return <p role="alert">הדיווח לא נמצא בחשבון שלך.</p>
  if (!medications.length) return <section className="stack card"><h2>אין עדיין תרופות בחשבון</h2>
    <ActionButton to="/medications#add">הוספת תרופה</ActionButton></section>
  const id = params.getAll('med').length === 1 && medications.find(m => m.id === params.get('med'))?.id
  return <IntakeEditor key={params.toString()} item={item} initial={item?.medication_id || id || ''}/>
}
