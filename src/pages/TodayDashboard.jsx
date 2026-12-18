import { Link, useLocation } from 'react-router-dom'
import { PageHeader, Icon, InfoBanner, ActionButton } from '../components/Shared/Shared.jsx'
import MedicationCard from '../components/Medication/MedicationCard.jsx'
import { medicines } from '../data/demo.js'

function DailySummaryCard() {
  return <section className="summary stack">
    <div className="row"><h2>סיכום יומי</h2><b>1 מתוך 2</b></div>
    <progress value="1" max="2" aria-label="נטילות שתועדו היום"/>
    <p>שתי תרופות מתוכננות להיום. נטילה אחת תועדה.</p>
  </section>
}
function QuickActionButton({ icon, to, children }) {
  return <Link className="card quick" to={to}><Icon name={icon}/>{children}<Icon name="arrow"/></Link>
}
export default function TodayDashboard() {
  const { state, search } = useLocation()
  const empty = new URLSearchParams(search).get('demo') === 'empty'
  return <>
    <PageHeader title="שלום רונית" home subtitle="יום ראשון, 13 בדצמבר 2026 · 17:22"/>
    {state?.simulated && <div role="status" className="info success">ההדגמה הושלמה. הדיווח לא נשמר ונתוני הדוגמה נשארו כפי שהיו.</div>}
    {empty ? <section className="card stack"><h2>עדיין לא הוספת תרופות</h2>
      <p>כאן יופיעו התרופות שלך והמעקב היומי שלך.</p>
      <ActionButton to="/medications#add">הוספת תרופה ראשונה</ActionButton>
    </section> : <>
      <DailySummaryCard/>
      <section className="stack">
        <div className="row"><h2>התרופות שלי</h2><Link className="plain" to="/medications">לכל התרופות שלי<Icon name="arrow"/></Link></div>
        <div className="cards">{medicines.map(m => <MedicationCard key={m.id} medicine={m}/>)}</div>
      </section>
    </>}
    <section className="stack"><h2>תיעוד מהיר</h2><div className="shortcuts">
      <QuickActionButton icon="report" to="/intake">תיעוד נטילת תרופה</QuickActionButton>
      <QuickActionButton icon="pain" to="/pain">דיווח כאב או תסמין</QuickActionButton>
      <QuickActionButton icon="list" to="/medications">התרופות שלי</QuickActionButton>
    </div></section>
    <InfoBanner>הנתונים המוצגים הם דיווחים לדוגמה בלבד ואינם מהווים המלצה רפואית.</InfoBanner>
  </>
}
