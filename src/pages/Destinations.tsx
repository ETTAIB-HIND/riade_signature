import { Link } from 'react-router-dom'

import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'

export default function Destinations() {
  const { format } = useCurrency()

  return (
    <div className="mx mx-page">
      <header className="mx-wrap">
        <p className="mx-eyebrow">Destinations</p>
        <h1 className="mx-h2">Le Maroc, ville par ville.</h1>
        <p className="mx-lead" style={{ marginTop: 24 }}>
          Chaque ville a son rythme, sa lumière et ses maisons. Choisissez celle qui vous ressemble.
        </p>
      </header>

      <div className="mx-wrap" style={{ marginTop: 'clamp(32px,5vw,64px)', paddingBottom: 'var(--mx-pad)' }}>
        {destinations.map((d) => {
          const houses = properties.filter((p) => p.destinationId === d.id)
          const from = houses.length ? Math.min(...houses.map((p) => p.minPrice)) : null
          return (
            <Link key={d.id} to={`/destinations/${d.id}`} className="mx-dest">
              <div className="mx-dest__media">
                <img src={`/images/${d.id}-destination.jpg`} alt={d.name} loading="lazy" />
              </div>
              <div>
                <p className="mx-eyebrow">{d.tagline}</p>
                <h2>{d.name}</h2>
                <p className="mx-lead">{d.description}</p>
                <ul className="mx-dest__list">
                  {houses.map((p) => (
                    <li key={p.id}>
                      <span>{p.name}</span>
                      <span>{format(p.minPrice)}</span>
                    </li>
                  ))}
                </ul>
                <span className="mx-link">
                  Découvrir {d.name}{from !== null ? ` · dès ${format(from)}` : ''} →
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
