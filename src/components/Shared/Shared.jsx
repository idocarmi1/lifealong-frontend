import { Link } from 'react-router-dom'

const symbols = {
  pill: <path d="m4 12 8-8a5.65 5.65 0 0 1 8 8l-8 8a5.65 5.65 0 0 1-8-8Zm4-4 8 8" />,
  report: <path d="M5 4h10M5 9h7M5 14h4M11 20l1-4 8-8 3 3-8 8-4 1Z" />,
  pencil: <path d="m3 21 1-5L17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20Zm11-15 4 4"/>,
  pain: <path d="M2 12h5l3-8 4 16 3-8h5" />,
  list: <path d="M4 6h1m4 0h12M4 12h1m4 0h12M4 18h1m4 0h12" />,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></>,
  arrow: <path d="m14 5-7 7 7 7" />,
  back: <path d="M4 12h16m-7-7 7 7-7 7" />,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m4 12 5 5L20 6" />,
}
export function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="icon"
      stroke="currentColor"
      fill="none"
      strokeWidth="var(--icon-stroke-width)"
      strokeLinecap="var(--icon-line-style)"
      strokeLinejoin="var(--icon-line-style)"
    >
      {symbols[name]}
    </svg>
  )
}

export function PageHeader({ title, subtitle, home = false }) {
  return <div className="page-heading">
    {!home && <Link className="plain" to="/dashboard"><Icon name="back"/>חזרה למסך היום</Link>}
    <div className="row"><h1>{title}</h1><span className="tag">נתוני הדגמה</span></div>
    <p>{subtitle}</p>
  </div>
}

export function ActionButton({ to, secondary, children, ...rest }) {
  const className = secondary ? 'action secondary' : 'action'
  return to ? <Link className={className} to={to} {...rest}>{children}</Link>
    : <button type="button" className={className} {...rest}>{children}</button>
}

export function InfoBanner({ children }) {
  return <aside className="info"><Icon name="info"/><div>{children}</div></aside>
}
