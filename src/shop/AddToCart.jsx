import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconCheck } from '../components/icons/Icons.jsx'
import QtyPicker from './QtyPicker.jsx'
import { MAX_QTY, kes, useShop } from './ShopContext.jsx'

export function Price({ price, className = '' }) {
  return (
    <p className={`text-base font-semibold tabular-nums text-ink ${className}`}>
      {kes(price)} <span className="text-sm font-normal text-body">/ 60 g</span>
    </p>
  )
}

/** Adds to the cart and remembers for a few seconds that it did. */
function useAdd(tea) {
  const { items, cart, add } = useShop()
  const [added, setAdded] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(0), 4000)
    return () => clearTimeout(t)
  }, [added])
  return {
    item: items[tea.slug],
    full: (cart[tea.slug] || 0) >= MAX_QTY,
    added: added > 0,
    addToCart: (qty) => {
      add(tea.slug, qty)
      setAdded(Date.now())
    },
  }
}

/** Compact button: beside a tea's name and price, or beside the quantity in the pop-up. */
export function AddButton({ tea, qty = 1, onAdd, wide = false }) {
  const { item, full, added, addToCart } = useAdd(tea)
  if (!item.inStock) return <span className="shrink-0 text-sm font-medium text-body">Out of stock</span>
  return (
    <div className="flex shrink-0 flex-col items-center">
      <button
        type="button"
        disabled={full}
        aria-label={full ? `${tea.name}: ${MAX_QTY} in cart, the most per order` : `Add ${tea.name} to cart`}
        onClick={() => {
          addToCart(qty)
          onAdd?.()
        }}
        className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-forest px-4 text-sm font-semibold text-forest transition-colors duration-micro ease-soft hover:bg-forest hover:text-white disabled:pointer-events-none disabled:opacity-45"
      >
        {added && <IconCheck width={15} height={15} className={wide ? '' : 'lg:hidden xl:block'} />}
        {full ? `Max ${MAX_QTY}` : added ? 'Added' : <span>Add<span className={wide ? '' : 'lg:hidden xl:inline'}> to cart</span></span>}
      </button>
      <span role="status" className="h-5 pt-1 text-xs">
        {added && (
          <Link to="/cart" className="font-semibold text-brand-800 underline underline-offset-2">
            View cart
          </Link>
        )}
      </span>
    </div>
  )
}

/** Price, then quantity with the button beside it, for the pack pop-up. */
export default function AddToCart({ tea }) {
  const { items } = useShop()
  const [qty, setQty] = useState(1)
  const item = items[tea.slug]
  return (
    <div>
      <Price price={item.price} />
      <div className="mt-3 flex items-start justify-between gap-2">
        {item.inStock && <QtyPicker qty={qty} onChange={setQty} label={tea.name} />}
        <AddButton tea={tea} qty={qty} onAdd={() => setQty(1)} wide />
      </div>
    </div>
  )
}
