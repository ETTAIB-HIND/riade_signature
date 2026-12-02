import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDismiss } from '../utils/useDismiss'
import { CalendarIcon, HeartIcon, LogOutIcon, UserIcon } from './Icons'

export default function AccountMenu() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useDismiss(ref, open, () => setOpen(false))

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  /* Signed out: icon slides left on hover, orange "Se connecter" button appears */
  if (!user) {
    return (
      <div className="account account--out">
        <Link to="/connexion" state={{ from: pathname }} className="hbtn" aria-label="Se connecter">
          <UserIcon size={22} />
        </Link>
        <Link
          to="/connexion"
          state={{ from: pathname }}
          className="account__cta"
          tabIndex={-1}
          aria-hidden="true"
        >
          Se connecter
        </Link>
      </div>
    )
  }

  /* Signed in: click opens a small menu, no page change */
  return (
    <div className="account hmenu" ref={ref}>
      <button
        type="button"
        className="hbtn"
        aria-label="Mon compte"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen(!open)}
      >
        <UserIcon size={22} />
      </button>

      {open && (
        <div className="hpop" role="menu">
          <div className="hpop__greeting">
            Bonjour, {user.name}
            <small>{user.email}</small>
          </div>

          <div className="hpop__sep" />

          <Link role="menuitem" className="hpop__item" to="/compte/favoris">
            <HeartIcon size={18} />
            Favoris
          </Link>
          <Link role="menuitem" className="hpop__item" to="/compte/reservations">
            <CalendarIcon size={18} />
            Mes réservations
          </Link>
          <Link role="menuitem" className="hpop__item" to="/compte/profil">
            <UserIcon size={18} />
            Mon profil
          </Link>

          <div className="hpop__sep" />

          <button
            type="button"
            role="menuitem"
            className="hpop__item hpop__item--out"
            onClick={() => {
              signOut()
              setOpen(false)
              navigate('/')
            }}
          >
            <LogOutIcon size={18} />
            Se déconnecter
          </button>
        </div>
      )}
    </div>
  )
}