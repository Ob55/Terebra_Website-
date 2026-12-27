import { Navigate, Routes, Route } from 'react-router-dom'
import useSeo from './hooks/useSeo.js'
import { ShopProvider } from './shop/ShopContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import ThreeSixty from './pages/ThreeSixty.jsx'
import LandRestoration from './pages/LandRestoration.jsx'
import Consultancy from './pages/Consultancy.jsx'
import KnowledgeKeepers from './pages/KnowledgeKeepers.jsx'
import OurBrands from './pages/OurBrands.jsx'
import Shop from './pages/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Order from './pages/Order.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Credits from './pages/Credits.jsx'
import Consultation from './pages/Consultation.jsx'
import AgriServices from './pages/AgriServices.jsx'
import Botanicals from './pages/Botanicals.jsx'
import Uzima from './pages/Uzima.jsx'
import Shule from './pages/Shule.jsx'
import Wellness from './pages/Wellness.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  // Keeps <title>, description, canonical and OG tags in step with the route.
  useSeo()

  return (
    <ShopProvider>
      <Routes>
        {/* Conversion landing page — shared nav, its own short footer */}
        <Route path="/consultation" element={<Consultation />} />

        {/* Main site — shared nav + footer */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/360-approach" element={<ThreeSixty />} />
          <Route path="/land-restoration" element={<LandRestoration />} />
          <Route path="/consultancy" element={<Consultancy />} />
          <Route path="/knowledge-keepers" element={<KnowledgeKeepers />} />
          <Route path="/our-brands" element={<OurBrands />} />
          <Route path="/agriservices" element={<AgriServices />} />
          <Route path="/botanicals" element={<Botanicals />} />
          <Route path="/uzima" element={<Uzima />} />
          <Route path="/shule" element={<Shule />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order" element={<Order />} />
          <Route path="/products" element={<Navigate to="/shop" replace />} />
          {/* Impact is off for now: pages/Impact.jsx is kept for when figures are verified */}
          <Route path="/impact" element={<Navigate to="/about" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ShopProvider>
  )
}
