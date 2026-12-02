import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { useStoredList } from '../hooks/useStoredList'
import type { ApplicationStatus, PartnerApplication } from '../types'
import { STORAGE_KEYS } from '../utils/storage'

const STATUS_LABEL: Record<ApplicationStatus, string> = {
  pending: 'En attente',
  approved: 'Approuvée',
  rejected: 'Refusée',
}

const dateFmt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

/**
 * REVUE DES CANDIDATURES — DÉMONSTRATION UNIQUEMENT.
 * Cette page n'est pas protégée : n'importe quel visiteur peut l'ouvrir, et les décisions sont
 * écrites dans le localStorage du navigateur. Ce n'est PAS un système d'administration sécurisé.
 * En production : authentification + autorisation côté serveur, base de données, journal d'audit.
 */
export default function AdminApplications() {
  const { items, commit, clear } = useStoredList<PartnerApplication>(STORAGE_KEYS.applications)

  const decide = (id: string, status: ApplicationStatus) =>
    commit((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, reviewedAt: status === 'pending' ? undefined : new Date().toISOString() } : a)),
    )

  const pending = items.filter((a) => a.status === 'pending').length

  return (
    <section className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Espace de démonstration</p>
          <h1>Candidatures partenaires</h1>
          <p className="lead">
            {items.length === 0
              ? 'Aucune candidature pour le moment.'
              : `${items.length} candidature${items.length > 1 ? 's' : ''}, dont ${pending} en attente.`}
          </p>
        </header>

        <p className="notice notice--warn" role="note">
          <strong>Démo uniquement.</strong> Cette page n'est pas sécurisée : elle n'exige aucune connexion et les décisions
          restent dans ce navigateur. Approuver une candidature ne publie aucune maison ; en production, une validation
          réelle côté serveur, réservée aux administrateurs, serait nécessaire.
        </p>

        {items.length === 0 ? (
          <div className="empty-state">
            <h2>Rien à examiner</h2>
            <p>Les candidatures déposées depuis la page Propriétés apparaîtront ici.</p>
            <Link to="/proprietes" className="btn btn--ghost">
              Déposer une candidature de test
            </Link>
          </div>
        ) : (
          <>
            <ul className="app-list">
              {items.map((a) => (
                <li className="app-card" key={a.id}>
                  <div className="app-card__head">
                    <div>
                      <h2>{a.propertyName}</h2>
                      <p className="app-card__meta">
                        {a.type} · {a.city} · {a.rooms} {a.rooms > 1 ? 'chambres' : 'chambre'}
                      </p>
                    </div>
                    <span className={`status status--${a.status}`}>{STATUS_LABEL[a.status]}</span>
                  </div>
                  <p>{a.description}</p>
                  {a.notes && <p className="app-card__notes">Remarque : {a.notes}</p>}
                  <p className="app-card__meta">
                    {a.ownerName} · {a.email} · {a.phone}
                    <br />
                    Reçue le {dateFmt.format(new Date(a.createdAt))}
                    {a.reviewedAt && ` · examinée le ${dateFmt.format(new Date(a.reviewedAt))}`}
                  </p>
                  <div className="app-card__actions">
                    <Button size="sm" disabled={a.status === 'approved'} onClick={() => decide(a.id, 'approved')}>
                      Approuver
                    </Button>
                    <Button size="sm" variant="ghost" disabled={a.status === 'rejected'} onClick={() => decide(a.id, 'rejected')}>
                      Refuser
                    </Button>
                    {a.status !== 'pending' && (
                      <button type="button" className="link-btn" onClick={() => decide(a.id, 'pending')}>
                        Remettre en attente
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="app-list__foot">
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  if (window.confirm('Supprimer toutes les candidatures de démonstration ?')) clear()
                }}
              >
                Effacer les données de démonstration
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
