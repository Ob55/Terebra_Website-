import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { testItem, uzimaTeas } from '../data/uzima.js'
import { getCatalogue, shopConfigured } from './api.js'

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
      [...uzimaTeas, testItem]
        .map((t) => [t.slug, Math.min(MAX_QTY, Math.floor(Number(saved[t.slug])))])
        .filter(([, qty]) => qty >= 1),
    )
  } catch {
    return {}
  }
}

// What is on sale before the ERP answers, so the shop never waits for it (or goes blank if it is
// unreachable). The ERP's answer replaces this, and it always sets the price and checks stock on the order.
const START = shopConfigured ? { test: { slug: 'test', price: 1, inStock: true } } : {}

export function ShopProvider({ children }) {
  // 'idle' | 'open' | 'closed' | 'error'. The first render always has an empty cart,
  // so it matches the prerendered HTML.
  const [status, setStatus] = useState(shopConfigured ? 'open' : 'idle')
  const [items, setItems] = useState(START) // slug -> { price, inStock }
  const [cart, setCart] = useState({}) // slug -> qty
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

  const refresh = useCallback(async () => {
    if (!shopConfigured) return setStatus('closed')
    try {
      const { ok, data } = await getCatalogue()
      if (!ok) throw new Error('catalogue')
      setItems(Object.fromEntries(data.items.map((i) => [i.slug, i])))
      setStatus(data.open ? 'open' : 'closed')
    } catch {
      setStatus((s) => (s === 'open' ? s : 'error')) // keep what we already know
    }
  }, [])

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
    const teas = items.test ? [testItem, ...uzimaTeas] : uzimaTeas
    const lines = teas
      .filter((t) => cart[t.slug])
      .map((tea) => {
        const item = items[tea.slug]
        return { tea, qty: cart[tea.slug], price: item?.price ?? null, available: Boolean(item?.inStock) }
      })
    return {
      status, items, teas, cart, lines, ready, refresh, setQty, add, clear,
      isOpen: status === 'open',
      teasOnSale: status === 'open' && uzimaTeas.some((t) => items[t.slug]),
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * (l.price ?? 0), 0),
      canCheckout: lines.length > 0 && lines.every((l) => l.available),
    }
  }, [status, items, cart, ready, refresh, setQty, add, clear])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

/** For shop pages: load prices and stock when the page opens. */
export function useCatalogue() {
  const shop = useShop()
  const { refresh } = shop
  useEffect(() => {
    refresh()
  }, [refresh])
  return shop
}
