import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SearchIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'
import type { Property } from '../types'

type SortKey = 'populaires' | 'prix-asc' | 'prix-desc' | 'notes'

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'populaires', label: 'Les plus populaires' },
  { value: 'notes', label: 'Les mieux notés' },
  { value: 'prix-asc', label: 'Prix croissant' },
  { value: 'prix-desc', label: 'Prix décroissant' },
]

const CHEAP_MAX = 1000 // MAD / night
const LUXURY_MIN = 1500 // MAD / night

// Lowercase + remove accents so "fes" finds "Fès"
const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const destName = (id: string) => destinations.find((d) => d.id === id)?.name ?? ''

// Everything a visitor can search on, prepared once
const SEARCH_INDEX = properties.map((p) => ({
  p,
  text: norm(
    [p.name, p.style, p.address, p.description, destName(p.destinationId), ...p.amenities].join(' '),
  ),
}))

function sortBy(list: Property[], key: SortKey): Property[] {
  const copy = [...list]
  switch (key) {
    case 'prix-asc':
      return copy.sort((a, b) => a.minPrice - b.minPrice)
    case 'prix-desc':
      return copy.sort((a, b) => b.minPrice - a.minPrice)
    case 'notes':
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    default:
      return copy.sort((a, b) => b.reviewCount - a.reviewCount)
  }
}

function Section({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string
  title: string
  items: Property[]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    const el = ref.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update, items.length])

  if (items.length === 0) return null

  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <section className="res-section" aria-label={title}>
      <div className="res-section__head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="res-rail">
        {canLeft && (
          <button
            type="button"
            className="res-arrow res-arrow--prev"
            onClick={() => scroll(-1)}
            aria-label="Précédent"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
        )}

        <div className="res-row" ref={ref}>
          {items.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

        {canRight && (
          <button
            type="button"
            className="res-arrow res-arrow--next"
            onClick={() => scroll(1)}
            aria-label="Suivant"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        )}
      </div>
    </section>
  )
}

export default function Reserver() {
  const { format } = useCurrency()
  const [query, setQuery] = useState('')
  const [dest, setDest] = useState<string>('all')
  const [sort, setSort] = useState<SortKey>('populaires')

  const q = norm(query).trim()
  const filtering = q !== '' || dest !== 'all'

  const results = useMemo(() => {
    const terms = q.split(/\s+/).filter(Boolean)
    const list = SEARCH_INDEX.filter(
      ({ p, text }) =>
        (dest === 'all' || p.destinationId === dest) && terms.every((t) => text.includes(t)),
    ).map((x) => x.p)
    return sortBy(list, sort)
  }, [q, dest, sort])

  const reset = () => {
    setQuery('')
    setDest('all')
    setSort('populaires')
  }

  // Curated rows (only shown when nothing is typed or selected)
  const popular = sortBy(properties, 'populaires').slice(0, 6)
  const featured = properties.filter((p) => p.isFeatured)
  const topRated = sortBy(
    properties.filter((p) => p.rating >= 4.8),
    'notes',
  ).slice(0, 8)
  const cheap = sortBy(
    properties.filter((p) => p.minPrice < CHEAP_MAX),
    'prix-asc',
  )
  const luxury = sortBy(
    properties.filter((p) => p.minPrice >= LUXURY_MIN),
    'prix-desc',
  )
  const pool = sortBy(
    properties.filter((p) => p.amenities.some((a) => /piscine|bassin/i.test(a))),
    'notes',
  )

  const resultTitle =
    dest !== 'all' && q === ''
      ? destName(dest)
      : q !== ''
        ? `Résultats pour « ${query.trim()} »`
        : 'Résultats'

  return (
    <section className="section res-page">
      <div className="container">
        <header className="page-head">
          <h1>Réservez votre riad</h1>
          <p className="lead">
            {properties.length} maisons dans {destinations.length} villes. Cherchez par nom, ville ou
            équipement, ou parcourez nos sélections.
          </p>
        </header>

        <form className="res-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchIcon size={20} />
          <label htmlFor="res-q" className="sr-only">
            Rechercher un riad
          </label>
          <input
            id="res-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Un nom, une ville, « piscine », « terrasse »…"
            autoComplete="off"
          />
          {query && (
            <button type="button" className="res-search__clear" onClick={() => setQuery('')}>
              Effacer
            </button>
          )}
        </form>

        <div className="res-chips" role="group" aria-label="Filtrer par destination">
          <button
            type="button"
            className="res-chip"
            aria-pressed={dest === 'all'}
            onClick={() => setDest('all')}
          >
            Toutes les villes
          </button>
          {destinations.map((d) => {
            const count = properties.filter((p) => p.destinationId === d.id).length
            return (
              <button
                key={d.id}
                type="button"
                className="res-chip"
                aria-pressed={dest === d.id}
                onClick={() => setDest(dest === d.id ? 'all' : d.id)}
              >
                {d.name} <span className="res-chip__count">{count}</span>
              </button>
            )
          })}
        </div>

        {filtering ? (
          <div className="res-results">
            <div className="res-bar">
              <div>
                <h2 className="res-bar__title">{resultTitle}</h2>
                <p className="res-bar__count" aria-live="polite">
                  {results.length} {results.length > 1 ? 'maisons' : 'maison'}
                </p>
              </div>
              <div className="res-bar__tools">
                <label htmlFor="res-sort" className="sr-only">
                  Trier par
                </label>
                <select
                  id="res-sort"
                  className="field__control res-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                >
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="grid grid--3">
                {results.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            ) : (
              <div className="res-empty">
                <h3>Aucune maison ne correspond</h3>
                <p>Essayez un autre mot, ou retirez un filtre pour voir toutes nos maisons.</p>
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  Réinitialiser la recherche
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Section eyebrow="Populaires" title="Les plus populaires" items={popular} />
            <Section eyebrow="Sélection" title="Nos coups de cœur" items={featured} />
            <Section eyebrow="Avis voyageurs" title="Les mieux notés" items={topRated} />
            <Section
              eyebrow="Petits prix"
              title={`Moins de ${format(CHEAP_MAX)} la nuit`}
              items={cheap}
            />
            <Section eyebrow="Avec piscine" title="Piscine ou bassin dans la maison" items={pool} />
            <Section
              eyebrow="Grand luxe"
              title={`À partir de ${format(LUXURY_MIN)} la nuit`}
              items={luxury}
            />

            <section className="res-section" aria-label="Toutes nos maisons">
              <div className="res-section__head">
                <div>
                  <p className="eyebrow">Tout voir</p>
                  <h2>Toutes nos maisons</h2>
                </div>
              </div>
              <div className="grid grid--3">
                {sortBy(properties, 'populaires').map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </section>
  )
}