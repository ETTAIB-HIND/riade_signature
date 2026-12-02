import { useBooking, useBookingDetails } from '../context/BookingContext'
import { useCurrency } from '../context/CurrencyContext'
import { formatDateShort, plural } from '../utils/format'
import ImageSlot, { toneFor } from './ImageSlot'

interface BookingSummaryProps {
  mode?: 'booking' | 'confirmation'
}

export default function BookingSummary({ mode = 'booking' }: BookingSummaryProps) {
  const { state } = useBooking()
  const { room, property, nights, pricing } = useBookingDetails()
  const { format } = useCurrency()

  if (!room || !property || !pricing) return null
  const confirmed = mode === 'confirmation'

  return (
    <aside
      className={`summary${confirmed ? '' : ' summary--sticky'}`}
      aria-label={confirmed ? 'Récapitulatif du séjour' : 'Récapitulatif de la réservation'}
    >
      {!confirmed && (
        <>
          <ImageSlot label={room.name} aspectRatio="16 / 10" tone={toneFor(room.id)} />
          <div className="summary__head">
            <h2 className="summary__title">{property.name}</h2>
            <p className="summary__sub">
              {room.name} · {room.type}
            </p>
          </div>
        </>
      )}

      <dl className="summary__rows">
        <div>
          <dt>Arrivée</dt>
          <dd>{formatDateShort(state.checkIn)}</dd>
        </div>
        <div>
          <dt>Départ</dt>
          <dd>{formatDateShort(state.checkOut)}</dd>
        </div>
        <div>
          <dt>Voyageurs</dt>
          <dd>
            {plural(state.adults, 'adulte')}
            {state.children > 0 ? `, ${plural(state.children, 'enfant')}` : ''}
          </dd>
        </div>
      </dl>

      <dl className="summary__rows summary__rows--lines">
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
        {state.extras.dinner && (
          <div>
            <dt>Dîner marocain</dt>
            <dd>{format(pricing.dinner)}</dd>
          </div>
        )}
        {state.extras.hammam && (
          <div>
            <dt>Hammam</dt>
            <dd>{format(pricing.hammam)}</dd>
          </div>
        )}
        <div>
          <dt>Transfert aéroport privé</dt>
          <dd className="is-included">Inclus</dd>
        </div>
        <div>
          <dt>Taxe de séjour (à régler sur place)</dt>
          <dd>{format(pricing.tax)}</dd>
        </div>
      </dl>

      <dl className="summary__rows summary__rows--total">
        <div>
          <dt>Total du séjour</dt>
          <dd>{format(pricing.total)}</dd>
        </div>
        <div>
          <dt>{confirmed ? 'Réglé en ligne' : 'À payer maintenant'}</dt>
          <dd className="summary__online">{format(pricing.paidOnline)}</dd>
        </div>
        <div>
          <dt>À régler au riad</dt>
          <dd>{format(pricing.dueAtRiad)}</dd>
        </div>
      </dl>
    </aside>
  )
}
