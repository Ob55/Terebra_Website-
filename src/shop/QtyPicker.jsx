import { MAX_QTY } from './ShopContext.jsx'

const button =
  'grid h-11 w-11 place-items-center rounded-full text-lg leading-none text-ink transition-colors duration-micro hover:bg-muted disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent'

export default function QtyPicker({ qty, onChange, label }) {
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full bg-surface ring-1 ring-line">
      <button type="button" className={button} disabled={qty <= 1} onClick={() => onChange(qty - 1)} aria-label="One pack fewer">
        <span aria-hidden="true">−</span>
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums text-ink" aria-live="polite">{qty}</span>
      <button type="button" className={button} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)} aria-label="One pack more">
        <span aria-hidden="true">+</span>
      </button>
    </div>
  )
}
