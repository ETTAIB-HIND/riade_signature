import { useState } from 'react'
import { buildMonth, diffNights, formatShort, fromISO, toISO } from '../utils/dates'

interface Props {
  checkIn: string
  checkOut: string
  minNights: number
  onApply: (checkIn: string, checkOut: string) => void
  onClose: () => void
}

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const monthFmt = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' })
const fullFmt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' })

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M9 2L4 7l5 5' : 'M5 2l5 5-5 5'} />
    </svg>
  )
}

export default function DateRangePicker({ checkIn, checkOut, minNights, onApply, onClose }: Props) {
  const now = new Date()
  const today = toISO(now)
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const [start, setStart] = useState(checkIn)
  const [end, setEnd] = useState(checkOut)
  const [hover, setHover] = useState('')
  const [view, setView] = useState(() => {
    const base = checkIn ? fromISO(checkIn) : now
    const v = new Date(base.getFullYear(), base.getMonth(), 1)
    return v < thisMonth ? thisMonth : v
  })

  const months = [view, new Date(view.getFullYear(), view.getMonth() + 1, 1)]
  const canGoPrev = view.getTime() > thisMonth.getTime()
  const selectingEnd = !!start && !end

  const previewEnd =
    end || (start && hover && hover > start && diffNights(start, hover) >= minNights ? hover : '')
  const nights = start && end ? diffNights(start, end) : 0

  const isDisabled = (day: string) =>
    day < today || (selectingEnd && day > start && diffNights(start, day) < minNights)

  const pick = (day: string) => {
    if (!start || end) {
      setStart(day)
      setEnd('')
      setHover('')
      return
    }
    if (day <= start) {
      setStart(day)
      return
    }
    if (diffNights(start, day) < minNights) return
    setEnd(day)
    onApply(start, day)
  }

  return (
    <div className="drp">
      <div className="drp__top">
        <div className={`drp__chip${!selectingEnd ? ' is-active' : ''}`}>
          <small>Arrivée</small>
          <strong>{start ? formatShort(start) : 'Sélectionner'}</strong>
        </div>
        <div className={`drp__chip${selectingEnd ? ' is-active' : ''}`}>
          <small>Départ</small>
          <strong>{end ? formatShort(end) : 'Sélectionner'}</strong>
        </div>
      </div>

      <div className="drp__months" onMouseLeave={() => setHover('')}>
        <button
          type="button"
          className="drp__nav drp__nav--prev"
          aria-label="Mois précédent"
          disabled={!canGoPrev}
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          className="drp__nav drp__nav--next"
          aria-label="Mois suivant"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
        >
          <Chevron dir="right" />
        </button>

        {months.map((m, idx) => (
          <div key={m.getTime()} className={`drp__month${idx === 1 ? ' drp__month--second' : ''}`}>
            <h4 className="drp__title">{monthFmt.format(m)}</h4>
            <div className="drp__week" aria-hidden="true">
              {WEEKDAYS.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
            <div className="drp__grid">
              {buildMonth(m).map((day, i) => {
                if (!day) return <span key={`b${i}`} />
                const disabled = isDisabled(day)
                const isStart = day === start
                const isEnd = !!previewEnd && day === previewEnd
                const inRange = !!start && !!previewEnd && day > start && day < previewEnd
                const cls = [
                  'drp__day',
                  isStart && 'is-start',
                  isEnd && 'is-end',
                  inRange && 'is-range',
                  isStart && !previewEnd && 'is-solo',
                  day === today && 'is-today',
                  disabled && 'is-disabled',
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <button
                    key={day}
                    type="button"
                    className={cls}
                    disabled={disabled}
                    aria-label={fullFmt.format(fromISO(day))}
                    aria-pressed={isStart || isEnd}
                    onClick={() => pick(day)}
                    onMouseEnter={() => setHover(day)}
                  >
                    {Number(day.slice(8))}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="drp__foot">
        <p className="drp__summary">
          {nights > 0
            ? `${nights} ${nights > 1 ? 'nuits' : 'nuit'} · ${formatShort(start)} → ${formatShort(end)}`
            : `Séjour minimum : ${minNights} ${minNights > 1 ? 'nuits' : 'nuit'}`}
        </p>
        <button type="button" className="sbar__done" disabled={nights <= 0} onClick={onClose}>
          Valider
        </button>
      </div>
    </div>
  )
}