import { useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import TodayDashboard from './pages/TodayDashboard.jsx'
import MyMedications from './pages/MyMedications.jsx'
import RecordMedicationIntake from './pages/RecordMedicationIntake.jsx'
import PainTracking from './pages/PainTracking.jsx'
import './styles/screens.css'

function PageFocus() {
  const { key, hash } = useLocation()
  useLayoutEffect(() => {
    const heading = document.querySelector('main h1')
    if (!heading) return
    document.title = heading.textContent + ' | LifeAlong'
    const target = document.getElementById(hash.slice(1)) || heading
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    if (target === heading) {
      document.querySelector('main').scrollTop = 0
      window.scrollTo(0, 0)
    } else {
      target.scrollIntoView({ block: 'start' })
    }
  }, [key, hash])
  return null
}

export default function App() {
  return <BrowserRouter>
    <div className="app-shell">
      <PageFocus />
      <Navbar />
      <main><div className="page">
        <Routes>
          <Route path="/dashboard" element={<TodayDashboard/>}/>
          <Route path="/medications" element={<MyMedications/>}/>
          <Route path="/intake" element={<RecordMedicationIntake/>}/>
          <Route path="/pain" element={<PainTracking/>}/>
          <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
        </Routes>
      </div></main>
      <Footer />
    </div>
  </BrowserRouter>
}
