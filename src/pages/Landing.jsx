import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import TextSizeControl from '../components/TextSizeControl/TextSizeControl.jsx'
import { Mark, SymbolIcon } from '../components/Landing/Artwork.jsx'
import Demo from '../components/Landing/Demo.jsx'
import { InformationLinks } from '../components/Information/Information.jsx'
import '../components/Landing/Landing.css'

const features = [
  ['pill', 'התרופות שלי', 'שם התרופה, ההנחיות והמועדים שקבעתי.'],
  ['clock-3', 'מעקב נטילות', 'מתי לקחתי כל תרופה ובאיזו כמות.'],
  ['activity', 'יומן כאב', 'איפה כואב, איך זה מרגיש ובאיזו עוצמה.'],
  ['history', 'היסטוריה', 'כל הדיווחים שלי לפי תאריך ושעה.'],
]
const questions = [
  [
    'למי LifeAlong מיועדת?',
    'למי שחיים עם מחלה מתמשכת, ובפרט למטופלים אונקולוגיים שרוצים לרכז את פרטי הטיפול היום־יומי ולהגיע לביקור הרפואי עם תיעוד מסודר.',
  ],
  [
    'האם אפשר כבר להזין מידע רפואי אישי?',
    'עדיין לא. ההדגמה בעמוד הזה משתמשת בנתוני דוגמה בלבד. הבחירות מתאפסות ביציאה מהעמוד או ברענון. בחשבון התרגול הדיווחים נשמרים, ולכן גם שם יש להשתמש רק במידע פיקטיבי.',
  ],
  [
    'האם אפשר לשתף את המשפחה?',
    'עדיין אין גישה נפרדת לבני משפחה. בתכנון, שיתוף לפי בחירת המטופל ושליטה במי שיכול לראות את המידע.',
  ],
  [
    'מה מתוכנן להמשך?',
    'בחשבון התרגול אפשר לצרף קטע שמע לדיווח כאב שמור. תמלול, שמירת מסמכים, מעקב שינה ודוח לקראת ביקור רפואי נמצאים בתכנון. היכולות האלה עדיין אינן זמינות.',
  ],
]

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="LifeAlong, לראש העמוד" dir="ltr">
      <Mark />
      LifeAlong
    </a>
  )
}

function TopBar() {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  function escape(e) {
    if (e.key === 'Escape' && open && !e.target.closest('dialog')) {
      setOpen(false)
      trigger.current.focus()
    }
  }
  return (
    <header id="home" tabIndex={-1} className={open ? 'open' : ''} onKeyDown={escape}>
      <div className="wrap bar">
        <Logo />
        <div className="right">
          <TextSizeControl />
          <Link className="enter" to="/login">
            כניסה לחשבון
          </Link>
          <button
            type="button"
            ref={trigger}
            className="mobile"
            aria-expanded={open}
            aria-label="תפריט"
            aria-controls="public-nav"
            onClick={() => setOpen(!open)}
          >
            <SymbolIcon name={open ? 'x' : 'menu'} />
          </button>
        </div>
        <nav aria-label="ניווט באתר" id="public-nav">
          {[
            ['preview', 'איך זה עובד?'],
            ['story', 'הסיפור שלי'],
            ['answers', 'שאלות נפוצות'],
          ].map(([id, label]) => (
            <a href={'#' + id} key={id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
function Signup() {
  return (
    <Link className="primary" to="/signup">
      יצירת חשבון
      <SymbolIcon name="arrow-left" size={21} />
    </Link>
  )
}

export default function Landing() {
  const page = useRef(null)
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add('seen')
            observer.unobserve(e.target)
          }
      },
      { threshold: 0.12 },
    )
    page.current.querySelectorAll('.appear').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  return (
    <div className="landing" ref={page}>
      <a className="skip" href="#main">
        דילוג לתוכן
      </a>
      <TopBar />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div
            className="photo"
            role="img"
            aria-label="אישה ובן משפחה מביטים יחד בטאבלט. תמונת המחשה שנוצרה בבינה מלאכותית"
          >
            <small>תמונת המחשה שנוצרה ב־AI</small>
          </div>
          <div className="wrap">
            <div className="copy">
              <div className="eyebrow">
                <i />
                יומן הטיפול האישי שלך
              </div>
              <h1>
                <span>לא לחיות את המחלה,</span> <em>אלא לחיות לצד המחלה.</em>
              </h1>
              <p>
                מתי לקחתי את התרופה? מתי התחיל הכאב? <br />
                ב־LifeAlong אפשר לתעד את הפרטים בזמן אמת ולמצוא אותם בקלות לקראת הביקור הבא.
              </p>
              <div className="buttons">
                <Signup />
                <a className="jump" href="#preview">
                  <SymbolIcon name="circle-play" size={24} />
                  להתנסות בלי הרשמה
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="wrap features" aria-label="מה אפשר לתעד">
          {features.map(([icon, title, detail]) => (
            <div className="feature appear" key={icon}>
              <span className="ico">
                <SymbolIcon name={icon} size={27} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </section>
        <Demo />
        <section id="story" tabIndex={-1}>
          <div className="wrap story">
            <div className="narrative appear">
              <div className="eyebrow">
                <i />
                הסיפור מאחורי LifeAlong
              </div>
              <h2>הכול התחיל בבית, עם אמא.</h2>
              <p>
                אני עידו כרמי. כשהתחלתי לחשוב על דרך לרכז את פרטי הטיפול במקום אחד, אמא שלי ביקשה שהמערכת
                תעשה יותר בעצמה, כדי שהיא תצטרך להקליד פחות.
              </p>
              <p>
                הבקשה הזאת מלווה אותי בכל מסך שאני בונה. ביומן הכאב, למשל, אפשר פשוט לבחור איפה כואב ועד
                כמה, בלי לכתוב משפט שלם.
              </p>
              <div className="signature">
                <b>עידו כרמי</b>
                <span>מייסד ומפתח LifeAlong</span>
              </div>
            </div>
            <div className="quote appear">
              <div className="quoteinner">
                <Mark />
                <blockquote>
                  ״לא לחיות את המחלה,
                  <br />
                  אלא לחיות לצד המחלה.״
                </blockquote>
              </div>
            </div>
          </div>
        </section>
        <section className="wrap faq" id="answers" tabIndex={-1}>
          <div>
            <h2>שאלות נפוצות</h2>
            <p>לפני שפותחים חשבון</p>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <SymbolIcon name="plus" size={21} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="endcap">
          <div className="wrap">
            <div>
              <h2>היומן שלך, בקצב שלך.</h2>
              <p>הגרסה הנוכחית מיועדת לתרגול עם נתוני דוגמה בלבד.</p>
            </div>
            <Signup />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <p>סביבת תרגול בלבד. המערכת אינה מספקת ייעוץ רפואי.</p>
          <InformationLinks />
          <a href="#home">
            חזרה למעלה <SymbolIcon name="arrow-up" size={17} />
          </a>
        </div>
      </footer>
    </div>
  )
}
