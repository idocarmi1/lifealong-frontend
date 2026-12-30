import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import './styles/screens.css'
import Account from './pages/Account.jsx'
import useAccount from './components/Auth/useAccount.js'
import { InformationLinks, InformationPage } from './components/Information/Information.jsx'

const Landing = lazy(() => import('./pages/Landing.jsx'))
const PrivateScreens = lazy(() => import('./pages/PrivateScreens.jsx'))

function PageFocus() {
  const { key, hash, pathname } = useLocation()
  useLayoutEffect(() => {
    const heading = document.querySelector('main h1')
    if (!heading) return
    document.title = (pathname === '/dashboard' ? 'היום' : heading.textContent) + ' | LifeAlong'
    const target = document.getElementById(hash.slice(1)) || heading
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    if (target === heading) {
      document.querySelector('main').scrollTop = 0
      window.scrollTo(0, 0)
    } else {
      target.scrollIntoView({ block: 'start' })
    }

    // The scroll container changes between the bottom bar and sidebar layouts.
    function keepFocusVisible() {
      const focused = document.activeElement
      if (focused === target && target !== heading) {
        target.scrollIntoView({ block: 'start' })
      } else if (focused?.matches('a, button, input, textarea, select, summary')) {
        focused.scrollIntoView({ block: 'nearest' })
      }
    }

    window.addEventListener('resize', keepFocusVisible)
    // A restored text preference or loaded font can move a deep link after focus.
    const observer = new ResizeObserver(() => {
      if (document.activeElement === target) keepFocusVisible()
    })
    if (target !== heading) observer.observe(heading.closest('.page') || heading)
    return () => {
      window.removeEventListener('resize', keepFocusVisible)
      observer.disconnect()
    }
  }, [key, hash, pathname])
  return null
}

function SessionRoutes() {
  const account = useAccount()
  const { pathname } = useLocation()
  if (pathname === '/privacy' || pathname === '/accessibility') {
    return <><PageFocus/><InformationPage privacy={pathname === '/privacy'}/></>
  }
  if (pathname === '/' && ['guest', 'missing', 'unavailable'].includes(account.status)) {
    return <Suspense fallback={<p role="status">טוענים את דף הבית…</p>}><PageFocus/><Landing/></Suspense>
  }
  if (account.status !== 'guest' && account.status !== 'ready') {
    return <Account status={account.status}/>
  }
  if (account.status === 'guest') {
    return <>
      <PageFocus />
      <Routes>
        <Route path="/login" element={<Account status="guest"/>}/>
        <Route path="/signup" element={<Account status="guest" signup/>}/>
        <Route path="*" element={<Navigate to="/login" replace/>}/>
      </Routes>
    </>
  }

  return <Suspense fallback={<Account status="loading"/>}>
    <div className="app-shell" key={account.id}>
      <PageFocus />
      <a className="skip-link" href="#workspace">דילוג לתוכן</a>
      <Navbar account={account}/>
      <main id="workspace" tabIndex={-1}><div className="page">
        <PrivateScreens account={account}/>
        <InformationLinks separate/>
      </div></main>
      <Footer account={account}/>
    </div>
  </Suspense>
}

export default function App() {
  return <BrowserRouter><SessionRoutes/></BrowserRouter>
}
