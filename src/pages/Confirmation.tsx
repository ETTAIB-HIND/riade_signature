import { Link, Navigate } from 'react-router-dom'
import BookingSummary from '../components/BookingSummary'
import Button, { buttonClass } from '../components/Button'
import ImageSlot, { toneFor } from '../components/ImageSlot'
import { CheckIcon } from '../components/Icons'
import { useBooking, useBookingDetails } from '../context/BookingContext'
import { formatDateLong } from '../utils/format'

export default function Confirmation() {
  const { state, reset } = useBooking()
  const { room, property } = useBookingDetails()

  if (!state.reference || !room || !property) return <Navigate to="/" replace />

  return (
    <section className="section section--tight">
      <div className="container confirmation">
        <div className="confirmation__head">
          <span className="confirmation__check" aria-hidden="true">
            <CheckIcon size={30} />
          </span>
          <h1>C'est réservé, {state.guest.firstName}.</h1>
          <p className="lead">
            Un e-mail de confirmation (simulé) a été envoyé à <strong>{state.guest.email}</strong>.
          </p>
          <p className="reference-pill">
            Référence <strong>{state.reference}</strong>
          </p>
        </div>

        <div className="confirmation__card">
          <ImageSlot label={room.name} aspectRatio="4 / 3" tone={toneFor(room.id)} className="confirmation__thumb" />
          <div>
            <h2>{property.name}</h2>
            <p className="confirmation__room">{room.name}</p>
            <p className="confirmation__dates">
              {formatDateLong(state.checkIn)} → {formatDateLong(state.checkOut)}
            </p>
          </div>
        </div>

        <dl className="info-grid">
          <div>
            <dt>Arrivée</dt>
            <dd>À partir de 14h</dd>
          </div>
          <div>
            <dt>Départ</dt>
            <dd>Avant 11h</dd>
          </div>
          <div>
            <dt>Adresse</dt>
            <dd>{property.address}</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>+212 5 22 00 00 00</dd>
          </div>
        </dl>

        <BookingSummary mode="confirmation" />

        <div className="confirmation__actions no-print">
          <Button variant="ghost" onClick={() => window.print()}>
            Imprimer le récapitulatif
          </Button>
          <Link to="/" className={buttonClass()} onClick={() => reset()}>
            Retour à l'accueil
          </Link>
        </div>

        <p className="confirmation__note">
          Riadé est un prototype académique : cette réservation, l'e-mail et le paiement sont simulés.
        </p>
      </div>
    </section>
  )
}
