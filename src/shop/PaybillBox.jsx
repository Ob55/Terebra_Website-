import Field from '../components/Field.jsx'
import { PAYBILL } from '../data/site.js'
import { kes } from './ShopContext.jsx'

/** The M-Pesa code from the customer's message, e.g. TLO29802U5. */
export function CodeField({ name = 'mpesa_code', error }) {
  return (
    <Field
      name={name}
      label="M-Pesa code"
      placeholder="e.g. TLO29802U5"
      autoComplete="off"
      autoCapitalize="characters"
      spellCheck={false}
      required
      maxLength={14}
      style={{ textTransform: 'uppercase' }}
      error={error}
    />
  )
}

/** How to pay to the Paybill, then the code. */
export default function PaybillBox({ total, name, error }) {
  const steps = [
    ['On your phone', 'M-Pesa, then Lipa na M-Pesa, then Pay Bill'],
    ['Business number', PAYBILL],
    ['Account number', name.trim() || 'Your name'],
    ['Amount', kes(total)],
  ]
  return (
    <div className="rounded-card border border-line bg-muted p-5 sm:p-6">
      <h2 className="font-sans text-base font-semibold text-ink">Pay to our Paybill first</h2>
      <dl className="mt-4 divide-y divide-line">
        {steps.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-2.5 text-sm">
            <dt className="shrink-0 text-body">{k}</dt>
            <dd className="min-w-0 break-words text-right font-semibold tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-4 mt-4 text-sm leading-relaxed text-body">M-Pesa then sends you a message that starts with a 10-character code. Enter it here. Each code works once.</p>
      <CodeField error={error} />
    </div>
  )
}
