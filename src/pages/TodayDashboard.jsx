import { Link, useLocation } from 'react-router-dom'
import { Icon, InfoBanner, ActionButton } from '../components/Shared/Shared.jsx'
import MedicationCard from '../components/Medication/MedicationCard.jsx'
import { useRecords } from '../components/Records/context.js'
import { summarize } from '../lib/tracking.js'

function DailySummaryCard({ total, recorded }) {
  if (!total) return <section className="summary stack"><h2>סיכום יומי</h2><p>אין מועדי נטילה מתוכננים להיום.</p></section>
  const percent = Math.round(recorded / total * 100)
  const summary = `תיעוד נטילה קיים עבור ${recorded} מתוך ${total} מועדים להיום`

  return <section className="summary stack daily-summary">
    <div className="summary-ring" aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="var(--progress-stroke)">
        <defs>
          <linearGradient id="intake-fill" x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="var(--progress-start)"/>
            <stop offset=".55" stopColor="var(--progress-midpoint)"/>
            <stop offset="1" stopColor="var(--progress-end)"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="44.5" stroke="currentColor" opacity="var(--progress-track-opacity)"/>
        <circle cx="50" cy="50" r="44.5" stroke="url(#intake-fill)" pathLength="100"
          strokeDasharray={`${percent} 100`} transform="rotate(-90 50 50)"/>
      </svg>
      <b dir="ltr">{percent}%</b>
    </div>
    <div className="row"><h2>סיכום יומי</h2><b aria-hidden="true">{recorded} מתוך {total}</b></div>
    <progress value={recorded} max={total} aria-label="נטילות שתועדו היום" aria-valuetext={summary}/>
    <p className="summary-mobile" aria-hidden="true">{summary}</p>
    <p className="summary-desktop">{summary}</p>
  </section>
}
function QuickActionButton({ icon, to, children }) {
  return <Link className="card quick" to={to}><Icon name={icon}/>{children}<Icon name="arrow"/></Link>
}
export default function TodayDashboard({ now }) {
  const { state } = useLocation()
  const { medications, medication_schedules, medication_intakes } = useRecords()
  const { medicines, total, recorded } = summarize(medications, medication_schedules, medication_intakes, now)
  return <>
    {state?.savedIntake && <div role="status" className="info success">הנטילה נשמרה בחשבון.</div>}
    {!medicines.length ? <section className="card stack"><h2>עדיין לא הוספת תרופות</h2>
      <p>כאן יופיעו התרופות שלך והמעקב היומי שלך.</p>
      <ActionButton to="/medications#add">הוספת תרופה ראשונה</ActionButton>
    </section> : <>
      <DailySummaryCard total={total} recorded={recorded}/>
      <section className="stack dashboard-medicines">
        <div className="row">
          <h2>התרופות שלי</h2>
          <Link className="plain" to="/medications">
            <span>לכל התרופות<span className="link-suffix"> שלי</span></span><Icon name="arrow"/>
          </Link>
        </div>
        <div className="cards">{medicines.map(m => <MedicationCard key={m.id} medicine={m} now={now}/>)}</div>
      </section>
    </>}
    <section className="stack quick-report"><h2>תיעוד מהיר</h2><div className="shortcuts">
      <QuickActionButton icon="report" to="/intake">תיעוד נטילת תרופה</QuickActionButton>
      <QuickActionButton icon="pain" to="/pain">דיווח כאב או תסמין</QuickActionButton>
      <QuickActionButton icon="list" to="/medications">התרופות שלי</QuickActionButton>
    </div></section>
    <InfoBanner>סביבת תרגול בלבד. הדיווחים אינם הנחיות לנטילת תרופות.</InfoBanner>
  </>
}
