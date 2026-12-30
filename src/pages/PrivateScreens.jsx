import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import TodayDashboard from './TodayDashboard.jsx'
import MyMedications from './MyMedications.jsx'
import RecordMedicationIntake from './RecordMedicationIntake.jsx'
import PainTracking from './PainTracking.jsx'
import Records from '../components/Records/Records.jsx'
import { PageHeader } from '../components/Shared/Shared.jsx'
import { dayTitle } from '../lib/tracking.js'
import { useEffect, useState } from 'react'
import '../styles/records.css'

function Screen({ account, kind, title, subtitle, children }) {
  const location = useLocation()
  const [now, setNow] = useState(Date.now)
  const home = kind === 'dashboard'
  useEffect(() => {
    if (!home && kind !== 'medications') return
    const update = () => setNow(Date.now())
    const timer = setInterval(update, 30000)
    window.addEventListener('focus', update)
    return () => { clearInterval(timer); window.removeEventListener('focus', update) }
  }, [home, kind])
  const greeting = account.name && account.name !== 'משתמשת' ? 'שלום ' + account.name : 'שלום'
  return <>
    <PageHeader title={home ? greeting : title} home={home} subtitle={home ? dayTitle(now) : subtitle}/>
    <Records key={kind + location.pathname} uid={account.id} now={now} pain={kind === 'pain'}>
      {home ? <TodayDashboard now={now}/> : children}
    </Records>
  </>
}

export default function PrivateScreens({ account }) {
  return <Routes>
    <Route path="/dashboard" element={<Screen kind="dashboard" account={account}/>}/>
    <Route path="/medications" element={<Screen kind="medications" account={account}
      title="התרופות שלי" subtitle="תרופות, מועדים והיסטוריית נטילות בחשבון התרגול">
      <MyMedications/>
    </Screen>}/>
    <Route path="/intake" element={<Screen kind="intake" account={account}
      title="תיעוד נטילת תרופה" subtitle="רישום נטילה שבוצעה בפועל">
      <RecordMedicationIntake/>
    </Screen>}/>
    <Route path="/pain" element={<Screen kind="pain" account={account}
      title="דיווח כאב ותסמינים" subtitle="תיעוד אישי לצורך מעקב לאורך זמן">
      <PainTracking/>
    </Screen>}/>
    <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
  </Routes>
}
