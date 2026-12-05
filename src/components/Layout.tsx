import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  /* The modern theme applies everywhere except the Transport page, which is kept exactly as it was. */
  const themed = !pathname.startsWith('/transport')

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className={themed ? 'mx mx-theme' : undefined}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
