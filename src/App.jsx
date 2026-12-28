import { Navigate, Routes, Route } from 'react-router-dom'
import useSeo from './hooks/useSeo.js'
import { ShopProvider } from './shop/ShopContext.jsx'
import Layout from './components/Layout.jsx'
import { pages } from './routes.jsx'

export default function App() {
  // Keeps <title>, description, canonical and OG tags in step with the route.
  useSeo()

  return (
    <ShopProvider>
      <Routes>
        <Route element={<Layout />}>
          {Object.entries(pages).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="/products" element={<Navigate to="/shop" replace />} />
          <Route path="/impact" element={<Navigate to="/about" replace />} />
        </Route>
      </Routes>
    </ShopProvider>
  )
}
