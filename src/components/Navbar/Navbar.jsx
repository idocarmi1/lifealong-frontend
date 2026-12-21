import { useId } from 'react'
import TextSizeControl from '../TextSizeControl/TextSizeControl.jsx'
import './Navbar.css'

export function Brand() {
  const gradient = useId()
  return (
    <div className="navbar__identity">
      <span className="navbar__brand" lang="en" dir="ltr">
        <svg viewBox="0 0 56 38" fill="none" stroke={`url(#${gradient})`} strokeWidth="4" aria-hidden="true">
          <defs>
            <linearGradient id={gradient} x2="1" y2="1">
              <stop stopColor="#07e5ce"/>
              <stop offset=".35" stopColor="#00ad9a"/>
              <stop offset=".55" stopColor="#13f2d5"/>
              <stop offset="1" stopColor="#008879"/>
            </linearGradient>
          </defs>
          <path d="M25 22C32 12 38 2 46 5C58 9 50 29 31 25L18 21C0 15 0 34 11 34C17 34 21 28 25 22Z" />
        </svg>
        LifeAlong
      </span>
      <span className="navbar__label">ניהול הטיפול שלי</span>
    </div>
  )
}

export default function Navbar() {
  return (
    <header className="navbar">
      <Brand />
      <TextSizeControl />
    </header>
  )
}
