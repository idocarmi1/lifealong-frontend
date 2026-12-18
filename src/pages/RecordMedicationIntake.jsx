import { useLayoutEffect, useRef } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/Shared/Shared.jsx'
import Report, { FormField, DateTimeField, ErrorMessage } from '../components/Report/Report.jsx'
import { medicines } from '../data/demo.js'

function MedicationOptionCard({ medicine, selected, onSelect }) {
  return <label className="choice">
    <input type="radio" name="medication" value={medicine.id} defaultChecked={selected} onChange={() => onSelect(medicine.id)} required/>
    <span><strong>{medicine.name}</strong><br/>חוזק וצורת מתן לדוגמה</span>
  </label>
}

export default function RecordMedicationIntake() {
  const [params, setParams] = useSearchParams()
  const { key } = useLocation()
  const selection = useRef(null)
  const ids = params.getAll('med')
  const selected = ids.length === 1 ? medicines.find(m => m.id === ids[0]) : null

  function select(id) {
    selection.current = id
    setParams({ med: id }, { replace: true })
  }

  // Restore keyboard focus only for an explicit radio selection.
  useLayoutEffect(() => {
    if (selected && selection.current === selected.id) {
      document.querySelector('input[name="medication"]:checked')?.focus()
    }
    selection.current = null
  }, [key, selected])
  return <>
    <PageHeader title="תיעוד נטילת תרופה" subtitle="רישום נטילה שבוצעה בפועל"/>
    <Report key={key} submitLabel="שמירת דיווח" hint="בדקי שהפרטים נכונים לפני שמירת הדיווח.">
      <fieldset className="stack"><legend>בחירת תרופה</legend>
        <p className="muted">בחירת תרופה אחרת מאפסת את פרטי הנטילה.</p>
        <ErrorMessage name="medication"/>
        {medicines.map(m => <MedicationOptionCard key={m.id} medicine={m} selected={selected?.id === m.id} onSelect={select}/>)}
      </fieldset>
      <div className="cards">
        <FormField label="כמות שנלקחה"><input type="number" name="quantity" inputMode="decimal" step="any" required/></FormField>
        <FormField label="יחידת מדידה">
          <select name="unit" required defaultValue=""><option value="">בחרי יחידה</option>
            <option value="demo">יחידה לדוגמה</option>
          </select>
        </FormField>
      </div>
      <DateTimeField event="הנטילה בפועל"/>
    </Report>
  </>
}
