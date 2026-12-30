import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Brand } from '../components/Navbar/Navbar.jsx'
import TextSizeControl from '../components/TextSizeControl/TextSizeControl.jsx'
import { ActionButton, Icon } from '../components/Shared/Shared.jsx'
import { supabase } from '../lib/supabase.js'
import { PrivacyNotice, InformationLinks } from '../components/Information/Information.jsx'
import '../styles/account.css'

function message(error, signup) {
  if (error.status === 429) return 'היו יותר מדי ניסיונות. אפשר לנסות שוב בעוד כמה דקות.'
  if (error.code === 'email_not_confirmed') return 'כדי להיכנס יש לאשר את כתובת המייל דרך הקישור שקיבלת.'
  if (error.code === 'weak_password') return 'הסיסמה חלשה מדי. כדאי לבחור סיסמה ארוכה וייחודית יותר.'
  if (error.code === 'email_address_not_authorized') return 'בשלב הבדיקות אפשר להירשם רק עם כתובת מייל שאושרה לפרויקט.'
  if (error.status === 0 || error.status >= 500 || !error.status) {
    return 'אין כרגע חיבור לשירות. יש לבדוק את החיבור לאינטרנט ולנסות שוב.'
  }
  return signup ? 'לא הצלחנו ליצור חשבון. יש לבדוק את הפרטים או לנסות להתחבר.'
    : 'כתובת המייל או הסיסמה שגויה.'
}

function AuthForm({ signup }) {
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(false)

  const confirmation = useRef(null)

  useEffect(() => {
    if (confirm) {
      document.title = 'אישור כתובת המייל | LifeAlong'
      confirmation.current?.focus()
    }
  }, [confirm])

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const email = form.elements.email.value.trim()
    const password = form.elements.password.value
    const displayName = form.elements.displayName?.value.trim()
    if (signup && !displayName) {
      setError('יש להזין שם לתצוגה.')
      form.elements.displayName.focus()
      return
    }
    setBusy(true)
    setError('')
    try {
      const result = signup
        ? await supabase.auth.signUp({
            email, password,
            options: {
              data: { display_name: displayName },
              emailRedirectTo: new URL('/login', window.location.origin).href,
            },
          })
        : await supabase.auth.signInWithPassword({ email, password })
      if (result.error) throw result.error
      if (!result.data.session) {
        if (signup) setConfirm(true)
        else setError('הכניסה לא הושלמה. יש לנסות שוב.')
      }
      // The auth subscription handles navigation after server verification.
    } catch (err) {
      setError(message(err, signup))
    } finally {
      setBusy(false)
    }
  }

  if (confirm) return <div className="account-form">
    <h1 ref={confirmation} tabIndex={-1}>אישור כתובת המייל</h1>
    <p role="status">אם הכתובת חדשה, יישלח אליה קישור לאישור החשבון. אחרי האישור אפשר להתחבר.</p>
    <ActionButton to="/login">חזרה לכניסה</ActionButton>
  </div>

  return <form method="post" className="account-form" onSubmit={submit} aria-busy={busy}>
    <h1>{signup ? 'יצירת חשבון' : 'כניסה לחשבון'}</h1>
    {signup ? <PrivacyNotice/> : <aside className="privacy-notice" aria-label="לפני הכניסה">
      <p>סביבת תרגול בלבד. אין להזין מידע רפואי אמיתי. החשבון עשוי להישאר מחובר גם לאחר סגירת הדפדפן. בסיום השימוש יש ללחוץ על ״התנתקות״.</p>
      <Link to="/privacy" target="_blank" rel="noopener noreferrer">מידע על פרטיות ואחסון בסינגפור (בלשונית חדשה)</Link>
    </aside>}
    {signup && <label>שם לתצוגה
      <input name="displayName" autoComplete="nickname" maxLength={40} dir="auto" required/>
    </label>}
    <label>כתובת מייל
      <input name="email" type="email" autoComplete="username" dir="ltr" required
        spellCheck="false" autoCapitalize="none" placeholder="a@b.co"/>
    </label>
    <div className="password-field">
      <label htmlFor="password">סיסמה</label>
      <button type="button" className="show-password" aria-controls="password" aria-label={visible ? 'הסתרה של הסיסמה' : 'הצגה של הסיסמה'}
        onClick={() => setVisible(!visible)}>
        <svg viewBox="0 0 24 24" className="icon" aria-hidden="true" fill="none" stroke="currentColor">
          <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>
          {visible && <path d="M3 3l18 18"/>}
        </svg>
        {visible ? 'הסתרה' : 'הצגה'}
      </button>
      <input id="password" name="password" type={visible ? 'text' : 'password'} dir="ltr"
        required minLength={signup ? 8 : undefined} autoComplete={signup ? 'new-password' : 'current-password'}
        aria-describedby={signup ? 'password-hint' : undefined}/>
      {signup && <small className="muted" id="password-hint">לפחות 8 תווים</small>}
    </div>
    {error && <p className="account-error" role="alert">{error}</p>}
    <ActionButton type="submit" disabled={busy}>
      {busy ? 'רק רגע…' : signup ? 'יצירת חשבון' : 'כניסה'}
      {!busy && <Icon name="arrow"/>}
    </ActionButton>
    <div className="account-switch">
      {signup ? 'כבר יש לך חשבון?' : 'עוד אין לך חשבון?'}
      <Link to={signup ? '/login' : '/signup'}>{signup ? 'כניסה לחשבון' : 'הרשמה'}</Link>
    </div>
  </form>
}

export default function Account({ status, signup = false }) {
  return <div className="app-shell account-shell">
    <main className="page">
      <div className="card account-card">
        <div className="account-brand"><Brand /></div>
        <div className="account-body">
          <div className="info-top">
            {status !== 'loading' && <Link to="/" className="account-home">חזרה לדף הבית</Link>}
            <TextSizeControl/>
          </div>
          {status === 'guest' ? <AuthForm key={String(signup)} signup={signup}/> :
            status === 'loading' ? <p role="status">בודקים את החיבור לחשבון…</p> :
            <div className="account-form">
              <h1>הכניסה אינה זמינה</h1>
              <p role="alert">{status === 'missing' ? 'חסרות הגדרות החיבור למערכת.' :
                'לא הצלחנו לאמת את החיבור. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.'}</p>
              <ActionButton onClick={() => window.location.reload()}>ניסיון חוזר</ActionButton>
            </div>}
          {status !== 'loading' && <InformationLinks separate/>}
        </div>
      </div>
    </main>
  </div>
}
