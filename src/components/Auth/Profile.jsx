import { useRef } from 'react'
import { SaveForm } from '../Records/Actions.jsx'
import { saveRecord } from '../../lib/records.js'

export default function Profile({ account }) {
  const dialog = useRef(null)
  function close() {
    dialog.current.close()
  }
  async function save(form) {
    const name = form.get('display_name').trim()
    if (!name) return 'יש להזין שם לתצוגה.'
    const profile = await saveRecord(account.id, 'profiles', account.id, { display_name: name })
    account.rename(profile.display_name)
    close()
  }
  return <div className="profile">
    <button type="button" className="profile-name" aria-haspopup="dialog"
      onClick={() => { dialog.current.querySelector('form').reset(); dialog.current.showModal() }}>
      <span>{account.name || 'הפרופיל שלי'}</span>
      <span>עריכת פרופיל</span>
    </button>
    <dialog ref={dialog} className="profile-dialog" aria-label="עריכת פרופיל">
      <SaveForm onSave={save} cancel={close} submitLabel="שמירת שם">
        <h2>הפרופיל שלי</h2>
        <label className="stack">שם לתצוגה
          <input name="display_name" autoComplete="nickname" required maxLength={40} defaultValue={account.name || ''}/>
        </label>
      </SaveForm>
    </dialog>
  </div>
}
