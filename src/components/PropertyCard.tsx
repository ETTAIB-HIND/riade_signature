import { Link } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'
import { useFavorites } from '../context/FavoritesContext'
import { destinations } from '../data/destinations'
import type { Property } from '../types'
import { formatRating, plural } from '../utils/format'
import { coverFor } from '../utils/images'
import ImageSlot, { toneFor } from './ImageSlot'
import { HeartIcon, MapPinIcon, StarIcon, UsersIcon } from './Icons'

export default function PropertyCard({ property }: { property: Property }) {
  const { format } = useCurrency()
  const { isFavorite, toggle } = useFavorites()
  const destination = destinations.find((d) => d.id === property.destinationId)
  const favorite = isFavorite(property.id)

  return (
    <article className="card property-card">
      <div className="property-card__media">
        <Link to={`/properties/${property.id}`} tabIndex={-1} aria-hidden="true">
          <ImageSlot
            label={property.name}
            aspectRatio="4 / 3"
            tone={toneFor(property.id)}
            imageUrl={coverFor(property).src}
          />
        </Link>
        <button
          type="button"
          className={`fav-btn${favorite ? ' is-active' : ''}`}
          aria-pressed={favorite}
          aria-label={favorite ? `Retirer ${property.name} des favoris` : `Ajouter ${property.name} aux favoris`}
          onClick={() => toggle(property.id)}
        >
          <HeartIcon size={18} filled={favorite} />
        </button>
      </div>

      <div className="card__body">
        <p className="property-card__style">{property.style}</p>
        <h3 className="property-card__name">
          <Link to={`/properties/${property.id}`}>{property.name}</Link>
        </h3>
        <p className="property-card__place">
          <MapPinIcon size={15} />
          {destination?.name ?? ''}
        </p>
        <p className="property-card__desc">{property.description}</p>
        <p className="property-card__meta">
          <UsersIcon size={15} /> {plural(property.roomCount ?? 1, 'chambre')} · jusqu'à {(property.roomCount ?? 1) * 2} voyageurs
        </p>
        <div className="property-card__foot">
          <span className="rating">
            <StarIcon size={14} className="rating__star" />
            {formatRating(property.rating)}
            <span className="rating__count"> ({property.reviewCount} avis)</span>
          </span>
          <span className="price">
            <span className="price__from">À partir de </span>
            <strong>{format(property.minPrice)}</strong>
            <span className="price__unit"> / nuit</span>
          </span>
        </div>
        <Link to={`/properties/${property.id}`} className="btn btn--ghost btn--sm property-card__cta">
          Voir la maison
        </Link>
      </div>
    </article>
  )
}
