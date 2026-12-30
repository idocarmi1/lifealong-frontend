import { Link, useLocation } from 'react-router-dom'
import { PageHeader, Icon, InfoBanner, ActionButton } from '../components/Shared/Shared.jsx'
import MedicationCard from '../components/Medication/MedicationCard.jsx'
import { medicines } from '../data/demo.js'

function DailySummaryCard() {
  const total = medicines.length
  const recorded = medicines.filter(medicine => medicine.recorded).length
  const percent = Math.round(recorded / total * 100)
  const intake = recorded === 1 ? 'נטילה אחת' : `${recorded} נטילות`
  const verb = recorded === 1 ? 'תועדה' : 'תועדו'
  const planned = total === 2 ? 'שתי תרופות' : `${total} תרופות`
  const mobileSummary = `${planned} מתוכננות להיום. ${intake} ${verb}.`
  const desktopSummary = `${verb} ${intake} מתוך ${total === 2 ? 'שתיים' : total}`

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
    <progress value={recorded} max={total} aria-label="נטילות שתועדו היום" aria-valuetext={mobileSummary}/>
    <p className="summary-mobile" aria-hidden="true">{mobileSummary}</p>
    <p className="summary-desktop">{desktopSummary}</p>
  </section>
}
function QuickActionButton({ icon, to, children }) {
  return <Link className="card quick" to={to}><Icon name={icon}/>{children}<Icon name="arrow"/></Link>
}
export default function TodayDashboard({ name }) {
  const { state, search } = useLocation()
  const empty = !medicines.length || new URLSearchParams(search).get('demo') === 'empty'
  return <>
    <PageHeader title={name && name !== 'משתמשת' ? `שלום ${name}` : 'שלום'} home subtitle={<>יום ראשון, 13 בדצמבר 2026<span className="demo-time"> · 17:22</span></>}/>
    {state?.simulated && <div role="status" className="info success">ההדגמה הושלמה. הדיווח לא נשמר ונתוני הדוגמה נשארו כפי שהיו.</div>}
    {empty ? <section className="card stack"><h2>עדיין לא הוספת תרופות</h2>
      <p>כאן יופיעו התרופות שלך והמעקב היומי שלך.</p>
      <ActionButton to="/medications#add">הוספת תרופה ראשונה</ActionButton>
    </section> : <>
      <DailySummaryCard/>
      <section className="stack dashboard-medicines">
        <div className="row">
          <h2>התרופות שלי</h2>
          <Link className="plain" to="/medications">
            <span>לכל התרופות<span className="link-suffix"> שלי</span></span><Icon name="arrow"/>
          </Link>
        </div>
        <div className="cards">{medicines.map(m => <MedicationCard key={m.id} medicine={m}/>)}</div>
      </section>
    </>}
    <section className="stack quick-report"><h2>תיעוד מהיר</h2><div className="shortcuts">
      <QuickActionButton icon="report" to="/intake">תיעוד נטילת תרופה</QuickActionButton>
      <QuickActionButton icon="pain" to="/pain">דיווח כאב או תסמין</QuickActionButton>
      <QuickActionButton icon="list" to="/medications">התרופות שלי</QuickActionButton>
    </div></section>
    <InfoBanner>הנתונים המוצגים הם דיווחים לדוגמה בלבד ואינם מהווים המלצה רפואית.</InfoBanner>
  </>
}
