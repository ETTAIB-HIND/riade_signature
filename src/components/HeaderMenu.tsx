import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDismiss } from '../utils/useDismiss'
import { CheckIcon, HelpIcon, MenuIcon } from './Icons'

const LANGUAGES = [
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ar', short: 'AR', label: 'العربية' },
]
const STORAGE_KEY = 'riade-lang'

function readLang(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return LANGUAGES.some((l) => l.code === saved) ? (saved as string) : 'fr'
  } catch {
    return 'fr'
  }
}

export default function HeaderMenu() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState(readLang)
  const ref = useRef<HTMLDivElement>(null)

  useDismiss(ref, open, () => setOpen(false))

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  return (
    <div className="hmenu" ref={ref}>
      <button
        type="button"
        className="hbtn"
        aria-label="Menu"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen(!open)}
      >
        <MenuIcon size={22} />
      </button>

      {open && (
        <div className="hpop" role="menu">
          {/* navigation links, only visible on mobile where the main nav is hidden */}
          <div className="hpop__mobile">
            <Link role="menuitem" className="hpop__item" to="/destinations">Destinations</Link>
            <Link role="menuitem" className="hpop__item" to="/#experiences">Expériences</Link>
            <Link role="menuitem" className="hpop__item" to="/reserver">Réserver</Link>
            <Link role="menuitem" className="hpop__item" to="/transport">Transport</Link>
            <Link role="menuitem" className="hpop__item" to="/proprietes">Propriétés</Link>
            <Link role="menuitem" className="hpop__item" to="/devenir-hote">Devenir hôte</Link>
            <div className="hpop__sep" />
          </div>

          <p className="hpop__label">Langue</p>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              role="menuitemradio"
              aria-checked={lang === l.code}
              className="hpop__item"
              onClick={() => setLang(l.code)}
            >
              <span className="hpop__code">{l.short}</span>
              <span lang={l.code}>{l.label}</span>
              {lang === l.code && <CheckIcon className="hpop__check" size={16} />}
            </button>
          ))}

          <div className="hpop__sep" />

          <Link role="menuitem" className="hpop__item" to="/aide">
            <HelpIcon size={18} />
            Centre d'aide
          </Link>
        </div>
      )}
    </div>
  )
}