import Profile from '../Auth/Profile.jsx'
import Logout from '../Auth/Logout.jsx'
import { Link, useLocation } from 'react-router-dom'
import { Brand } from '../Navbar/Navbar.jsx'
import './Footer.css'

const items = [
  {
    id: 'today',
    label: 'היום',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7.5 3v4m9-4v4M3 10h18" />
        <rect x="7" y="13" width="4" height="4" rx="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    id: 'medications',
    label: 'תרופות',
    icon: <path d="M4.5 12.5l8-8a5 5 0 0 1 7 7l-8 8a5 5 0 0 1-7-7ZM8.5 8.5l7 7" />,
  },
  {
    id: 'record',
    label: 'תיעוד',
    icon: <path d="M3 5h13M3 10h9M3 15h5m3 5 1-4 7.5-7.5 3 3L15 19Zm6.5-9.5 3 3" />,
  },
  {
    id: 'history',
    label: 'היסטוריה',
    icon: <path d="M3 5v5h5M3.4 10a9 9 0 1 1 1.1 7M12 7v5l3.5 2" />,
  },
]

const paths = {
  today: '/dashboard',
  medications: '/medications',
  record: '/intake',
  history: '/medications#history',
}

export default function Footer({ account }) {
  const { pathname, hash } = useLocation()
  const current = hash === '#history' ? pathname + hash : pathname
  return (
    <footer className="footer">
      <Brand />
      <nav aria-label="ניווט ראשי">
        <ul className="footer__items">
          {items.map(({ id, label, icon }) => (
            <li key={id}>
              <Link to={paths[id]} aria-current={current === paths[id] ? 'page' :
                  pathname === '/pain' && id === 'record' ? 'location' : undefined}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Profile account={account}/>
      <Logout />
    </footer>
  )
}
