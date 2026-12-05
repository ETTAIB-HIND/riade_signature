import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { CarIcon, CheckIcon, CompassIcon, PlaneIcon, RouteIcon } from '../components/Icons'
import type { IconProps } from '../components/Icons'
import ImageSlot, { toneFor } from '../components/ImageSlot'
import { useStoredList } from '../hooks/useStoredList'
import type { TransportRequest, TransportService } from '../types'
import { formatDateLong, isValidEmail, makeId, todayISO } from '../utils/format'
import { imageIfPresent } from '../utils/images'
import { STORAGE_KEYS } from '../utils/storage'

interface ServiceInfo {
  id: TransportService
  title: string
  text: string
  detail: string
  Icon: (p: IconProps) => React.ReactElement
}

const SERVICES: ServiceInfo[] = [
  {
    id: 'airport',
    title: 'Transferts aéroport',
    text: "Un chauffeur vous attend à l'arrivée, nom affiché, et vous conduit jusqu'à la porte de votre riad.",
    detail: 'Aéroports et gares · suivi du vol',
    Icon: PlaneIcon,
  },
  {
    id:'private_driver',
    title: 'Chauffeur privé',
    text: "Un véhicule et un chauffeur à votre disposition pour la journée, pour aller où vous voulez, à votre rythme.",
    detail: 'À la journée · véhicule climatisé',
    Icon: CarIcon,
  },
  {
    id: 'intercity',
    title: 'Trajets entre villes',
    text: 'De Marrakech à Essaouira, de Fès à Merzouga : des trajets confortables avec arrêts panoramiques.',
    detail: 'Toutes les villes de Riadé',
    Icon: RouteIcon,
  },
  {
    id: 'excursion',
    title: 'Excursions privées',
    text: "Cascades, vallées, villages berbères, désert : des sorties à la carte avec chauffeur-guide.",
    detail: 'Demi-journée ou journée',
    Icon: CompassIcon,
  },
]

const SERVICE_OPTIONS = [
  { value: '', label: 'Choisir un service' },
  ...SERVICES.map((s) => ({ value: s.id, label: s.title })),
]

const PASSENGER_OPTIONS = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1} ${i === 0 ? 'passager' : 'passagers'}`,
}))

type FieldName = 'service' | 'from' | 'to' | 'date' | 'time' | 'email'
type Errors = Partial<Record<FieldName, string>>

const EMPTY = { service: '', from: '', to: '', date: '', time: '', passengers: '2', email: '', notes: '' }

export default function Transport() {
  const { add } = useStoredList<TransportRequest>(STORAGE_KEYS.transport)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState<TransportRequest | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  const set = (key: keyof typeof EMPTY) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const choose = (service: TransportService) => {
    set('service')(service)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!form.service) next.service = 'Choisissez un type de service.'
    if (!form.from.trim()) next.from = 'Indiquez le lieu de départ.'
    if (!form.to.trim()) next.to = 'Indiquez la destination.'
    if (!form.date) next.date = 'Choisissez une date.'
    else if (form.date < todayISO()) next.date = 'La date ne peut pas être dans le passé.'
    if (!form.time) next.time = "Indiquez l'heure souhaitée."
    if (!form.email.trim()) next.email = 'Indiquez votre adresse e-mail.'
    else if (!isValidEmail(form.email)) next.email = 'Cette adresse e-mail semble incorrecte (exemple : nom@domaine.com).'
    return next
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    timer.current = window.setTimeout(() => {
      const request: TransportRequest = {
        id: makeId('tr'),
        service: form.service as TransportService,
        from: form.from.trim(),
        to: form.to.trim(),
        date: form.date,
        time: form.time,
        passengers: Number(form.passengers),
        email: form.email.trim(),
        notes: form.notes.trim(),
        createdAt: new Date().toISOString(),
      }
      add(request)
      setSent(request)
      setSending(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 900)
  }

  const reset = () => {
    setForm(EMPTY)
    setErrors({})
    setSent(null)
  }

  const serviceTitle = (id: TransportService) => SERVICES.find((s) => s.id === id)?.title ?? ''
  const heroImage = imageIfPresent('images/transport/hero.jpg')

  return (
    <>
      <section className="page-banner page-banner--media">
  <img
    className="page-banner__media"
    src="/images/transport/hero.jpg"
    alt="Transport"
  />
  <div className="container">
    <p className="eyebrow eyebrow--light">Transport</p>
    <h1>Arriver, circuler, explorer, sans y penser.</h1>
<p className="page-banner__lead">
      Des chauffeurs de confiance pour vos transferts et vos excursions, coordonnés avec votre maison d'accueil.
    </p>
  </div>
</section>
      <section
       className="page-banner page-banner--photo"
      style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}
       ></section>

      <section className="section">
        <div className="container">
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <article className="svc-card" key={s.id}>
                <ImageSlot
                  label={s.title}
                  aspectRatio="16 / 10"
                  tone={toneFor(s.id)}
                  imageUrl={imageIfPresent(`images/transport/${s.id}.jpg`)}
                />
                <div className="svc-card__body">
                  <span className="icon-box icon-box--sm">
                    <s.Icon size={20} />
                  </span>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <p className="svc-card__detail">{s.detail}</p>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => choose(s.id)}>
                    Demander ce service
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted" id="demande">
        <div className="container form-shell">
          {sent ? (
            <div className="success-panel" role="status">
              <span className="confirmation__check" aria-hidden="true">
                <CheckIcon size={30} />
              </span>
              <h2>Demande enregistrée</h2>
              <p className="lead">
                Merci : votre demande de <strong>{serviceTitle(sent.service)}</strong> du {formatDateLong(sent.date)} à {sent.time}{' '}
                ({sent.from} → {sent.to}, {sent.passengers} {sent.passengers > 1 ? 'passagers' : 'passager'}) est notée.
              </p>
              <p className="notice">
                Démonstration : aucun e-mail n'a été envoyé et aucun chauffeur n'a été réservé. Dans la version finale,
                un conseiller vous répondrait sur {sent.email} avec un devis.
              </p>
              <Button variant="ghost" onClick={reset}>
                Faire une autre demande
              </Button>
            </div>
          ) : (
            <form ref={formRef} className="card-panel form-card" onSubmit={submit} noValidate aria-label="Demande de transport">
              <h2>Demander un transport</h2>
              <p className="form-intro">Décrivez votre trajet : nous revenons vers vous avec un devis (démo : aucune demande n'est transmise).</p>

              <div className="form-grid">
                <FormField id="tr-service" label="Type de service" kind="select" required value={form.service} options={SERVICE_OPTIONS} onChange={set('service')} error={errors.service} className="form-grid__full" />
                <FormField id="tr-from" label="Lieu de départ" required value={form.from} onChange={set('from')} error={errors.from} placeholder="Aéroport Marrakech-Ménara" />
                <FormField id="tr-to" label="Destination" required value={form.to} onChange={set('to')} error={errors.to} placeholder="Riad Yasmine, Marrakech" />
                <FormField id="tr-date" label="Date" type="date" required min={todayISO()} value={form.date} onChange={set('date')} error={errors.date} />
                <FormField id="tr-time" label="Heure" type="time" required value={form.time} onChange={set('time')} error={errors.time} />
                <FormField id="tr-pax" label="Nombre de passagers" kind="select" value={form.passengers} options={PASSENGER_OPTIONS} onChange={set('passengers')} />
                <FormField id="tr-email" label="Adresse e-mail" type="email" required autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
                <FormField id="tr-notes" label="Informations complémentaires" kind="textarea" rows={4} value={form.notes} onChange={set('notes')} className="form-grid__full" placeholder="Numéro de vol, bagages volumineux, siège enfant…" />
              </div>

              {Object.keys(errors).length > 0 && (
                <p className="form-error form-error--summary" role="alert">
                  Merci de corriger les champs signalés ci-dessus.
                </p>
              )}
              <Button type="submit" size="lg" loading={sending}>
                {sending ? 'Envoi en cours…' : 'Envoyer la demande'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
