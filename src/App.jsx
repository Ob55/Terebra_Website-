import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { CartProvider, useCart } from './shop/cart'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import './components/Navbar.css'
import './components/Footer.css'

import Home from './pages/Home'

const OurStory = lazy(() => import('./pages/about/OurStory'))
const AgriServices = lazy(() => import('./pages/explore/AgriServices'))
const UzimaFarmShops = lazy(() => import('./pages/explore/UzimaFarmShops'))
const Botanicals = lazy(() => import('./pages/explore/Botanicals'))
const Wellness = lazy(() => import('./pages/explore/Wellness'))
const Shule = lazy(() => import('./pages/explore/Shule'))
const LandRestoration = lazy(() => import('./pages/services/LandRestoration'))
const Consultancy = lazy(() => import('./pages/services/Consultancy'))
const BookConsultation = lazy(() => import('./pages/services/BookConsultation'))
const Shop = lazy(() => import('./pages/Shop'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Layout() {
  const { count } = useCart()
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar cartCount={count} />
      <main id="main" style={{ paddingTop: 'var(--nav-h)' }}>
        <Suspense fallback={null}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="about" element={<OurStory />} />
            <Route path="explore/agriservices" element={<AgriServices />} />
            <Route path="explore/uzima" element={<UzimaFarmShops />} />
            <Route path="explore/botanicals" element={<Botanicals />} />
            <Route path="explore/wellness" element={<Wellness />} />
            <Route path="explore/shule" element={<Shule />} />
            <Route path="services/land-restoration" element={<LandRestoration />} />
            <Route path="services/consultancy" element={<Consultancy />} />
            <Route path="services/book" element={<BookConsultation />} />
            <Route path="shop" element={<Shop />} />
            <Route path="checkout/:key" element={<Checkout />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Layout />
    </CartProvider>
  )
}
