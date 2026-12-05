import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { buttonClass } from '../components/Button'
import { CoffeeIcon, ShieldIcon, SparkleIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import { useCurrency } from '../context/CurrencyContext'
import { destinations } from '../data/destinations'
import { properties } from '../data/properties'
import type { Property } from '../types'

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
    text: "Treize maisons seulement, visitées et choisies une à une pour leur caractère et la qualité de leur accueil.",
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

      <section className="section" id="avantages">
        <div className="container">
          <div className="benefits">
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
            <p className="eyebrow">Destinations</p>
            <h2>Six villes, six manières d'habiter le Maroc</h2>
          </header>

          <div className="dest-tiles">
            {destinations.map((d) => {
              const houses = properties.filter((p) => p.destinationId === d.id)
              const img = ['essaouira', 'merzouga'].includes(d.id)
                ? `${d.id}-destination`
                : d.id
              const shown = houses.slice(0, 2)
              const extra = houses.length - shown.length

              return (
                <Link
                  key={d.id}
                  to={`/destinations/${d.id}`}
                  className="dest-tile"
                >
                  <div className="dest-tile__image">
                    <img src={`/images/${img}.jpg`} alt={d.name} />
                  </div>

                  <div className="dest-tile__head">
                    <h3>{d.name}</h3>
                    <span className="dest-tile__arrow" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>

                  <div className="dest-tile__chips">
                    {shown.map((p) => (
                      <span className="dest-tile__chip" key={p.id}>
                        {p.name}
                      </span>
                    ))}

                    {extra > 0 && (
                      <span className="dest-tile__chip dest-tile__chip--more">
                        +{extra}
                      </span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Sélection</p>
            <h2>Trois maisons pour commencer</h2>
          </header>

          <div className="grid grid--3">
            {featured.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>

          <div className="section__more">
            <Link to="/destinations" className="link-arrow">
              Voir toutes les maisons →
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--muted" id="experiences">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Expériences</p>
            <h2>Prolonger le séjour, à table et au hammam</h2>
          </header>

          <div className="grid grid--4">
            {experiences.map((e) => (
              <article className="experience" key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <p className="experience__price">{e.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>L'art de vivre, à votre rythme.</h2>
          <Link
            to="/destinations"
            className={buttonClass({ variant: 'light', size: 'lg' })}
          >
            Découvrir les maisons
          </Link>
        </div>
      </section>
    </>
  )
}