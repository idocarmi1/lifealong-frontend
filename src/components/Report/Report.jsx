import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionButton, InfoBanner } from '../Shared/Shared.jsx'
import './Report.css'

const FieldError = createContext(null)
const messages = {
  medication: 'בחרי תרופה מהרשימה.',
  quantity: 'הזיני כמות גדולה מאפס.',
  unit: 'בחרי יחידת מדידה.',
  intensity: 'בחרי עוצמת כאב.',
  location: 'הזיני את מיקום הכאב.',
  date: 'הזיני תאריך תקין, למשל 03/12/2026.',
  time: 'הזיני שעה תקינה, למשל 13:45.',
}

export function ErrorMessage({ name }) {
  const error = useContext(FieldError)
  if (!name || error?.field !== name) return null
  return <p id="report-error" className="inline-error" role="alert">{messages[name]}</p>
}

export function FormField({ label, children, example }) {
  return <div className="stack">
    <label className="stack">{label}{children}</label>
    <ErrorMessage name={children.props.name}/>
    {example && <p className="muted" id={children.props.name + '-example'}>{example}</p>}
  </div>
}

// Read numeric input in day/month/year order, independent of browser locale.
function normalizeDate(text) {
  const match = /^(?:(\d{2})(\d{2})(\d{4})|(\d{1,2})\/(\d{1,2})\/(\d{4}))$/.exec(text.trim())
  if (!match) return ''
  const day = match[1] ?? match[4]
  const month = match[2] ?? match[5]
  const year = match[3] ?? match[6]
  const date = new Date(0)
  date.setUTCFullYear(Number(year), Number(month) - 1, Number(day))
  if (Number(year) === 0 || date.getUTCFullYear() !== Number(year) ||
    date.getUTCMonth() + 1 !== Number(month) || date.getUTCDate() !== Number(day)) return ''
  return [day.padStart(2, '0'), month.padStart(2, '0'), year].join('/')
}

function normalizeTime(text) {
  const match = /^([01]?\d|2[0-3]):?([0-5]\d)$/.exec(text.trim())
  if (!match) return ''
  return match[1].padStart(2, '0') + ':' + match[2]
}

function formatInput(e) {
  const field = e.currentTarget
  const normalize = field.name === 'date' ? normalizeDate : normalizeTime
  field.value = normalize(field.value) || field.value
}

// Some browsers reveal only the caret when tabbing into a multiline field.
// Let native scrolling finish first. Validation handles its own error message.
function revealField({ target }) {
  if (!target.matches('input:not([type="radio"]), select, textarea')) return
  requestAnimationFrame(() => {
    if (target.matches(':focus-visible:not([aria-invalid])')) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  })
}

export function DateTimeField({ event }) {
  return <div className="cards">
    <FormField label={'תאריך ' + event + ' (יום/חודש/שנה)'}
      example={<>ל־3 בדצמבר 2026 הקלידי <bdi>03122026</bdi>.</>}>
      <input type="text" name="date" dir="ltr" inputMode="numeric" placeholder="DD/MM/YYYY"
        onBlur={formatInput} aria-describedby="date-example" required/>
    </FormField>
    <FormField label={'שעת ' + event + ' (24 שעות)'}
      example={<>לשעה <bdi>13:45</bdi> הקלידי <bdi>1345</bdi>.</>}>
      <input type="text" name="time" dir="ltr" inputMode="numeric" placeholder="HH:MM"
        onBlur={formatInput} aria-describedby="time-example" required/>
    </FormField>
  </div>
}

function isInvalid(field) {
  if (!field.willValidate) return false
  if (!field.validity.valid) return true
  switch (field.name) {
    case 'quantity': return !(field.valueAsNumber > 0)
    case 'location': return !field.value.trim()
    case 'date': return !normalizeDate(field.value)
    case 'time': return !normalizeTime(field.value)
    default: return false
  }
}

export default function Report({ children, submitLabel, hint }) {
  const navigate = useNavigate()
  const [scenario, setScenario] = useState('ok')
  const [error, setError] = useState(null)
  const form = useRef(null)
  const button = useRef(null)

  useLayoutEffect(() => {
    if (!error) return
    if (!error.field) {
      button.current?.focus()
      return
    }
    const controls = form.current.querySelectorAll('[name="' + error.field + '"]')
    const message = form.current.querySelector('#report-error')
    const previous = Array.from(controls, control => control.getAttribute('aria-describedby'))
    controls.forEach((control, index) => {
      control.setAttribute('aria-invalid', 'true')
      control.setAttribute('aria-describedby', ['report-error', previous[index]].filter(Boolean).join(' '))
    })
    controls[0].focus({ preventScroll: true })
    message.scrollIntoView({ block: 'center' })
    return () => controls.forEach((control, index) => {
      control.removeAttribute('aria-invalid')
      if (previous[index]) control.setAttribute('aria-describedby', previous[index])
      else control.removeAttribute('aria-describedby')
    })
  }, [error])

  function complete() {
    navigate('/dashboard', { replace: true, state: { simulated: true } })
  }

  function submit(e) {
    e.preventDefault()
    const invalid = Array.from(e.currentTarget.elements).find(isInvalid)
    if (invalid) {
      setError({ field: invalid.name })
      return
    }
    if (scenario !== 'ok') {
      setError({ message: scenario === 'offline' ? 'הדיווח טרם נשלח. בהדגמה אין חיבור כרגע.'
        : 'השמירה טרם אושרה בהדגמה. הפרטים נשארו בטופס.' })
      return
    }
    complete()
  }

  function clearError(e) {
    if (error && (!error.field || e.target.name === error.field)) setError(null)
  }
  return <form ref={form} autoComplete="off" noValidate className="stack report"
    onSubmit={submit} onInput={clearError} onFocus={revealField}>
    <InfoBanner>הדגמה בלבד. השתמשי בפרטים פיקטיביים. הדיווח לא יישמר.</InfoBanner>
    <FieldError.Provider value={error}>
      <div className="card stack">{children}</div>
    </FieldError.Provider>
    <InfoBanner>{hint}</InfoBanner>
    <details className="card">
      <summary className="plain">בדיקת מצבי שמירה</summary>
      <FormField label="תוצאת ההדגמה">
        <select value={scenario} onChange={e => setScenario(e.target.value)}>
          <option value="ok">תקין</option><option value="offline">ללא חיבור</option>
          <option value="pending">טרם אושרה</option>
        </select>
      </FormField>
    </details>
    {error?.message && <div className="card stack error" role="alert">
      <p>{error.message}</p>
      <ActionButton secondary ref={button} onClick={complete}>ניסיון חוזר במצב תקין</ActionButton>
    </div>}
    <ActionButton type="submit">{submitLabel}</ActionButton>
    <ActionButton to="/dashboard" secondary>ביטול</ActionButton>
  </form>
}
