import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { CheckIcon, CompassIcon, HomeKeyIcon, SparkleIcon, UsersIcon } from '../components/Icons'
import { useStoredList } from '../hooks/useStoredList'
import type { PartnerApplication, PropertyKind } from '../types'
import { isValidEmail, isValidPhone, makeId } from '../utils/format'
import { STORAGE_KEYS } from '../utils/storage'

const BENEFITS = [
  { Icon: UsersIcon, title: 'Visibilité auprès des voyageurs', text: "Votre maison présentée à des voyageurs qui cherchent précisément un lieu de caractère au Maroc." },
  { Icon: SparkleIcon, title: 'Une présentation professionnelle', text: 'Fiche soignée, galerie, description éditoriale : votre maison mise en valeur avec élégance.' },
  { Icon: HomeKeyIcon, title: 'Une plateforme haut de gamme', text: "Réservation simple, calendrier clair, voyageurs informés : vous gardez la main sur votre accueil." },
  { Icon: CompassIcon, title: 'Un réseau de confiance', text: "Transferts, expériences, ateliers : vos hôtes bénéficient de services coordonnés avec les autres maisons du réseau." },
]

const STEPS = [
  { title: 'Vous déposez votre candidature', text: 'Quelques informations sur votre maison suffisent pour commencer.' },
  { title: 'Notre équipe l’étudie', text: 'Nous examinons la candidature et vous contactons, parfois pour une visite.' },
  { title: 'Votre maison est validée', text: 'Seules les maisons approuvées sont publiées sur Riadé. Rien n’est mis en ligne automatiquement.' },
]

const TYPE_OPTIONS: { value: PropertyKind | ''; label: string }[] = [
  { value: '', label: "Choisir un type d'hébergement" },
  { value: 'Riad', label: 'Riad' },
  { value: 'Maison d’hôtes', label: 'Maison d’hôtes' },
  { value: 'Kasbah', label: 'Kasbah' },
  { value: 'Camp de luxe', label: 'Camp de luxe' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Hôtel boutique', label: 'Hôtel boutique' },
  { value: 'Autre', label: 'Autre' },
]

const EMPTY = { propertyName: '', ownerName: '', email: '', phone: '', city: '', type: '', rooms: '', description: '', notes: '' }
type FormState = typeof EMPTY
type Errors = Partial<Record<keyof FormState, string>>

export default function Proprietes() {
  const { add } = useStoredList<PartnerApplication>(STORAGE_KEYS.applications)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState<PartnerApplication | null>(null)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!form.propertyName.trim()) next.propertyName = 'Indiquez le nom de votre maison.'
    if (!form.ownerName.trim()) next.ownerName = 'Indiquez votre nom complet.'
    if (!form.email.trim()) next.email = 'Indiquez votre adresse e-mail.'
    else if (!isValidEmail(form.email)) next.email = 'Cette adresse e-mail semble incorrecte (exemple : nom@domaine.com).'
    if (!form.phone.trim()) next.phone = 'Indiquez votre numéro de téléphone.'
    else if (!isValidPhone(form.phone)) next.phone = 'Le numéro doit comporter au moins 8 chiffres.'
    if (!form.city.trim()) next.city = 'Indiquez la ville.'
    if (!form.type) next.type = "Choisissez un type d'hébergement."
    const rooms = Number(form.rooms)
    if (!form.rooms.trim()) next.rooms = 'Indiquez le nombre de chambres.'
    else if (!Number.isInteger(rooms) || rooms < 1 || rooms > 100) next.rooms = 'Entrez un nombre entier entre 1 et 100.'
    if (form.description.trim().length < 30) next.description = 'Décrivez votre maison en quelques phrases (30 caractères minimum).'
    return next
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    timer.current = window.setTimeout(() => {
      const application: PartnerApplication = {
        id: makeId('app'),
        propertyName: form.propertyName.trim(),
        ownerName: form.ownerName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        type: form.type as PropertyKind,
        rooms: Number(form.rooms),
        description: form.description.trim(),
        notes: form.notes.trim(),
        status: 'pending', // jamais publiée automatiquement
        createdAt: new Date().toISOString(),
      }
      add(application)
      setSubmitted(application)
      setSending(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 900)
  }

  const another = () => {
    setForm(EMPTY)
    setErrors({})
    setSubmitted(null)
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow eyebrow--light">Propriétés</p>
          <h1>Ouvrez votre maison aux voyageurs de Riadé.</h1>
          <p className="page-banner__lead">
            Vous possédez un riad, une kasbah ou une maison d'hôtes de caractère ? Rejoignez une plateforme pensée pour
            l'hospitalité marocaine.
          </p>
          <a href="#candidature" className="btn btn--brass btn--lg">
            Déposer une candidature
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Devenir partenaire</p>
            <h2>Ce que Riadé apporte à votre maison</h2>
          </header>
          <div className="why-grid why-grid--4">
            {BENEFITS.map(({ Icon, title, text }) => (
              <div className="benefit" key={title}>
                <span className="icon-box">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Le processus</p>
            <h2>Trois étapes, une validation avant toute publication</h2>
          </header>
          <ol className="process">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="process__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="candidature">
        <div className="container form-shell">
          {submitted ? (
            <div className="success-panel" role="status">
              <span className="confirmation__check" aria-hidden="true">
                <CheckIcon size={30} />
              </span>
              <h2>Candidature reçue</h2>
              <p className="lead">
                Merci {submitted.ownerName} : la candidature de <strong>{submitted.propertyName}</strong> ({submitted.city}) est{' '}
                <strong>en attente d'examen</strong>.
              </p>
              <p>
                Votre maison ne sera pas publiée automatiquement : elle doit d'abord être étudiée et approuvée par notre équipe.
                Référence : <strong>{submitted.id}</strong>.
              </p>
              <p className="notice">
                Démonstration : la candidature est conservée uniquement dans ce navigateur, aucun message n'est envoyé.{' '}
                <Link to="/admin/applications">Voir l'espace de démonstration</Link>.
              </p>
              <Button variant="ghost" onClick={another}>
                Déposer une autre candidature
              </Button>
            </div>
          ) : (
            <form className="card-panel form-card" onSubmit={submit} noValidate aria-label="Candidature partenaire">
              <h2>Candidature partenaire</h2>
              <p className="form-intro">Présentez votre maison. Les champs marqués d'une étoile sont obligatoires.</p>
              <div className="form-grid">
                <FormField id="ap-name" label="Nom de la propriété" required value={form.propertyName} onChange={set('propertyName')} error={errors.propertyName} />
                <FormField id="ap-owner" label="Nom complet du propriétaire" required autoComplete="name" value={form.ownerName} onChange={set('ownerName')} error={errors.ownerName} />
                <FormField id="ap-email" label="Adresse e-mail" type="email" required autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
                <FormField id="ap-phone" label="Téléphone" type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
                <FormField id="ap-city" label="Ville" required value={form.city} onChange={set('city')} error={errors.city} />
                <FormField id="ap-type" label="Type de propriété" kind="select" required value={form.type} options={TYPE_OPTIONS} onChange={set('type')} error={errors.type} />
                <FormField id="ap-rooms" label="Nombre de chambres" type="number" min="1" max="100" required value={form.rooms} onChange={set('rooms')} error={errors.rooms} />
                <FormField id="ap-description" label="Description de la propriété" kind="textarea" rows={5} required value={form.description} onChange={set('description')} error={errors.description} className="form-grid__full" hint="Architecture, ambiance, équipements, ce qui rend votre maison unique." />
                <FormField id="ap-notes" label="Informations complémentaires" kind="textarea" rows={3} value={form.notes} onChange={set('notes')} className="form-grid__full" />
              </div>
              {Object.keys(errors).length > 0 && (
                <p className="form-error form-error--summary" role="alert">
                  Merci de corriger les champs signalés ci-dessus.
                </p>
              )}
              <Button type="submit" size="lg" loading={sending}>
                {sending ? 'Envoi en cours…' : 'Envoyer ma candidature'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
