import { useEffect, useRef, useState } from 'react'
import { checkedClip, formats, recordingFor } from '../../lib/recordings.js'
import { displayTime } from '../../lib/tracking.js'
import { ActionButton } from '../Shared/Shared.jsx'

function release(stream) {
  stream?.getTracks().forEach(track => track.stop())
}

function capture(stream, type, finish, fail) {
  const recorder = new MediaRecorder(stream, { mimeType: type })
  const chunks = []
  let timer
  function stop() {
    clearTimeout(timer)
    if (recorder.state !== 'inactive') recorder.stop()
    release(stream)
  }
  function discard() {
    recorder.onstop = recorder.onerror = recorder.ondataavailable = null
    stop()
  }
  recorder.ondataavailable = e => chunks.push(e.data)
  recorder.onerror = () => { discard(); fail() }
  recorder.onstop = () => {
    clearTimeout(timer)
    release(stream)
    finish(new Blob(chunks, { type: recorder.mimeType }))
  }
  recorder.start()
  timer = setTimeout(stop, 60000)
  return { stop, discard }
}

function Player({ clip, ready, fail }) {
  const player = useRef(null)
  useEffect(() => {
    const audio = player.current
    const url = URL.createObjectURL(clip)
    audio.src = url
    return () => {
      audio.pause()
      audio.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [clip])
  return <audio ref={player} controls preload="metadata" aria-label="האזנה להקלטה"
    onLoadedMetadata={ready} onError={fail}/>
}

export default function Recording({ report }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  return <>
    <button type="button" ref={trigger} className="record-link" aria-haspopup="dialog"
      onClick={() => setOpen(true)}>הקלטה</button>
    {open && <Panel report={report} close={() => { setOpen(false); trigger.current?.focus() }}/>}
  </>
}

function Panel({ report, close }) {
  const dialog = useRef(null)
  const mic = useRef(null)
  const mounted = useRef(false)
  const [state, setState] = useState('loading')
  const [clip, setClip] = useState(null)
  const [valid, setValid] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const saved = state === 'stored'
  const busy = ['saving', 'deleting', 'fetching'].includes(state)
  const type = navigator.mediaDevices?.getUserMedia && window.MediaRecorder &&
    formats.find(f => MediaRecorder.isTypeSupported(f))

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    mounted.current = true
    let live = true
    recordingFor(report).exists().then(found => {
      if (live) setState(found ? 'stored' : 'empty')
    }).catch(() => {
      if (live) {
        setState('failed')
        setError('בדיקת ההקלטה נכשלה. סגרי ופתחי שוב כדי לנסות מחדש.')
      }
    })
    return () => {
      live = mounted.current = false
      mic.current?.discard()
      element.close()
    }
  }, [report])

  function preview(file) {
    setValid(false)
    setError('')
    setNotice('')
    setState('empty')
    try { setClip(checkedClip(file)) }
    catch (e) { setError(e.message) }
  }

  async function record() {
    setState('request')
    setError('')
    setNotice('')
    let stream
    function failed() {
      setError('אין גישה למיקרופון או שההקלטה נכשלה. אפשר לבחור קובץ שמע מהמכשיר.')
      setState('empty')
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mounted.current) return release(stream)
      mic.current = capture(stream, type, preview, failed)
      setState('recording')
    } catch {
      release(stream)
      failed()
    }
  }

  async function change(operation) {
    if (operation === 'deleting' && !window.confirm('למחוק את ההקלטה לצמיתות? דיווח הכאב יישאר בחשבון.')) return
    setState(operation)
    setError('')
    setNotice('')
    const file = recordingFor(report)
    try {
      if (operation === 'saving') {
        await file.upload(clip)
        setClip(null)
        setNotice('ההקלטה נשמרה בחשבון.')
        setState('stored')
      } else if (operation === 'fetching') {
        setClip(await file.download())
        setState('stored')
      } else {
        await file.remove()
        setClip(null)
        setNotice('ההקלטה נמחקה. הדיווח נשמר.')
        setState('empty')
      }
    } catch {
      setState(operation === 'saving' ? 'empty' : 'stored')
      setError(operation === 'saving'
        ? 'השמירה לא אושרה. נסי שוב או פתחי מחדש כדי לבדוק אם כבר נשמרה הקלטה.'
        : 'הפעולה לא אושרה. בדקי את החיבור ונסי שוב.')
    }
  }

  function leave() {
    if (busy) return
    const unsaved = (clip && !saved) || state === 'recording'
    if (unsaved && !window.confirm('לסגור ולוותר על ההקלטה שלא נשמרה?')) return
    dialog.current.close()
    close()
  }

  const status = {
    loading: 'בודקים אם קיימת הקלטה…', request: 'ממתינים לאישור מיקרופון…',
    recording: 'מקליטים כעת. ההקלטה תיעצר אוטומטית אחרי דקה.',
    saving: 'שומרים הקלטה…', fetching: 'טוענים הקלטה…', deleting: 'מוחקים הקלטה…',
  }
  return <dialog className="voice-panel" ref={dialog} aria-labelledby="voice-title"
    onCancel={e => { e.preventDefault(); leave() }}>
    <div className="stack">
      <h2 id="voice-title">הקלטה לדיווח מ־<bdi>{displayTime(report.onset_at)}</bdi></h2>
      <p>לתרגול בלבד. השתמשי בצליל בדיקה ללא פרטים מזהים או מידע רפואי.</p>
      <p role="status">{status[state] || notice}</p>
      {error && <p role="alert" className="inline-error">{error}</p>}
      {state === 'empty' && !clip && <>
        <p>אפשר לצרף הקלטה אחת. רק לחיצה על ״שמירת הקלטה״ תעלה אותה לחשבון.</p>
        {type ? <ActionButton onClick={record}>התחלת הקלטה</ActionButton> :
          <p>הקלטה ישירה אינה זמינה בדפדפן הזה. אפשר לבחור קובץ שמע.</p>}
        <label className="stack">בחירת קובץ שמע עד 5 מ״ב (WebM, Ogg או M4A)
          <input type="file" accept={formats.join(',')} onChange={e => {
            const file = e.target.files[0]
            e.target.value = ''
            if (file) preview(file)
          }}/>
        </label>
      </>}
      {state === 'recording' && <ActionButton onClick={() => mic.current.stop()}>עצירת הקלטה</ActionButton>}
      {clip && <Player clip={clip} ready={() => setValid(true)}
        fail={() => { setValid(false); setError('לא ניתן לנגן את הקובץ בדפדפן הזה.') }}/>}
      {state === 'empty' && clip && <>
        <p>האזיני לפני השמירה. ההקלטה עדיין במכשיר בלבד.</p>
        <ActionButton disabled={!valid} onClick={() => change('saving')}>שמירת הקלטה</ActionButton>
        <ActionButton secondary onClick={() => { setClip(null); setError('') }}>ויתור על ההקלטה</ActionButton>
      </>}
      {saved && <>
        {!clip && <ActionButton onClick={() => change('fetching')}>טעינה להאזנה</ActionButton>}
        <button className="record-link remove" type="button" onClick={() => change('deleting')}>מחיקת הקלטה</button>
      </>}
      <ActionButton secondary disabled={busy} onClick={leave}>סגירה</ActionButton>
    </div>
  </dialog>
}
