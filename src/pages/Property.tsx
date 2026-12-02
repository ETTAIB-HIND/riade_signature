import { Link, useParams } from 'react-router-dom'
import { buttonClass } from '../components/Button'
import ImageSlot, { type ImageTone } from '../components/ImageSlot'
import { ChevronLeftIcon, MapPinIcon, StarIcon } from '../components/Icons'
import RoomCard from '../components/RoomCard'
import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'
import { rooms } from '../data/rooms'
import { formatRating } from '../utils/format'
import { galleryFor } from '../utils/images'
import NotFound from './NotFound'

const TILE_TONES: ImageTone[] = ['warm', 'clay', 'cream', 'olive', 'warm']

export default function Property() {
  const { id } = useParams<{ id: string }>()
  const { format } = useCurrency()
  const property = properties.find((p) => p.id === id)
  if (!property) return <NotFound />

  const destination = destinations.find((d) => d.id === property.destinationId)
  const propertyRooms = rooms.filter((r) => r.propertyId === property.id)
  const gallery = galleryFor(property)
  

  return (
    <section className="section section--tight">
      <div className="container">
        <Link to={`/destinations/${property.destinationId}`} className="back-link">
          <ChevronLeftIcon size={16} /> {destination?.name ?? 'Destination'}
        </Link>

        <header className="detail-head">
          <h1>{property.name}</h1>
          <p className="detail-head__meta">
            <span className="rating">
              <StarIcon size={14} className="rating__star" /> {formatRating(property.rating)}
              <span className="rating__count"> ({property.reviewCount} avis)</span>
            </span>
            <span className="detail-head__item">
              <MapPinIcon size={15} /> {property.address}
            </span>
            <span className="detail-head__item">{property.style}</span>
          </p>
        </header>

        <div className="gallery">
          {gallery.map((g, i) => (
            <ImageSlot
              key={g.label}
              label={g.label}
              imageUrl={g.src}
              aspectRatio="auto"
              tone={TILE_TONES[i]}
            />
          ))}
        </div>

        <div className="detail-layout">
          <div>
            <h2 className="detail-title">La maison</h2>
            <p className="prose">{property.description}</p>

            <h2 className="detail-title">Services &amp; équipements</h2>
            <ul className="amenity-list">
              {property.amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <aside className="side-card" aria-label="Réservation">
            <h2 className="side-card__title">Chambres disponibles</h2>
            <p className="side-card__count">{propertyRooms.length} types de chambres</p>
            <p className="side-card__price">
              <span className="price__from">À partir de </span>
              <strong>{format(property.minPrice)}</strong>
              <span className="price__unit"> / nuit</span>
            </p>
            <Link to={`/properties/${property.id}#chambres`} className={buttonClass({ block: true })}>
              Choisir une chambre
            </Link>
            <p className="side-card__note">
              Séjour minimum 2 nuits. Petit-déjeuner inclus. Annulation gratuite jusqu'à 7 jours avant l'arrivée.
            </p>
          </aside>
        </div>

        <div id="chambres" className="rooms-block">
          <h2 className="detail-title">Choisir une chambre</h2>
          <div className="grid grid--2">
            {propertyRooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}