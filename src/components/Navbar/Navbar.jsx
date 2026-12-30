import Profile from '../Auth/Profile.jsx'
import Logout from '../Auth/Logout.jsx'
import { useId } from 'react'
import TextSizeControl from '../TextSizeControl/TextSizeControl.jsx'
import './Navbar.css'

export function Brand() {
  const gradient = useId()
  return (
    <div className="navbar__identity">
      <span className="navbar__brand" lang="en" dir="ltr">
        <svg
          viewBox="0 0 56 38"
          fill="none"
          stroke={`url(#${gradient})`}
          strokeWidth="var(--brand-mark-stroke)"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradient} x2="1" y2="1">
              <stop stopColor="var(--brand-mark-start)"/>
              <stop offset=".35" stopColor="var(--desktop-accent)"/>
              <stop offset=".55" stopColor="var(--brand-mark-highlight)"/>
              <stop offset="1" stopColor="var(--brand-mark-end)"/>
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

export default function Navbar({ account }) {
  return (
    <header className="navbar">
      <Brand />
      <TextSizeControl />
      <Profile account={account}/>
      <Logout />
    </header>
  )
}
