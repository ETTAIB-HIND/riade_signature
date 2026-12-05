import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { CoffeeIcon, ShieldIcon, SparkleIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'
import type { Property } from '../types'
import { plural } from '../utils/format'

const FEATURED_IDS = ['yasmina', 'bluepearl', 'dunecamp']
/** How long each hero scene stays on screen (milliseconds). */
const HERO_DURATION = 7000

const BENEFITS = [
  {
    Icon: CoffeeIcon,
    title: 'Petit-déjeuner inclus',
    text: "Pain chaud, msemen, confitures maison : chaque tarif comprend le petit-déjeuner, sans supplément.",
  },
  {
    Icon: ShieldIcon,
    title: 'Réservez en direct',
    text: "Pas d'intermédiaire, pas de frais cachés. Vous payez le prix de la maison, et vous annulez gratuitement jusqu'à 7 jours avant l'arrivée.",
  },
  {
    Icon: SparkleIcon,
    title: 'Une vraie sélection',
    text: "Sept maisons seulement, visitées et choisies une à une pour leur caractère et la qualité de leur accueil.",
  },
]

const HERO_SCENES = [
  {
    id: 'riads',
    label: 'The stays',
    title: 'Stay somewhere extraordinary.',
    cta: 'Explore our riads',
    to: '/reserver',
    video: '/videos/hero-riads.mp4',
  },
  {
    id: 'destinations',
    label: 'The places',
    title: 'Discover the soul of Morocco.',
    cta: 'Explore destinations',
    to: '/destinations',
    video: '/videos/hero-destinations.mp4',
  },
  {
    id: 'experiences',
    label: 'The moments',
    title: 'Experience Moroccan living.',
    cta: 'Discover experiences',
    to: '/#experiences',
    video: '/videos/hero-experiences.mp4',
  },
  {
    id: 'escape',
    label: 'Your escape',
    title: 'Find your perfect escape.',
    cta: 'Find your riad',
    to: '/reserver',
    video: '/videos/hero-escape.mp4',
  },
]

type VideoLayer = 'front' | 'back'

export default function Home() {
  const { format } = useCurrency()

  const [activeScene, setActiveScene] = useState(0)
  const [frontScene, setFrontScene] = useState(0)
  const [backScene, setBackScene] = useState(0)
  const [activeLayer, setActiveLayer] = useState<VideoLayer>('front')
  const pendingLayer = useRef<VideoLayer | null>(null)

  const featured = FEATURED_IDS.map((id) =>
    properties.find((p) => p.id === id),
  ).filter((p): p is Property => p !== undefined)

  const experiences = [
    {
      title: 'Dîner marocain',
      text: "Un menu de saison préparé par la cuisinière de la maison, servi au patio ou sur la terrasse.",
      price: `${format(280)} / adulte`,
    },
    {
      title: 'Hammam',
      text: "Gommage au savon noir et massage à l'huile d'argan, dans un hammam traditionnel.",
      price: `${format(350)} / adulte`,
    },
    {
      title: 'Cours de cuisine',
      text: "Du marché au tajine : une matinée avec un chef pour apprendre les gestes d'une cuisine de famille.",
      price: `${format(450)} / adulte`,
    },
    {
      title: 'Transfert privé',
      text: "Un chauffeur vous attend à l'aéroport ou à la gare et vous conduit jusqu'à la porte du riad.",
      price: 'Inclus',
    },
  ]

  const scene = HERO_SCENES[activeScene]

  const selectScene = (index: number) => {
    if (index === activeScene) return

    const nextLayer: VideoLayer = activeLayer === 'front' ? 'back' : 'front'

    pendingLayer.current = nextLayer

    if (nextLayer === 'back') {
      setBackScene(index)
    } else {
      setFrontScene(index)
    }

    setActiveScene(index)
  }

  const handleVideoReady = (layer: VideoLayer) => {
    if (pendingLayer.current !== layer) return

    setActiveLayer(layer)
    pendingLayer.current = null
  }

  /* Auto-play: after HERO_DURATION, move on to the next scene (and loop).
     The timer restarts every time the scene changes, even after a manual click. */
  const selectRef = useRef(selectScene)
  selectRef.current = selectScene

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setTimeout(() => {
      selectRef.current((activeScene + 1) % HERO_SCENES.length)
    }, HERO_DURATION)

    return () => window.clearTimeout(timer)
  }, [activeScene])

  return (
    <>
      <section className="hero hero--cinematic">
        <div className="hero__videos" aria-hidden="true">
          <video
            key={HERO_SCENES[frontScene].video}
            className={`hero__scene-video ${
              activeLayer === 'front' ? 'is-active' : ''
            }`}
            src={HERO_SCENES[frontScene].video}
            autoPlay
            muted
            loop
            playsInline
            preload={activeLayer === 'front' ? 'auto' : 'metadata'}
            onCanPlay={() => handleVideoReady('front')}
          />

          <video
            key={HERO_SCENES[backScene].video}
            className={`hero__scene-video ${
              activeLayer === 'back' ? 'is-active' : ''
            }`}
            src={HERO_SCENES[backScene].video}
            autoPlay
            muted
            loop
            playsInline
            preload={activeLayer === 'back' ? 'auto' : 'metadata'}
            onCanPlay={() => handleVideoReady('back')}
          />
        </div>

        <div className="hero__overlay" />

        <div className="container hero__content">
          <div className="hero__copy" key={scene.id}>
            <h1 className="hero__title">{scene.title}</h1>

            <Link to={scene.to} className="hero__cta">
              {scene.cta}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <nav
          className="hero__selectors"
          aria-label="Explore Riadé"
          style={{ '--hero-duration': `${HERO_DURATION}ms` } as CSSProperties}
        >
          <div className="hero__selectors-inner">
            {HERO_SCENES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`hero__selector ${
                  activeScene === index ? 'is-active' : ''
                }`}
                aria-pressed={activeScene === index}
                onClick={() => selectScene(index)}
              >
                <span className="hero__selector-label">{item.label}</span>
                <span className="hero__selector-line" />
              </button>
            ))}
          </div>
        </nav>
      </section>

      <div className="container search-wrap">
        <SearchBar />
      </div>

      <div className="mx">
        <section className="mx-sec">
          <div className="mx-wrap mx-intro__grid">
            <div>
              <p className="mx-eyebrow">Riadé · Maroc</p>
              <h2 className="mx-h2">Votre voyage commence par un peu de curiosité.</h2>
            </div>
            <div>
              <p className="mx-lead">
                Des maisons choisies une à une, pour leur caractère, leur lumière et la qualité de leur accueil. Réservez en direct, sans intermédiaire.
              </p>
              <dl className="mx-stats">
                <div><dt>{properties.length}</dt><dd>Maisons</dd></div>
                <div><dt>{destinations.length}</dt><dd>Destinations</dd></div>
                <div><dt>24/7</dt><dd>Assistance</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="mx-sec mx-sec--tint">
          <div className="mx-wrap">
            <header className="mx-head">
              <div>
                <p className="mx-eyebrow">Destinations</p>
                <h2 className="mx-h2">Explorer par ville.</h2>
              </div>
              <Link to="/destinations" className="mx-link">Toutes les destinations →</Link>
            </header>
            <div className="mx-tiles">
              {destinations.map((d) => {
                const houses = properties.filter((p) => p.destinationId === d.id)
                const from = houses.length ? Math.min(...houses.map((p) => p.minPrice)) : null
                return (
                  <Link key={d.id} to={`/destinations/${d.id}`} className="mx-tile">
                    <img src={`/images/${d.id}-destination.jpg`} alt={d.name} loading="lazy" />
                    <div className="mx-tile__body">
                      <span className="mx-tile__tag">{d.tagline}</span>
                      <h3>{d.name}</h3>
                      <div className="mx-tile__meta">
                        <span>{plural(houses.length, 'maison')}</span>
                        {from !== null && <span>Dès {format(from)}</span>}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-sec">
          <div className="mx-wrap">
            <header className="mx-head">
              <div>
                <p className="mx-eyebrow">Sélection</p>
                <h2 className="mx-h2">Séjournez quelque part de remarquable.</h2>
              </div>
              <Link to="/destinations" className="mx-link">Toutes les maisons →</Link>
            </header>
            <div className="mx-cards">
              {featured.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-sec mx-sec--dark" id="avantages">
          <div className="mx-wrap">
            <header className="mx-head">
              <div>
                <p className="mx-eyebrow">Pourquoi Riadé</p>
                <h2 className="mx-h2">Réserver en toute simplicité.</h2>
              </div>
            </header>
            <div className="mx-rows">
              {BENEFITS.map(({ title, text }, i) => (
                <div className="mx-row" key={title}>
                  <span className="mx-row__n">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-sec" id="experiences">
          <div className="mx-wrap">
            <header className="mx-head">
              <div>
                <p className="mx-eyebrow">Expériences</p>
                <h2 className="mx-h2">Prolonger le séjour, à table et au hammam.</h2>
              </div>
            </header>
            <div className="mx-rows">
              {experiences.map((e, i) => (
                <article className="mx-row" key={e.title}>
                  <span className="mx-row__n">0{i + 1}</span>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  <p className="mx-row__price">{e.price}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-cta">
          <div className="mx-wrap">
            <p className="mx-eyebrow">Riadé</p>
            <h2 className="mx-h2">L'art de vivre, à votre rythme.</h2>
            <Link to="/destinations" className="mx-btn">Découvrir les maisons</Link>
          </div>
        </section>
      </div>
    </>
  )
}