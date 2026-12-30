import { useState, useRef } from 'react'
import { SymbolIcon } from './Artwork.jsx'

function Entry({ icon, name, detail, time }) {
  return (
    <div className="record">
      <span className="ico">
        <SymbolIcon name={icon} size={20} />
      </span>
      <div>
        <b>{name}</b>
        <small>{detail}</small>
      </div>
      <time>{time}</time>
    </div>
  )
}

function Options({ choices, selected, onSelect, label, numeric }) {
  return (
    <div className="picks" role="group" aria-label={label} dir={numeric ? 'ltr' : 'rtl'}>
      {choices.map((v) => (
        <button type="button" key={v} aria-pressed={v === selected} onClick={() => onSelect(v)}>
          {v}
        </button>
      ))}
    </div>
  )
}

function Waves() {
  return (
    <svg
      className="lines"
      viewBox="0 0 1440 540"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
    >
      {Array.from({ length: 18 }, (_, i) => (
        <path
          key={i}
          d={`M-5 ${205 + i * 9} C 315 ${655 - i * 2} 450 ${i * 17} 792 ${340 + i * 9} S 1125 ${640 - i * 6} 1450 ${278 + i * 13}`}
          stroke="#65cfc7"
          strokeOpacity=".17"
        />
      ))}
    </svg>
  )
}

// Deliberately isolated from account data, storage and network calls.
export default function Demo() {
  const [screen, setScreen] = useState(0)
  const [intensity, setIntensity] = useState(4)
  const [place, setPlace] = useState('גב')
  const [entry, setEntry] = useState('')
  const controls = useRef(null)
  const result = (intensity === 0 ? 'ללא כאב' : place) + ' · עוצמה ' + intensity + ' מתוך 10'
  function activate(index) {
    setScreen(index)
    controls.current.children[index].focus({ preventScroll: true })
    controls.current.scrollIntoView({ block: 'nearest' })
  }
  function reset() {
    setIntensity(4)
    setPlace('גב')
    setEntry('')
    activate(0)
  }
  return (
    <section id="preview" className="play" aria-labelledby="trytitle" tabIndex={-1}>
      <Waves />
      <div className="wrap live">
        <div className="lead appear">
          <div className="eyebrow">
            <i />
            התנסות קצרה בלי הרשמה
          </div>
          <h2 id="trytitle">
            מה כבר לקחתי?
            <br />
            <em>מה נשאר להיום?</em>
          </h2>
          <p>
            אפשר לעבור בין הסיכום היומי להיסטוריה, או לנסות דיווח כאב. בוחרים עוצמה ומיקום ורואים איך
            הדיווח יופיע ביומן.
          </p>
          <button type="button" className="primary" onClick={() => activate(1)}>
            נסו לדווח על כאב <SymbolIcon name="arrow-left" size={20} />
          </button>
          <small>
            <SymbolIcon name="lock-keyhole" size={16} />
            הדוגמה מתאפסת ברענון. אין להזין מידע רפואי אמיתי.
          </small>
        </div>
        <div className="sample appear" aria-label="יומן הדגמה" role="group">
          <div className="stop">
            <b>היומן של רונית</b>
            <small>נתוני הדגמה</small>
          </div>
          <div className="switch" ref={controls} role="group" aria-label="מסכי היומן">
            {['היום', 'דיווח כאב', 'היסטוריה'].map((title, i) => (
              <button type="button" key={title} aria-pressed={screen === i} onClick={() => setScreen(i)}>
                {title}
              </button>
            ))}
          </div>
          <div className="panel" hidden={screen !== 0}>
            <div className="daily">
              <span className="ring" dir="ltr">
                <svg viewBox="0 0 74 74" aria-hidden="true">
                  <circle cx="37" cy="37" r="33" pathLength="100" />
                </svg>
                50%
              </span>
              <div>
                <b>סיכום יומי</b>
                <p>תועדה נטילה אחת מתוך שתיים</p>
              </div>
            </div>
            <Entry icon="circle-check" name="תרופה א׳" detail="נטילה תועדה" time="08:00" />
            <Entry icon="clock-3" name="תרופה ב׳" detail="מועד מתוכנן" time="20:00" />
          </div>
          <div className="panel test" hidden={screen !== 1}>
            <b>מה עוצמת הכאב?</b>
            <Options
              choices={Array.from({ length: 11 }, (_, i) => i)}
              selected={intensity}
              onSelect={setIntensity}
              label="עוצמת כאב מ־0 עד 10"
              numeric
            />
            {intensity > 0 && (
              <div className="loc">
                <b>איפה כואב?</b>
                <Options
                  choices={['ראש', 'גב', 'בטן', 'רגל']}
                  selected={place}
                  onSelect={setPlace}
                  label="מיקום הכאב"
                />
              </div>
            )}
            <small aria-live="polite" className="result">
              {result}
            </small>
            <button
              type="button"
              id="confirm"
              onClick={() => {
                setEntry(result)
                activate(2)
              }}
            >
              <SymbolIcon name="plus" size={18} />
              {entry ? 'עדכון דיווח הדוגמה' : 'הוספה להיסטוריית הדוגמה'}
            </button>
          </div>
          <div className="panel hist" hidden={screen !== 2}>
            <div id="new" hidden={!entry}>
              <div className="record">
                <span className="ico">
                  <SymbolIcon name="check-check" size={20} />
                </span>
                <div>
                  <b>דיווח כאב לדוגמה</b>
                  <small>{entry}</small>
                </div>
                <button type="button" id="undo" onClick={reset}>
                  <SymbolIcon name="rotate-ccw" size={16} />
                  איפוס
                </button>
              </div>
            </div>
            <Entry icon="pill" name="תרופה א׳" detail="היום · יחידה אחת" time="08:00" />
            <Entry icon="activity" name="דיווח כאב" detail="אתמול · גב · עוצמה 4 מתוך 10" time="21:30" />
            <Entry icon="pill" name="תרופה ב׳" detail="אתמול · יחידה אחת" time="20:00" />
          </div>
          <span className="visually-hidden" role="status">
            {entry ? 'דיווח הדוגמה בהיסטוריה. ' + entry : ''}
          </span>
        </div>
      </div>
    </section>
  )
}
