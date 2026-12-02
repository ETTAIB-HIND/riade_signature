import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import BookingSummary from '../components/BookingSummary'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { CheckIcon, ShieldIcon } from '../components/Icons'
import Stepper from '../components/Stepper'
import { useBooking, useBookingDetails } from '../context/BookingContext'
import { useCurrency } from '../context/CurrencyContext'
import {
  DEPOSIT_RATE,
  DINNER_PRICE,
  FREE_CANCEL_DAYS,
  HAMMAM_PRICE,
  MIN_NIGHTS,
  generateReference,
  isValidEmail,
  isValidPhone,
} from '../utils/format'

type FieldName = 'firstName' | 'lastName' | 'email' | 'phone'
type Errors = Partial<Record<FieldName, string>>

const STEPS = ['Vos informations', 'Options', 'Récapitulatif & paiement']

const COUNTRIES = [
  'Maroc',
  'France',
  'Espagne',
  'Royaume-Uni',
  'Allemagne',
  'Italie',
  'Belgique',
  'Pays-Bas',
  'Suisse',
  'États-Unis',
  'Canada',
  'Autre',
].map((c) => ({ value: c, label: c }))

export default function Booking() {
  const navigate = useNavigate()
  const { state, updateGuest, setExtras, setPayment, setReference } = useBooking()
  const { room, property, nights, pricing } = useBookingDetails()
  const { format } = useCurrency()

  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState<Errors>({})
  const [paying, setPaying] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  if (!room || !property || !pricing || nights < MIN_NIGHTS) {
    return <Navigate to="/destinations" replace />
  }

  const { guest } = state

  const validateGuest = (): boolean => {
    const next: Errors = {}
    if (!guest.firstName.trim()) next.firstName = 'Indiquez votre prénom.'
    if (!guest.lastName.trim()) next.lastName = 'Indiquez votre nom.'
    if (!guest.email.trim()) next.email = 'Indiquez votre adresse e-mail.'
    else if (!isValidEmail(guest.email)) next.email = 'Cette adresse e-mail semble incorrecte (exemple : nom@domaine.com).'
    if (!guest.phone.trim()) next.phone = 'Indiquez votre numéro de téléphone.'
    else if (!isValidPhone(guest.phone)) next.phone = 'Le numéro doit comporter au moins 8 chiffres.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goNext = () => {
    if (step === 1 && !validateGuest()) return
    setStep((s) => Math.min(s + 1, 3))
  }

  const pay = () => {
    setPaying(true)
    timer.current = window.setTimeout(() => {
      setReference(generateReference())
      navigate('/confirmation')
    }, 1800)
  }

  const depositAmount = Math.round(pricing.roomTotal * DEPOSIT_RATE * 100) / 100
  const fullAmount = pricing.roomTotal + pricing.extrasTotal
  const payNow = state.payment === 'full' ? fullAmount : depositAmount

  return (
    <section className="section section--tight">
      <div className="container">
        <Stepper steps={STEPS} current={step} />

        <div className="booking-layout">
          <div className="card-panel">
            {step === 1 && (
              <>
                <h2>Qui séjourne au riad ?</h2>
                <div className="form-grid">
                  <FormField
                    id="firstName"
                    label="Prénom"
                    required
                    autoComplete="given-name"
                    value={guest.firstName}
                    error={errors.firstName}
                    onChange={(v) => updateGuest({ firstName: v })}
                  />
                  <FormField
                    id="lastName"
                    label="Nom"
                    required
                    autoComplete="family-name"
                    value={guest.lastName}
                    error={errors.lastName}
                    onChange={(v) => updateGuest({ lastName: v })}
                  />
                  <FormField
                    id="email"
                    label="E-mail"
                    type="email"
                    required
                    autoComplete="email"
                    className="form-grid__full"
                    value={guest.email}
                    error={errors.email}
                    hint="Votre confirmation sera envoyée à cette adresse."
                    onChange={(v) => updateGuest({ email: v })}
                  />
                  <FormField
                    id="phone"
                    label="Téléphone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={guest.phone}
                    error={errors.phone}
                    onChange={(v) => updateGuest({ phone: v })}
                  />
                  <FormField
                    id="country"
                    label="Pays"
                    kind="select"
                    autoComplete="country-name"
                    options={COUNTRIES}
                    value={guest.country}
                    onChange={(v) => updateGuest({ country: v })}
                  />
                  <FormField
                    id="notes"
                    label="Demande particulière"
                    kind="textarea"
                    className="form-grid__full"
                    placeholder="Heure d'arrivée, allergies, occasion à fêter…"
                    value={guest.notes}
                    onChange={(v) => updateGuest({ notes: v })}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2>Ajoutez une expérience</h2>
                <div className="options">
                  <label className={`option${state.extras.dinner ? ' is-active' : ''}`}>
                    <input
                      type="checkbox"
                      checked={state.extras.dinner}
                      onChange={(e) => setExtras({ dinner: e.target.checked })}
                    />
                    <span className="option__body">
                      <span className="option__title">Dîner marocain</span>
                      <span className="option__text">Un menu de saison, servi au patio ou sur la terrasse.</span>
                    </span>
                    <span className="option__price">{format(DINNER_PRICE)} / adulte</span>
                  </label>

                  <label className={`option${state.extras.hammam ? ' is-active' : ''}`}>
                    <input
                      type="checkbox"
                      checked={state.extras.hammam}
                      onChange={(e) => setExtras({ hammam: e.target.checked })}
                    />
                    <span className="option__body">
                      <span className="option__title">Hammam</span>
                      <span className="option__text">Gommage au savon noir et massage à l'huile d'argan.</span>
                    </span>
                    <span className="option__price">{format(HAMMAM_PRICE)} / adulte</span>
                  </label>

                  <div className="option option--included">
                    <span className="option__check" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    <span className="option__body">
                      <span className="option__title">Transfert aéroport privé</span>
                      <span className="option__text">Un chauffeur vous attend à l'arrivée.</span>
                    </span>
                    <span className="option__price option__price--free">Inclus</span>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2>Vérifiez et payez</h2>
                <p className="notice">Paiement simulé — aucun débit réel n'est effectué.</p>

                <div className="recap-block">
                  <h3>Voyageur</h3>
                  <p>
                    {guest.firstName} {guest.lastName}
                  </p>
                  <p>{guest.email}</p>
                  <p>{guest.phone}</p>
                </div>

                <fieldset className="payment">
                  <legend>Mode de paiement</legend>
                  <label className={`option${state.payment === 'deposit' ? ' is-active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={state.payment === 'deposit'}
                      onChange={() => setPayment('deposit')}
                    />
                    <span className="option__body">
                      <span className="option__title">Acompte de 30 % maintenant</span>
                      <span className="option__text">Le solde est réglé au riad à votre arrivée.</span>
                    </span>
                    <span className="option__price">{format(depositAmount)}</span>
                  </label>
                  <label className={`option${state.payment === 'full' ? ' is-active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={state.payment === 'full'}
                      onChange={() => setPayment('full')}
                    />
                    <span className="option__body">
                      <span className="option__title">Payer la totalité maintenant</span>
                      <span className="option__text">Chambre et expériences. La taxe de séjour reste à régler sur place.</span>
                    </span>
                    <span className="option__price">{format(fullAmount)}</span>
                  </label>
                </fieldset>

                <p className="secure-line">
                  <ShieldIcon size={18} /> Annulation gratuite jusqu'à {FREE_CANCEL_DAYS} jours avant l'arrivée.
                </p>
              </>
            )}

            <div className="panel-nav">
              {step === 1 ? (
                <Button variant="ghost" onClick={() => navigate(`/rooms/${room.id}`)}>
                  Modifier la chambre
                </Button>
              ) : (
                <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={paying}>
                  Retour
                </Button>
              )}
              {step < 3 ? (
                <Button onClick={goNext}>Continuer</Button>
              ) : (
                <Button size="lg" loading={paying} onClick={pay}>
                  {paying ? 'Paiement en cours…' : `Payer ${format(payNow)}`}
                </Button>
              )}
            </div>
          </div>

          <BookingSummary />
        </div>
      </div>
    </section>
  )
}
