import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import { AuthProvider } from './context/AuthContext'
import Account from './pages/Account'
import AdminApplications from './pages/AdminApplications'
import BecomeHost from './pages/BecomeHost'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import Destination from './pages/Destination'
import Destinations from './pages/Destinations'
import Help from './pages/Help'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Property from './pages/Property'
import Proprietes from './pages/Proprietes'
import Reserver from './pages/Reserver'
import RoomDetail from './pages/RoomDetail'
import SignIn from './pages/SignIn'
import Transport from './pages/Transport'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:id" element={<Destination />} />
          <Route path="/reserver" element={<Reserver />} />
          <Route path="/properties/:id" element={<Property />} />
          <Route path="/rooms/:id" element={<RoomDetail />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/devenir-hote" element={<BecomeHost />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/proprietes" element={<Proprietes />} />
          <Route path="/admin/applications" element={<AdminApplications />} />
          <Route path="/aide" element={<Help />} />
          <Route path="/connexion" element={<SignIn />} />
          <Route path="/compte/:section" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}