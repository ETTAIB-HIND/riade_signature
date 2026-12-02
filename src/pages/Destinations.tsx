import { Link } from 'react-router-dom'

import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'

const TAGLINES: Record<string, string> = {
  marrakech: 'La ville ocre',
  fes: 'La médina des artisans',
  chefchaouen: 'La ville bleue',
  essaouira: 'La cité des alizés',
  merzouga: 'Le désert à perte de vue',
  casablanca: "L'Atlantique et l'Art déco",
}

export default function Destinations() {
  const { format } = useCurrency()

  return (
    <section className="section dest-page">
      <div className="container">
        <header className="page-head">
          <h1>Le Maroc, ville par ville</h1>
          <p className="lead">
            Chaque ville a son rythme, sa lumière et ses maisons. Choisissez celle qui vous ressemble.
          </p>
        </header>

        <div className="dest-list">
          {destinations.map((d) => {
            const houses = properties.filter((p) => p.destinationId === d.id)
            const shown = houses.slice(0, 3)
            const extra = houses.length - shown.length
            const from = houses.length ? Math.min(...houses.map((p) => p.minPrice)) : null
            return (
              <Link key={d.id} to={`/destinations/${d.id}`} className="dest-row">
                <div className="dest-row__media">
                  <img src={`/images/${d.id}-destination.jpg`} alt={d.name} />
                </div>

                <div className="dest-row__body">
                  <p className="dest-row__tagline">{TAGLINES[d.id] ?? d.region}</p>
                  <h2>{d.name}</h2>
                  <p className="dest-row__text">{d.description}</p>

                  <div className="dest-row__chips">
                    {shown.map((p) => (
                      <span className="dest-row__chip" key={p.id}>
                        {p.name}
                      </span>
                    ))}
                    {extra > 0 && (
                      <span className="dest-row__chip dest-row__chip--more">+{extra}</span>
                    )}
                  </div>

                  <div className="dest-row__foot">
                    {from !== null && (
                      <p className="dest-row__price">
                        À partir de <strong>{format(from)}</strong> / nuit
                      </p>
                    )}
                    <span className="dest-row__cta">
                      Découvrir {d.name}
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
