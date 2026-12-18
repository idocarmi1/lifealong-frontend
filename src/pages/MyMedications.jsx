import { useLocation } from 'react-router-dom'
import { PageHeader, ActionButton, Icon } from '../components/Shared/Shared.jsx'
import MedicationCard from '../components/Medication/MedicationCard.jsx'
import { medicines, historyItems } from '../data/demo.js'

function MedicationCountCard() {
  return <div className="summary line"><Icon name="pill"/><b>{medicines.length} תרופות רשומות</b></div>
}

function MedicationDetails({ medicine }) {
  return <dl>
    <div><dt>חוזק התרופה</dt><dd>לא הוזן</dd></div>
    <div><dt>יחידת מדידה</dt><dd>יחידה לדוגמה</dd></div>
    <div><dt>צורת מתן</dt><dd>לא הוזנה</dd></div>
    <div><dt>מינון כפי שהוזן</dt><dd>נתוני הדגמה בלבד</dd></div>
    <div><dt>שעה לדוגמה</dt><dd>{medicine.time}</dd></div>
    <div><dt>מרווח בין נטילות</dt><dd>לא הוזן</dd></div>
    <div><dt>הנחיות רפואיות שתועדו</dt><dd>לא הוזנו</dd></div>
    <div><dt>מקור המידע</dt><dd>{medicine.source}</dd></div>
    <div><dt>עדכון אחרון</dt><dd>{medicine.updated}</dd></div>
  </dl>
}

function IntakeHistoryItem({ item }) {
  return <li className="card row"><div><strong>{item.medicine.name}</strong>
    <p className="muted">כמות שתועדה לדוגמה · יחידה אחת</p></div>
    <div><b>{item.time}</b><p className="muted">{item.date}</p></div></li>
}

export default function MyMedications() {
  const { hash } = useLocation()
  return <>
    <PageHeader title="התרופות שלי" subtitle="רשימת התרופות, הפרטים וההנחיות כפי שתועדו"/>
    <MedicationCountCard/>
    <section className="cards" aria-label="פרטי התרופות">
      {medicines.map(m => <MedicationCard key={m.id} medicine={m}>
        <MedicationDetails medicine={m}/>
        <details><summary className="plain">עריכת פרטי תרופה</summary>
          <p className="muted">העריכה אינה זמינה בהדגמה. פרטי התרופה קבועים.</p>
        </details>
        <ActionButton to={'/intake?med=' + m.id}>תיעוד נטילה של {m.name}</ActionButton>
      </MedicationCard>)}
    </section>
    <div className="cards">
      <details className="card" open={hash === '#add'} id="add" tabIndex={-1}>
        <summary className="plain">הוספת תרופה</summary>
        <p className="muted">בהדגמה מוצגות שתי תרופות קבועות. הוספת תרופות אינה זמינה.</p>
      </details>
      <ActionButton to="/intake"><Icon name="report"/>תיעוד נטילה</ActionButton>
    </div>
    <section className="stack" aria-labelledby="history">
      <h2 id="history" tabIndex={-1}>היסטוריית נטילות</h2>
      <ol className="stack history-list">{historyItems.map(item =>
        <IntakeHistoryItem key={item.date + item.time} item={item}/>)}</ol>
    </section>
  </>
}
