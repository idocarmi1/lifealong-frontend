import { useRef, useState } from 'react'
import { ActionButton } from '../Shared/Shared.jsx'
import { useRecords } from './context.js'

export function SaveForm({ className = '', children, submitLabel, onSave, cancel }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef(false)
  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    pending.current = true
    const values = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      const message = await onSave(values)
      if (typeof message === 'string') setError(message)
    } catch {
      setError('לא התקבל אישור שמירה. בדקי את החיבור ואת הרשימה לפני ניסיון נוסף.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  return <form className={'stack record-form ' + className} onSubmit={submit} autoComplete="off" aria-busy={busy}>
    <fieldset className="stack" disabled={busy}>{children}</fieldset>
    {error && <p role="alert" className="inline-error">{error}</p>}
    <div className="record-actions">
      <ActionButton type="submit" disabled={busy}>{busy ? 'שומרת…' : submitLabel}</ActionButton>
      <ActionButton secondary onClick={cancel} disabled={busy}>ביטול</ActionButton>
    </div>
  </form>
}

export function Remove({ table, id, label, onRemoved }) {
  const { write } = useRecords()
  const [status, setStatus] = useState('')
  async function remove() {
    if (!window.confirm('למחוק את ' + label + '? הפעולה לא ניתנת לביטול.')) return
    setStatus('busy')
    try {
      await write(table, id, null, 'הרשומה נמחקה.')
      onRemoved?.()
    } catch (error) {
      setStatus(table === 'pain_reports' && error.code === '23503' ? 'attached' : 'error')
    }
  }
  return <>
    <button type="button" className="record-link remove" disabled={status === 'busy'} onClick={remove}>מחיקה</button>
    {status === 'attached' && <p className="inline-error" role="alert">כדי למחוק את הדיווח, פתחי קודם את ״הקלטה״ ומחקי את קובץ השמע.</p>}
    {status === 'error' && <p className="inline-error" role="alert">המחיקה לא אושרה. רענני את הרשימה ובדקי שוב.</p>}
  </>
}
