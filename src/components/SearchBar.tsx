import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { destinations } from '../data/destinations'
import { MIN_NIGHTS } from '../utils/format'
import { diffNights, formatShort } from '../utils/dates'
import DateRangePicker from './DateRangePicker'
import { SearchIcon } from './Icons'

type Panel = 'destination' | 'dates' | 'guests' | null

const MAX_ADULTS = 6
const MAX_CHILDREN = 4
const MAX_ROOMS = 5

export default function SearchBar() {
  const navigate = useNavigate()
  const { state, setCheckIn, setCheckOut, setGuests } = useBooking()
  const [destId, setDestId] = useState('')
  const [rooms, setRooms] = useState(1)
  const [open, setOpen] = useState<Panel>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const selected = destinations.find((d) => d.id === destId)
  const nights = state.checkIn && state.checkOut ? diffNights(state.checkIn, state.checkOut) : 0

  const guestLabel =
    `${rooms} ${rooms > 1 ? 'chambres' : 'chambre'} · ${state.adults} ${state.adults > 1 ? 'adultes' : 'adulte'}` +
    (state.children > 0 ? ` · ${state.children} ${state.children > 1 ? 'enfants' : 'enfant'}` : '')

  const changeAdults = (n: number) => {
    setGuests(n, state.children)
    if (rooms > n) setRooms(n)
  }

  return (
    <div className="sbar-wrap">
      <form
        ref={formRef}
        className="sbar"
        role="search"
        aria-label="Rechercher un séjour"
        onSubmit={(e) => {
          e.preventDefault()
          navigate(destId ? `/destinations/${destId}` : '/destinations')
        }}
      >
        {/* Destination */}
        <div className="sbar__cell sbar__cell--dest">
          <button
            type="button"
            className="sbar__field"
            aria-haspopup="listbox"
            aria-expanded={open === 'destination'}
            onClick={() => setOpen(open === 'destination' ? null : 'destination')}
          >
            <span className="sbar__label">Destination</span>
            <span className={`sbar__value${selected ? '' : ' is-placeholder'}`}>
              {selected ? selected.name : 'Où voulez-vous aller ?'}
            </span>
          </button>
          {open === 'destination' && (
            <div className="sbar__pop" role="listbox" aria-label="Destinations">
              <button
                type="button"
                role="option"
                aria-selected={!destId}
                className="sbar__dest"
                onClick={() => {
                  setDestId('')
                  setOpen(null)
                }}
              >
                <span className="sbar__dest-all" aria-hidden="true">∗</span>
                <span className="sbar__dest-text">
                  <strong>Tout le Maroc</strong>
                  <small>Toutes les destinations</small>
                </span>
              </button>
              {destinations.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="option"
                  aria-selected={d.id === destId}
                  className="sbar__dest"
                  onClick={() => {
                    setDestId(d.id)
                    setOpen(null)
                  }}
                >
                  <img src={`/images/${d.id}-destination.jpg`} alt="" />
                  <span className="sbar__dest-text">
                    <strong>{d.name}</strong>
                    <small>{d.region}</small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="sbar__dates">
          <div className="sbar__cell sbar__cell--divided">
            <button
              type="button"
              className="sbar__field"
              aria-haspopup="dialog"
              aria-expanded={open === 'dates'}
              onClick={() => setOpen(open === 'dates' ? null : 'dates')}
            >
              <span className="sbar__label">Arrivée</span>
              <span className={`sbar__value${state.checkIn ? '' : ' is-placeholder'}`}>
                {state.checkIn ? formatShort(state.checkIn) : 'Ajouter une date'}
              </span>
            </button>
          </div>
          <div className="sbar__cell sbar__cell--divided">
            <button
              type="button"
              className="sbar__field"
              aria-haspopup="dialog"
              aria-expanded={open === 'dates'}
              onClick={() => setOpen(open === 'dates' ? null : 'dates')}
            >
              <span className="sbar__label">
                Départ
                {nights > 0 && (
                  <em className="sbar__nights"> · {nights} {nights > 1 ? 'nuits' : 'nuit'}</em>
                )}
              </span>
              <span className={`sbar__value${state.checkOut ? '' : ' is-placeholder'}`}>
                {state.checkOut ? formatShort(state.checkOut) : 'Ajouter une date'}
              </span>
            </button>
          </div>

          {open === 'dates' && (
            <div className="sbar__pop sbar__pop--dates" role="dialog" aria-label="Choisir les dates">
              <DateRangePicker
                checkIn={state.checkIn}
                checkOut={state.checkOut}
                minNights={MIN_NIGHTS}
                onApply={(a, b) => {
                  setCheckIn(a)
                  setCheckOut(b)
                }}
                onClose={() => setOpen(null)}
              />
            </div>
          )}
        </div>

        {/* Voyageurs & chambres */}
        <div className="sbar__cell sbar__cell--guests sbar__cell--divided">
          <button
            type="button"
            className="sbar__field"
            aria-haspopup="dialog"
            aria-expanded={open === 'guests'}
            onClick={() => setOpen(open === 'guests' ? null : 'guests')}
          >
            <span className="sbar__label">Voyageurs</span>
            <span className="sbar__value">{guestLabel}</span>
          </button>
          {open === 'guests' && (
            <div className="sbar__pop sbar__pop--right sbar__pop--guests" role="dialog" aria-label="Voyageurs et chambres">
              <div className="sbar__row">
                <div>
                  <strong>Chambres</strong>
                  <small>Une chambre minimum</small>
                </div>
                <div className="sbar__stepper">
                  <button type="button" aria-label="Moins de chambres" disabled={rooms <= 1} onClick={() => setRooms(rooms - 1)}>−</button>
                  <span aria-live="polite">{rooms}</span>
                  <button
                    type="button"
                    aria-label="Plus de chambres"
                    disabled={rooms >= MAX_ROOMS || rooms >= state.adults}
                    onClick={() => setRooms(rooms + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="sbar__row">
                <div>
                  <strong>Adultes</strong>
                  <small>18 ans et plus</small>
                </div>
                <div className="sbar__stepper">
                  <button type="button" aria-label="Moins d'adultes" disabled={state.adults <= 1} onClick={() => changeAdults(state.adults - 1)}>−</button>
                  <span aria-live="polite">{state.adults}</span>
                  <button type="button" aria-label="Plus d'adultes" disabled={state.adults >= MAX_ADULTS} onClick={() => changeAdults(state.adults + 1)}>+</button>
                </div>
              </div>
              <div className="sbar__row">
                <div>
                  <strong>Enfants</strong>
                  <small>Moins de 18 ans</small>
                </div>
                <div className="sbar__stepper">
                  <button type="button" aria-label="Moins d'enfants" disabled={state.children <= 0} onClick={() => setGuests(state.adults, state.children - 1)}>−</button>
                  <span aria-live="polite">{state.children}</span>
                  <button type="button" aria-label="Plus d'enfants" disabled={state.children >= MAX_CHILDREN} onClick={() => setGuests(state.adults, state.children + 1)}>+</button>
                </div>
              </div>
              <button type="button" className="sbar__done sbar__done--block" onClick={() => setOpen(null)}>
                Valider
              </button>
            </div>
          )}
        </div>

        <button type="submit" className="sbar__submit">
          <SearchIcon size={18} />
          <span>Rechercher</span>
        </button>
      </form>

      <div className="sbar__chips">
        <span>Populaire :</span>
        {destinations.slice(0, 4).map((d) => (
          <Link key={d.id} to={`/destinations/${d.id}`} className="sbar__chip">
            {d.name}
          </Link>
        ))}
      </div>
    </div>
  )
}