import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import AccountMenu from './AccountMenu'
import CurrencySelector from './CurrencySelector'
import HeaderMenu from './HeaderMenu'
import { PhoneIcon, ShieldIcon } from './Icons'

const MINIMAL_ROUTES = ['/booking', '/confirmation']

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Riadé — retour à l'accueil">
      Riadé
    </Link>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  const minimal = MINIMAL_ROUTES.includes(pathname)
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (minimal) {
    return (
      <header className="header header--minimal">
        <div className="container header__inner">
          <Logo />
          <div className="header__checkout">
            <a className="header__help" href="tel:+212522000000">
              <PhoneIcon size={16} />
              <span>Besoin d'aide ? +212 5 22 00 00 00</span>
            </a>
            <span className="badge-secure">
              <ShieldIcon size={16} />
              Paiement sécurisé
            </span>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header
      className={`header${isHome ? ' header--home' : ' header--inner'}${
        isHome && scrolled ? ' is-scrolled' : ''
      }`}
    >
      <div className="container header__inner">
        <Logo />

        <nav className="header__nav" aria-label="Navigation principale">
          <NavLink
            to="/destinations"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Destinations
          </NavLink>

          <Link to="/#experiences" className="nav-link">
            Expériences
          </Link>

          <NavLink to="/transport" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
            Transport
          </NavLink>

          <NavLink to="/proprietes" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
            Propriétés
          </NavLink>

          <NavLink
            to="/reserver"
            className={({ isActive }) =>
              `nav-link header__reserve${isActive ? ' is-active' : ''}`
            }
          >
            Réserver
          </NavLink>

          <NavLink
            to="/devenir-hote"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Devenir hôte
          </NavLink>
        </nav>

        <div className="header__actions">
          <CurrencySelector />
          <HeaderMenu />
          <AccountMenu />
        </div>
      </div>
    </header>
  )
}