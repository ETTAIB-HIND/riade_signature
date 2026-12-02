import { ShieldIcon, SparkleIcon, UsersIcon } from '../components/Icons'

const POINTS = [
  {
    Icon: UsersIcon,
    title: 'Des voyageurs qui vous ressemblent',
    text: 'Des visiteurs curieux, qui viennent pour le caractère de votre maison et pas seulement pour un lit.',
  },
  {
    Icon: ShieldIcon,
    title: 'Réservations directes, sans surprise',
    text: 'Un paiement sécurisé et des conditions d\'annulation claires, pour vous comme pour vos hôtes.',
  },
  {
    Icon: SparkleIcon,
    title: 'Une sélection exigeante',
    text: 'Nous choisissons peu de maisons, et nous les présentons avec soin, photos et histoire à l\'appui.',
  },
]

export default function BecomeHost() {
  return (
    <section className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Devenir hôte</p>
          <h1>Ouvrez les portes de votre maison</h1>
          <p className="lead">
            Vous tenez un riad ou une maison d'hôtes au Maroc ? Rejoignez la sélection Riadé.
          </p>
        </header>

        <div className="benefits">
          {POINTS.map(({ Icon, title, text }) => (
            <div className="benefit" key={title}>
              <span className="icon-box">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="host-cta">
          <a className="btn btn--lg btn--accent" href="mailto:hotes@riade.ma">
            Nous écrire
          </a>
        </div>
      </div>
    </section>
  )
}