import { Link } from 'react-router-dom'
import { destinations } from '../data/destinations'
import { PhoneIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__logo">Riadé</p>
          <p className="footer__text">
            Riads et maisons d'hôtes choisis un à un, réservables en direct, au meilleur tarif.
          </p>
        </div>

        <nav aria-label="Destinations">
          <h2 className="footer__title">Destinations</h2>
          <ul className="footer__list">
            {destinations.map((d) => (
              <li key={d.id}>
                <Link to={`/destinations/${d.id}`}>{d.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explorer">
          <h2 className="footer__title">Explorer</h2>
          <ul className="footer__list">
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/destinations">Toutes les destinations</Link>
            </li>
            <li>
              <Link to="/#experiences">Expériences</Link>
            </li>
            <li><Link to="/transport">Transport</Link></li>
            <li><Link to="/proprietes">Devenir partenaire</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">Nous joindre</h2>
          <ul className="footer__list">
            <li>
              <a href="tel:+212522000000" className="footer__contact">
                <PhoneIcon size={16} /> +212 5 22 00 00 00
              </a>
            </li>
            <li>
              <a href="mailto:reservations@riade.example">reservations@riade.example</a>
            </li>
            <li className="footer__muted">Tous les jours, de 9h à 20h</li>
          </ul>
        </div>
      </div>

      <div className="container footer__legal">
        <p>© {new Date().getFullYear()} Riadé. Prototype académique : données fictives, paiement simulé.</p>
      </div>
            </footer>
  )
}
