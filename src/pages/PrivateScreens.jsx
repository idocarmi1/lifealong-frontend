import { Navigate, Route, Routes } from 'react-router-dom'
import TodayDashboard from './TodayDashboard.jsx'
import MyMedications from './MyMedications.jsx'
import RecordMedicationIntake from './RecordMedicationIntake.jsx'
import PainTracking from './PainTracking.jsx'

export default function PrivateScreens({ name }) {
  return <Routes>
    <Route path="/dashboard" element={<TodayDashboard name={name}/>}/>
    <Route path="/medications" element={<MyMedications/>}/>
    <Route path="/intake" element={<RecordMedicationIntake/>}/>
    <Route path="/pain" element={<PainTracking/>}/>
    <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
  </Routes>
}
