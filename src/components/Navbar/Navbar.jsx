import TextSizeControl from '../TextSizeControl/TextSizeControl.jsx'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <span className="navbar__brand" lang="en" dir="ltr">LifeAlong</span>
      <span className="navbar__label">ניהול הטיפול שלי</span>
      <TextSizeControl />
    </header>
  )
}
