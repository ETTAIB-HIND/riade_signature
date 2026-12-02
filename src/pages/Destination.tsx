import { Link, useParams } from 'react-router-dom'
import { ChevronLeftIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'
import NotFound from './NotFound'

export default function Destination() {
  const { id } = useParams<{ id: string }>()
  const destination = destinations.find((d) => d.id === id)
  if (!destination) return <NotFound />

  const list = properties.filter((p) => p.destinationId === destination.id)

  return (
    <section className="section">
      <div className="container">
        <Link to="/destinations" className="back-link">
          <ChevronLeftIcon size={16} /> Toutes les destinations
        </Link>
        <header className="page-head">
          <p className="eyebrow">{destination.region}</p>
          <h1>{destination.name}</h1>
          <p className="lead">{destination.description}</p>
        </header>
        <p className="result-count">
          {list.length} {list.length > 1 ? 'maisons disponibles' : 'maison disponible'}
        </p>
        <div className="grid grid--3">
          {list.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
