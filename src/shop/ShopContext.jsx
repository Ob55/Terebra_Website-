import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { shopItems } from '../data/uzima.js'

// The shop runs on its own: products and prices are in data/uzima.js and the cart is in the browser.
// The ERP is contacted only when an order is placed (api.js).
const ShopContext = createContext(null)
export const useShop = () => useContext(ShopContext)

export const MAX_QTY = 10
export const kes = (n) => `KES ${Number(n).toLocaleString('en-KE')}`

// sessionStorage, not localStorage: the privacy policy says the basket clears
// when the visitor's session ends.
const STORE = 'terebra-cart'

function readCart() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE)) || {}
    return Object.fromEntries(
      shopItems
        .filter((t) => t.onSale)
        .map((t) => [t.slug, Math.min(MAX_QTY, Math.floor(Number(saved[t.slug])))])
        .filter(([, qty]) => qty >= 1),
    )
  } catch {
    return {}
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState({}) // slug -> qty. Empty on the first render, to match the prerendered HTML.
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setCart(readCart())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      sessionStorage.setItem(STORE, JSON.stringify(cart))
    } catch {
      /* storage blocked: the cart still works until the page is closed */
    }
  }, [cart, ready])

  const setQty = useCallback((slug, qty) => {
    setCart((c) => {
      const next = { ...c }
      if (qty >= 1) next[slug] = Math.min(MAX_QTY, qty)
      else delete next[slug]
      return next
    })
  }, [])
  const add = useCallback((slug, qty = 1) => setCart((c) => ({ ...c, [slug]: Math.min(MAX_QTY, (c[slug] || 0) + qty) })), [])
  const clear = useCallback(() => setCart({}), [])

  const value = useMemo(() => {
    const lines = shopItems.filter((t) => cart[t.slug]).map((tea) => ({ tea, qty: cart[tea.slug], price: tea.price }))
    return {
      cart, lines, ready, setQty, add, clear,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    }
  }, [cart, ready, setQty, add, clear])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
