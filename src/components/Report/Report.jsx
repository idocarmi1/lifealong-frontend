import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { InfoBanner } from '../Shared/Shared.jsx'
import { SaveForm } from '../Records/Actions.jsx'
import { instant, localParts, normalizeDate, normalizeTime } from '../../lib/tracking.js'
import './Report.css'

export function FormField({ label, children }) {
  return <label className="stack">{label}{children}</label>
}

export function DateTimeField({ event, original, future = false }) {
  const [initial] = useState(() => future && !original ? { date: '', time: '' } : localParts(original || Date.now()))
  const [parts, setParts] = useState(initial)
  function field(key, label, placeholder, normalize) {
    return <FormField label={label}>
      <input type="text" name={key} dir="ltr" inputMode="numeric" placeholder={placeholder}
        value={parts[key]} onChange={e => setParts({ ...parts, [key]: e.target.value })}
        onBlur={() => setParts(prev => ({ ...prev, [key]: normalize(prev[key]) || prev[key] }))} required/>
    </FormField>
  }
  return <div className="stack time-group">
    <div className="cards">
      {field('date', 'תאריך ' + event + ' (יום/חודש/שנה)', 'DD/MM/YYYY', normalizeDate)}
      {field('time', 'שעת ' + event + ' (24 שעות)', 'HH:MM', normalizeTime)}
    </div>
    <div className="row muted"><span>לפי שעון ישראל</span>
      {!future && <button type="button" className="record-link"
        onClick={() => setParts(localParts(Date.now()))}>עדכון לעכשיו</button>}
    </div>
  </div>
}

export default function Report({ children, submitLabel, hint, onSave, original, cancelTo, onCancel }) {
  const navigate = useNavigate()
  async function submit(form) {
    const date = instant(form.get('date'), form.get('time'), original)
    if (!date) return 'בדקי את התאריך והשעה. יש לבחור שעה תקינה וחד־משמעית לפי שעון ישראל.'
    if (Date.parse(date) > Date.now()) return 'אפשר לתעד אירוע שכבר התרחש בלבד. בדקי את התאריך והשעה.'
    return onSave(form, date)
  }
  return <div className="stack report live-report">
    <InfoBanner>הדיווח יישמר בחשבון התרגול. השתמשי בנתונים פיקטיביים בלבד.</InfoBanner>
    <SaveForm className="card" submitLabel={submitLabel} onSave={submit}
      cancel={onCancel || (() => navigate(cancelTo || '/dashboard'))}>
      {children}
      <p className="muted">{hint}</p>
    </SaveForm>
  </div>
}
