import { kes } from './ShopContext.jsx'

/** `lines`: [{ name, qty, total }] */
export default function OrderSummary({ lines, total, totalLabel = 'Total', note = 'Any delivery fee is agreed with you separately.', children }) {
  return (
    <div className="rounded-card border border-line bg-muted p-6 sm:p-7">
      <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-800">Order summary</h2>
      <ul className="mt-4 divide-y divide-line">
        {lines.map((l) => (
          <li key={l.name} className="flex justify-between gap-4 py-3 text-sm text-ink">
            <span>
              {l.name} <span className="text-body">× {l.qty}</span>
            </span>
            <span className="shrink-0 tabular-nums">{kes(l.total)}</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between gap-4 border-t border-line pt-4 text-lg font-semibold text-ink">
        <span>{totalLabel}</span>
        <span className="tabular-nums">{kes(total)}</span>
      </p>
      <p className="mt-2 text-sm text-body">{note}</p>
      {children}
    </div>
  )
}
