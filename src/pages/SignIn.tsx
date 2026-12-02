import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SignIn() {
  const { user, signIn } = useAuth()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const stateFrom = (location.state as { from?: string } | null)?.from
  const from = stateFrom && stateFrom !== '/connexion' ? stateFrom : '/'

  if (user) return <Navigate to={from} replace />

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Saisissez une adresse e-mail valide.')
      return
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.')
      return
    }
    setError('')
    signIn(email)
  }

  return (
    <section className="section auth">
      <div className="container">
        <form className="auth__card" onSubmit={onSubmit} noValidate>
          <div>
            <p className="eyebrow">Mon compte</p>
            <h1>Se connecter</h1>
          </div>

          <div className="field">
            <label className="field__label" htmlFor="auth-email">Adresse e-mail</label>
            <input
              id="auth-email"
              className={`field__control${error && !email ? ' is-invalid' : ''}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="auth-password">Mot de passe</label>
            <input
              id="auth-password"
              className="field__control"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn--lg btn--block btn--accent">
            Se connecter
          </button>

          <p className="auth__note">Connexion de démonstration : aucun compte réel n'est créé.</p>
        </form>
      </div>
    </section>
  )
}