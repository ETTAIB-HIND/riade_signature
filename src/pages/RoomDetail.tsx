import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import ImageSlot, { type ImageTone } from '../components/ImageSlot'
import { BedIcon, ChevronLeftIcon, MapPinIcon, RulerIcon, StarIcon, UsersIcon } from '../components/Icons'
import { useBooking } from '../context/BookingContext'
import { useCurrency } from '../context/CurrencyContext'
import { properties } from '../data/properties'
import { rooms } from '../data/rooms'
import {
  FREE_CANCEL_DAYS,
  MIN_NIGHTS,
  addDays,
  computePricing,
  formatRating,
  nightsBetween,
  plural,
  todayISO,
  validateStay,
} from '../utils/format'
import { galleryFor, roomImage } from '../utils/images'
import NotFound from './NotFound'

const TILE_TONES: ImageTone[] = ['warm', 'cream', 'clay', 'olive', 'warm']

export default function RoomDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, setCheckIn, setCheckOut, setGuests, selectRoom } = useBooking()
  const { format } = useCurrency()

  const room = rooms.find((r) => r.id === id)
  const property = room ? properties.find((p) => p.id === room.propertyId) : undefined
  if (!room || !property) return <NotFound />

  // 1st tile = this room; the others = the property's common areas (skip its "Une chambre" photo)
  const gallery = [
    { label: `${room.name} — La chambre`, src: roomImage(room) },
    ...galleryFor(property).filter((_, i) => i !== 2),
  ]

  const nights = nightsBetween(state.checkIn, state.checkOut)
  const error = validateStay({
    checkIn: state.checkIn,
    checkOut: state.checkOut,
    adults: state.adults,
    children: state.children,
    capacity: room.capacity,
  })
  const pricing = computePricing({
    roomPriceMAD: room.price,
    nights: Math.max(nights, 0),
    adults: state.adults,
    extras: { dinner: false, hammam: false },
    payment: 'deposit',
  })

  const adultOptions = Array.from({ length: room.capacity }, (_, i) => ({
    value: String(i + 1),
    label: plural(i + 1, 'adulte'),
  }))
  const childOptions = Array.from({ length: room.capacity }, (_, i) => ({
    value: String(i),
    label: i === 0 ? 'Aucun enfant' : plural(i, 'enfant'),
  }))

  const handleReserve = () => {
    if (error) return
    selectRoom(room.id)
    navigate('/booking')
  }

  return (
    <section className="section section--tight">
      <div className="container">
        <Link to={`/properties/${property.id}#chambres`} className="back-link">
          <ChevronLeftIcon size={16} /> {property.name}
        </Link>

        <header className="detail-head">
          <h1>{room.name}</h1>
          <p className="detail-head__meta">
            <span className="rating">
              <StarIcon size={14} className="rating__star" /> {formatRating(property.rating)}
              <span className="rating__count"> ({property.reviewCount} avis)</span>
            </span>
            <span className="detail-head__item">
              <MapPinIcon size={15} /> {property.address}
            </span>
            <span className="detail-head__item">{room.type}</span>
          </p>
        </header>

        <div className="gallery gallery--room">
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
            <p className="eyebrow">{room.type}</p>
            <ul className="meta-list meta-list--lg">
              <li>
                <UsersIcon size={18} /> {room.capacity} voyageurs
              </li>
              <li>
                <RulerIcon size={18} /> {room.size} m²
              </li>
              <li>
                <BedIcon size={18} /> {room.beds}
              </li>
            </ul>
            <p className="prose">{room.description}</p>

            <h2 className="detail-title">Ce que comprend la chambre</h2>
            <ul className="amenity-list">
              {room.amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>

            <h2 className="detail-title">Les règles du riad</h2>
            <ul className="rules-list">
              <li>Arrivée à partir de 14h, départ avant 11h.</li>
              <li>Séjour minimum de {MIN_NIGHTS} nuits.</li>
              <li>Annulation gratuite jusqu'à {FREE_CANCEL_DAYS} jours avant l'arrivée.</li>
              <li>La taxe de séjour (20 MAD par adulte et par nuit) se règle sur place.</li>
              <li>Les enfants sont les bienvenus ; les animaux ne sont pas admis.</li>
              <li>Le calme est demandé après 22h dans les patios.</li>
            </ul>
          </div>

          <aside className="booking-card" aria-label="Réserver cette chambre">
            <p className="booking-card__price">
              <strong>{format(room.price)}</strong>
              <span className="price__unit"> / nuit</span>
            </p>

            <div className="booking-card__dates">
              <FormField
                id="room-checkin"
                label="Arrivée"
                type="date"
                value={state.checkIn}
                min={todayISO()}
                onChange={setCheckIn}
              />
              <FormField
                id="room-checkout"
                label="Départ"
                type="date"
                value={state.checkOut}
                min={state.checkIn ? addDays(state.checkIn, MIN_NIGHTS) : todayISO()}
                onChange={setCheckOut}
              />
            </div>
            <div className="booking-card__dates">
              <FormField
                id="room-adults"
                label="Adultes"
                kind="select"
                value={String(state.adults)}
                options={adultOptions}
                onChange={(v) => setGuests(Number(v), state.children)}
              />
              <FormField
                id="room-children"
                label="Enfants"
                kind="select"
                value={String(state.children)}
                options={childOptions}
                onChange={(v) => setGuests(state.adults, Number(v))}
              />
            </div>

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : (
              <dl className="booking-card__rows">
                <div>
                  <dt>
                    {format(room.price)} × {plural(nights, 'nuit')}
                  </dt>
                  <dd>{format(pricing.roomTotal)}</dd>
                </div>
                <div>
                  <dt>Petit-déjeuner</dt>
                  <dd className="is-included">Inclus</dd>
                </div>
                <div>
                  <dt>Taxe de séjour (sur place)</dt>
                  <dd>{format(pricing.tax)}</dd>
                </div>
                <div className="booking-card__total">
                  <dt>Total</dt>
                  <dd>{format(pricing.roomTotal + pricing.tax)}</dd>
                </div>
              </dl>
            )}

            <Button block size="lg" onClick={handleReserve} disabled={Boolean(error)}>
              Réserver cette chambre
            </Button>
            <p className="side-card__note">Annulation gratuite jusqu'à {FREE_CANCEL_DAYS} jours avant l'arrivée.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}