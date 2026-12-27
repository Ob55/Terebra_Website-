import { Navigate, Routes, Route } from 'react-router-dom'
import useSeo from './hooks/useSeo.js'
import { ShopProvider } from './shop/ShopContext.jsx'
import Layout from './components/Layout.jsx'
import { pages } from './routes.jsx'

// The consultation page has its own short footer, so it sits outside the shared layout.
const { '/consultation': Consultation, ...withLayout } = pages

export default function App() {
  // Keeps <title>, description, canonical and OG tags in step with the route.
  useSeo()

  return (
    <ShopProvider>
      <Routes>
        <Route path="/consultation" element={<Consultation />} />
        <Route element={<Layout />}>
          {Object.entries(withLayout).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="/products" element={<Navigate to="/shop" replace />} />
          <Route path="/impact" element={<Navigate to="/about" replace />} />
        </Route>
      </Routes>
    </ShopProvider>
  )
}
