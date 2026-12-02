const QUESTIONS = [
  {
    q: 'Puis-je annuler ma réservation ?',
    a: 'Oui, gratuitement jusqu\'à 7 jours avant l\'arrivée. Passé ce délai, les conditions de la maison s\'appliquent.',
  },
  {
    q: 'Le petit-déjeuner est-il inclus ?',
    a: 'Oui, chaque tarif comprend le petit-déjeuner, sans supplément.',
  },
  {
    q: 'Comment se déroule le paiement ?',
    a: 'Vous choisissez au moment de réserver : régler un acompte en ligne et le solde à la maison, ou la totalité en ligne. Le paiement est sécurisé.',
  },
  {
    q: 'Quelle est la durée minimale du séjour ?',
    a: 'Deux nuits, pour profiter vraiment de la maison.',
  },
]

export default function Help() {
  return (
    <section className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Centre d'aide</p>
          <h1>Une question ?</h1>
          <p className="lead">
            Les réponses aux questions les plus fréquentes. Pour tout le reste, appelez-nous
            au <a href="tel:+212522000000">+212 5 22 00 00 00</a>.
          </p>
        </header>

        <div className="faq">
          {QUESTIONS.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}