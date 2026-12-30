import { useState } from 'react'
import { supabase } from '../../lib/supabase.js'

export default function Logout() {
  const [state, setState] = useState('idle')
  async function signOut() {
    setState('pending')
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) setState('error')
    } catch {
      setState('error')
    }
  }

  return <div className="logout">
    <button type="button" onClick={signOut} disabled={state === 'pending'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M8 7l-5 5 5 5M3 12h12"/>
      </svg>
      {state === 'pending' ? 'יציאה…' : 'התנתקות'}
    </button>
    {state === 'error' && <p role="alert">ההתנתקות נכשלה. יש לנסות שוב.</p>}
  </div>
}
