import { Link } from 'react-router-dom'
import { buttonClass } from '../components/Button'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container notfound">
        <p className="eyebrow">Erreur 404</p>
        <h1>Cette page n'existe pas.</h1>
        <p className="lead">Le lien est peut-être ancien, ou la maison que vous cherchez a changé d'adresse.</p>
        <Link to="/" className={buttonClass({ size: 'lg' })}>
          Retour à l'accueil
        </Link>
      </div>
    </section>
  )
}
