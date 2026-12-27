import { Routes, Route } from 'react-router-dom'
import { CartProvider, useCart } from './shop/cart'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import './components/Navbar.css'
import './components/Footer.css'

import Home from './pages/Home'
import OurStory from './pages/about/OurStory'
import ThreeSixty from './pages/about/ThreeSixty'
import KnowledgeKeepers from './pages/about/KnowledgeKeepers'
import OurBrands from './pages/about/OurBrands'
import AgriServices from './pages/explore/AgriServices'
import UzimaFarmShops from './pages/explore/UzimaFarmShops'
import Botanicals from './pages/explore/Botanicals'
import Wellness from './pages/explore/Wellness'
import Shule from './pages/explore/Shule'
import LandRestoration from './pages/services/LandRestoration'
import Consultancy from './pages/services/Consultancy'
import BookConsultation from './pages/services/BookConsultation'
import Shop from './pages/Shop'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'

function Layout() {
  const { count } = useCart()
  return (
    <>
      <Navbar cartCount={count} />
      <main style={{ paddingTop: 'var(--nav-h)' }}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<OurStory />} />
          <Route path="about/360" element={<ThreeSixty />} />
          <Route path="about/knowledge-keepers" element={<KnowledgeKeepers />} />
          <Route path="about/brands" element={<OurBrands />} />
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
