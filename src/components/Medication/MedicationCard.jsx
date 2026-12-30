import { ActionButton, Icon } from '../Shared/Shared.jsx'
import { displayTime, elapsed, localParts } from '../../lib/tracking.js'

function Summary({ medicine, now }) {
  const { latest, today, amounts, plans, source, id } = medicine
  const total = [...amounts].map(([unit, value]) => Number(value.toPrecision(14)) + ' ' + unit).join(' · ')
  return <>
    <div className="medicine-status"><span className={today ? 'tag success' : 'tag neutral'}>
      <Icon name={today ? 'check' : 'clock'}/>{today ? 'תועדה ב־' + localParts(today).time : 'טרם תועדה היום'}
    </span></div>
    <dl>
      <div><dt>מועדים להיום</dt><dd>{plans.map(p => localParts(p.scheduled_at).time).reverse().join(' · ') || 'אין מועד מתוכנן'}</dd></div>
      <div><dt>כמות שתועדה היום</dt><dd>{total || 'אין דיווח'}</dd></div>
      <div><dt>נטילה אחרונה</dt><dd><bdi>{latest ? displayTime(latest) : 'אין דיווח'}</bdi></dd></div>
      <div><dt>זמן שחלף</dt><dd>{elapsed(latest, now)}</dd></div>
    </dl>
    <p className="muted medicine-source">מקור המידע · {source || 'לא הוזן'}</p>
    <ActionButton to={'/intake?med=' + id}><Icon name="report"/><Icon name="pencil"/>תיעוד נטילה</ActionButton>
  </>
}

export default function MedicationCard({ medicine, children, now }) {
  return <article className="card stack">
    <div className="line"><span className="tile"><Icon name="pill"/></span>
      <div><h3>{medicine.name}</h3><p className="muted">מטרת התרופה · {medicine.purpose || 'לא הוזנה'}</p></div>
    </div>
    {children ?? <Summary medicine={medicine} now={now}/>}
  </article>
}
