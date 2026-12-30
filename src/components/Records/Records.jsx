import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { loadRecords, saveRecord, updatedRows } from '../../lib/records.js'
import { RecordsContext } from './context.js'
import { ActionButton } from '../Shared/Shared.jsx'

export default function Records({ uid, pain, children, now }) {
  const [rows, setRows] = useState(null)
  const [retry, setRetry] = useState(0)
  const [failed, setFailed] = useState(false)
  const [notice, setNotice] = useState('')
  const { hash } = useLocation()
  const feedback = useRef(null)
  useEffect(() => {
    if (pain && notice) feedback.current?.scrollIntoView({ block: 'start' })
  }, [notice, pain])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    loadRecords(uid, pain, signal)
      .then(value => { if (!signal.aborted) setRows(value) })
      .catch(() => { if (!signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [uid, pain, retry])

  const ready = Boolean(rows)
  useEffect(() => {
    if (!ready || !hash) return
    const target = document.getElementById(hash.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }, [ready, hash])

  async function write(table, id, values, message) {
    setNotice('')
    const saved = await saveRecord(uid, table, id, values)
    setRows(prev => ({ ...prev, [table]: updatedRows(prev[table], table, id, saved, !values) }))
    if (message) setNotice(message)
    return saved
  }

  if (failed) return <div role="alert" className="card stack">
    <p>לא הצלחנו לטעון את הנתונים. בדקי את החיבור ונסי שוב.</p>
    <ActionButton onClick={() => { setFailed(false); setRetry(n => n + 1) }}>ניסיון חוזר</ActionButton>
  </div>
  if (!rows) return <p role="status" className="info">טוענים את הנתונים שלך…</p>
  return <RecordsContext.Provider value={{ ...rows, write, now }}>
    {notice && <p ref={feedback} role="status" className="info success">{notice}</p>}
    {children}
  </RecordsContext.Provider>
}
