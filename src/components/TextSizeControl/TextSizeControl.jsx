import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './TextSizeControl.css'

const motionKey = 'lifealong.reducedMotion'
function readMotion() {
  try {
    return localStorage.getItem(motionKey) === 'true'
  } catch {
    return false
  }
}

const key = 'lifealong.textSize'
const levels = [100, 125, 150, 175, 200]

function readLevel() {
  try {
    const saved = localStorage.getItem(key)
    return levels.find(level => String(level) === saved) ?? 100
  } catch {
    return 100
  }
}

function keepFocusInside(event) {
  if (event.key !== 'Tab') return

  const buttons = event.currentTarget.querySelectorAll('button, input')
  const first = buttons[0]
  const last = buttons[buttons.length - 1]
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next.focus()
  }
}

export default function TextSizeControl() {
  const [still, setStill] = useState(readMotion)
  const [size, setSize] = useState(readLevel)
  const [temporary, setTemporary] = useState(false)
  const panel = useRef(null)
  const trigger = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.toggleAttribute('data-large', size > 100)
    root.toggleAttribute('data-still', still)
    const previous = root.style.getPropertyValue('--text-scale')
    root.style.setProperty('--text-scale', String(size / 100))
    if (panel.current?.open) {
      document.activeElement?.scrollIntoView({ block: 'nearest' })
    }
    return () => {
      root.style.setProperty('--text-scale', previous)
      root.removeAttribute('data-large')
      root.removeAttribute('data-still')
    }
  }, [size, still])

  function choose(value) {
    if (!levels.includes(value)) return
    setSize(value)
    try {
      localStorage.setItem(key, String(value))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }

  return (
    <>
      <button type="button" className="text-size-trigger" ref={trigger}
        aria-haspopup="dialog" aria-label="נגישות, שינוי גודל הטקסט והפחתת תנועה"
        onClick={() => {
          panel.current.showModal()
          panel.current.scrollTop = 0
        }}>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          stroke="currentColor"
          fill="none"
          strokeWidth="var(--icon-stroke-width)"
          strokeLinecap="var(--icon-line-style)"
          strokeLinejoin="var(--icon-line-style)"
        >
          <path d="M2 19 7 5l5 14M4 14h6M14 19l3.5-10L21 19M15.5 15h4"/>
        </svg>
        <span>נגישות</span>
      </button>
      {createPortal(<dialog ref={panel} className="text-size-panel" aria-labelledby="size-title"
        onKeyDown={keepFocusInside}
        onClose={() => trigger.current?.focus()}>
        <div className="text-size-heading">
          <h2 id="size-title">נגישות</h2>
          <button type="button" aria-label="סגירה" onClick={() => panel.current.close()}>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="var(--icon-stroke-width)"
              strokeLinecap="var(--icon-line-style)"
            >
              <path d="M6 6l12 12M6 18 18 6"/>
            </svg>
          </button>
        </div>
        <div className="text-size-controls" role="group" aria-label="גודל הטקסט" dir="ltr">
          <button type="button" aria-label="A− הקטנת הטקסט" aria-disabled={size === 100}
            onClick={() => choose(size - 25)}>A−</button>
          <output aria-live="polite" aria-atomic="true" aria-label="גודל הטקסט הנוכחי">{size}%</output>
          <button type="button" aria-label="A+ הגדלת הטקסט" aria-disabled={size === 200}
            onClick={() => choose(size + 25)}>A+</button>
        </div>
        <button className="text-size-reset" type="button" onClick={() => choose(100)}>איפוס לגודל המקורי</button>
        <label className="motion-choice">
          <input type="checkbox" checked={still} onChange={event => {
            const checked = event.target.checked
            setStill(checked)
            try {
              localStorage.setItem(motionKey, String(checked))
            } catch {
              setTemporary(true)
            }
          }}/>
          הפחתת תנועה
        </label>
        {temporary && <p role="status">הבחירה תקפה עד לרענון העמוד.</p>}
      </dialog>, document.body)}
    </>
  )
}
