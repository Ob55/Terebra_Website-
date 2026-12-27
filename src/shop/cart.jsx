import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const CartContext = createContext(null)

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('terebra_cart')) || []
  } catch { return [] }
}

function saveCart(items) {
  localStorage.setItem('terebra_cart', JSON.stringify(items))
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => { saveCart(items) }, [items])

  const addItem = useCallback((slug, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug)
      if (existing) {
        return prev.map((i) => i.slug === slug ? { ...i, qty: Math.min(i.qty + qty, 10) } : i)
      }
      return [...prev, { slug, qty: Math.min(qty, 10) }]
    })
  }, [])

  const updateQty = useCallback((slug, qty) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== slug))
    } else {
      setItems((prev) => prev.map((i) => i.slug === slug ? { ...i, qty: Math.min(qty, 10) } : i))
    }
  }, [])

  const removeItem = useCallback((slug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const count = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, count }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
