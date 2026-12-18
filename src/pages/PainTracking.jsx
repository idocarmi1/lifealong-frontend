import { PageHeader } from '../components/Shared/Shared.jsx'
import Report, { FormField, DateTimeField, ErrorMessage } from '../components/Report/Report.jsx'

function PainIntensityScale() {
  return <fieldset className="stack">
    <legend>עוצמת הכאב <bdi dir="ltr">0–10</bdi></legend>
    <p className="muted">0 מציין שאין כאב. 10 מציין את הכאב החזק ביותר שניתן לתאר.</p>
    <ErrorMessage name="intensity"/>
    <div className="scale" dir="ltr">
      {Array.from({ length: 11 }, (_, value) =>
        <label className="choice" key={value}>
          <input type="radio" name="intensity" required value={value}/>{value}
        </label>)}
    </div>
  </fieldset>
}
function PainLocationField() {
  return <FormField label="מיקום הכאב">
    <input name="location" placeholder="לדוגמה, גב תחתון" required/>
  </FormField>
}
function NotesTextarea() {
  return <FormField label="תיאור חופשי של הכאב (רשות)">
    <textarea name="notes" rows="3" placeholder="תארי במילים שלך את התחושה"/>
  </FormField>
}

export default function PainTracking() {
  return <>
    <PageHeader title="דיווח כאב ותסמינים" subtitle="תיעוד אישי לצורך מעקב לאורך זמן"/>
    <Report submitLabel="שמירת דיווח כאב" hint="הדיווח משקף את התחושה האישית שלך ואינו מהווה אבחנה רפואית.">
      <PainIntensityScale/>
      <PainLocationField/>
      <DateTimeField event="הופעת הכאב"/>
      <NotesTextarea/>
    </Report>
  </>
}
