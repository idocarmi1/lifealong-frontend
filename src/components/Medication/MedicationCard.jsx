import { ActionButton, Icon } from '../Shared/Shared.jsx'

export default function MedicationCard({ medicine, children }) {
  const { name, purpose, time, source, recorded, elapsed, id } = medicine
  return <article className="card stack">
    <div className="line"><span className="tile"><Icon name="pill"/></span>
      <div><h3>{name}</h3><p className="muted">מטרת התרופה: {purpose}</p></div>
    </div>
    {children ?? <>
      <div className="medicine-status"><span className={recorded ? 'tag success' : 'tag neutral'}>
        <Icon name={recorded ? 'check' : 'clock'}/>{recorded ? 'תועדה ב־' + time : 'טרם תועדה היום'}
      </span></div>
      <dl>
        <div><dt>כמות שתועדה היום</dt><dd>{recorded ? 'יחידה אחת' : '0 יחידות'}</dd></div>
        <div><dt>נטילה אחרונה</dt><dd>{recorded ? 'היום' : 'אתמול'} ב־<bdi>{time}</bdi></dd></div>
        <div><dt>זמן שחלף</dt><dd>{elapsed}</dd></div>
      </dl>
      <p className="muted medicine-source"><span>מטרת התרופה: {purpose} · </span>מקור המידע: {source}</p>
      <ActionButton to={'/intake?med=' + id}><Icon name="report"/><Icon name="pencil"/>תיעוד נטילה</ActionButton>
    </>}
  </article>
}
