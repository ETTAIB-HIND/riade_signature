import { Navigate, NavLink, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useFavorites } from '../context/FavoritesContext'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

const SECTIONS = {
  favoris: {
    title: 'Favoris',
    text: 'Les maisons que vous aimez apparaîtront ici, pour les retrouver en un clic.',
  },
  reservations: {
    title: 'Mes réservations',
    text: 'Vos séjours à venir et passés apparaîtront ici.',
  },
  profil: { title: 'Mon profil', text: '' },
} as const

type SectionKey = keyof typeof SECTIONS

export default function Account() {
  const { user } = useAuth()
  const { favorites } = useFavorites()
  const { section } = useParams()
  const { pathname } = useLocation()

  if (!user) return <Navigate to="/connexion" replace state={{ from: pathname }} />
  if (!section || !(section in SECTIONS)) return <Navigate to="/compte/favoris" replace />

  const current = SECTIONS[section as SectionKey]

  return (
    <section className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Mon compte</p>
          <h1>{current.title}</h1>
        </header>

        <nav className="account-tabs" aria-label="Mon compte">
          {(Object.keys(SECTIONS) as SectionKey[]).map((key) => (
            <NavLink
              key={key}
              to={`/compte/${key}`}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {SECTIONS[key].title}
            </NavLink>
          ))}
        </nav>

        {section === 'profil' ? (
          <dl className="account-profile">
            <div>
              <dt>Nom</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>{user.email}</dd>
            </div>
          </dl>
        ) : section === 'favoris' ? (
          favorites.length ? (
            <div className="property-grid">
              {properties.filter((property) => favorites.includes(property.id)).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Aucune maison enregistrée pour le moment. Ajoutez une maison à vos favoris depuis sa fiche.</p>
              <NavLink to="/reserver">Découvrir les maisons</NavLink>
            </div>
          )
        ) : (
          <div className="empty-state">
            <p>{current.text}</p>
            <p className="notice">Les réservations restent une démonstration frontend et ne sont pas synchronisées avec un serveur.</p>
          </div>
        )}
      </div>
    </section>
  )
}