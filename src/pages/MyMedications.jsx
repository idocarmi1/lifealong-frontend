import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ActionButton, Icon } from '../components/Shared/Shared.jsx'
import MedicationCard from '../components/Medication/MedicationCard.jsx'
import { MedicationEditor, Schedules } from '../components/Medication/Editors.jsx'
import { useRecords } from '../components/Records/context.js'
import { Remove } from '../components/Records/Actions.jsx'
import { displayTime } from '../lib/tracking.js'

function Details({ medicine: m }) {
  const [editing, setEditing] = useState(false)
  if (editing) return <MedicationEditor medicine={m} close={() => setEditing(false)}/>
  const entries = [
    ['חוזק התרופה', [m.strength, m.strength_unit].filter(Boolean).join(' ')],
    ['צורת מתן', m.dosage_form], ['מרווח בין נטילות', m.interval_text],
    ['הנחיות שתועדו', m.instructions], ['מקור המידע', m.source], ['עדכון אחרון', displayTime(m.updated_at)],
  ]
  return <>
    <dl>{entries.map(([label, text]) => <div key={label}><dt>{label}</dt><dd><bdi>{text || 'לא צוין'}</bdi></dd></div>)}</dl>
    <Schedules medicine={m}/>
    <button type="button" className="record-link" onClick={() => setEditing(true)}>עריכת פרטי תרופה</button>
    <ActionButton to={'/intake?med=' + m.id}>תיעוד נטילה של {m.name}</ActionButton>
  </>
}

export default function MyMedications() {
  const { hash, state } = useLocation()
  const [adding, setAdding] = useState(hash === '#add')
  const { medications, medication_intakes: history } = useRecords()
  const names = new Map(medications.map(m => [m.id, m.name]))
  return <>
    <div className="summary line"><Icon name="pill"/><b>{medications.length === 1 ? 'תרופה אחת רשומה' :
      medications.length ? medications.length + ' תרופות רשומות' : 'עדיין לא נוספו תרופות'}</b></div>
    <section className="cards" aria-label="פרטי התרופות">
      {medications.map(m => <MedicationCard key={m.id} medicine={m}><Details medicine={m}/></MedicationCard>)}
    </section>
    <div className="cards">
      <div className="card stack" id="add" tabIndex={-1}>
        {adding ? <MedicationEditor close={() => setAdding(false)}/> :
          <button className="record-link" type="button" onClick={() => setAdding(true)}>+ הוספת תרופה</button>}
      </div>
      {!adding && medications.length > 0 && <ActionButton to="/intake"><Icon name="report"/>תיעוד נטילה</ActionButton>}
    </div>
    <section className="stack" aria-labelledby="history">
      <h2 id="history" tabIndex={-1}>היסטוריית נטילות</h2>
      {state?.corrected && <p className="info success" role="status">הדיווח עודכן.</p>}
      {!history.length && <p>עדיין לא תועדו נטילות.</p>}
      <ol className="stack history-list">{history.map(item => <li className="card row" key={item.id}>
        <div><strong>{names.get(item.medication_id)}</strong>
          <p className="muted">{item.quantity} {item.unit} · <bdi>{displayTime(item.taken_at)}</bdi></p>
        </div>
        <div className="record-actions">
          <Link className="record-link" to={'/intake?edit=' + item.id}>תיקון</Link>
          <Remove table="medication_intakes" id={item.id} label={'דיווח הנטילה מ־' + displayTime(item.taken_at)}/>
        </div>
      </li>)}</ol>
    </section>
  </>
}
