import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import Field from '../components/Field.jsx'
import ConsentCheckbox from '../components/ConsentCheckbox.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import { ADDRESS } from '../data/site.js'
import PaymentDialog from '../shop/PaymentDialog.jsx'
import OrderSummary from '../shop/OrderSummary.jsx'
import ShopNotice from '../shop/ShopNotice.jsx'
import { errorMessage, placeOrder } from '../shop/api.js'
import { kes, useCatalogue } from '../shop/ShopContext.jsx'

const options = [
  { value: 'pickup', title: 'Pick up', note: `${ADDRESS.street}, ${ADDRESS.locality}` },
  { value: 'delivery', title: 'Delivery', note: 'We contact you to agree the fee and the time' },
]

export default function Checkout() {
  const { status, isOpen, ready, lines: cartLines, total: cartTotal, canCheckout, clear, refresh } = useCatalogue()
  const navigate = useNavigate()
  const [fulfilment, setFulfilment] = useState('pickup')
  const [errors, setErrors] = useState({})
  const [problem, setProblem] = useState('')
  // null, or { phone, lines, total } while the order is being placed, plus { key, data } once it is.
  // It keeps its own copy of the lines because the cart empties as soon as the order exists.
  const [payment, setPayment] = useState(null)
  const { lines, total } = payment || { lines: cartLines, total: cartTotal }
  // Sending the same details again reuses the key, so a lost reply cannot create a second order.
  const attempt = useRef({ body: '', key: '' })

  if (!payment && (!isOpen || !ready)) return <ShopNotice status={isOpen ? 'idle' : status} onRetry={refresh} />
  if (!payment && !canCheckout) {
    return (
      <Section>
        <SectionHeading
          eyebrow="Checkout"
          as="h1"
          title={lines.length ? 'Something in your cart has sold out.' : 'Your cart is empty.'}
        />
        <Button to={lines.length ? '/cart' : '/shop'} size="lg" className="mt-8">
          {lines.length ? 'Review your cart' : 'See the teas'}
        </Button>
      </Section>
    )
  }

  async function onSubmit(event) {
    event.preventDefault()
    if (payment) return
    const form = event.currentTarget
    const v = Object.fromEntries(new FormData(form).entries())
    const order = {
      name: v.name.trim(), phone: v.phone.trim(), email: v.email.trim(),
      fulfilment, address: (v.address || '').trim(), consent: v.consent === 'yes',
      items: lines.map((l) => ({ slug: l.tea.slug, qty: l.qty })),
    }

    const next = {}
    if (order.name.length < 2) next.name = 'Enter your name.'
    if (!/^(?:254|0)?[17]\d{8}$/.test(order.phone.replace(/\D/g, ''))) next.phone = 'Enter a Kenyan M-Pesa number, e.g. 0712 345 678.'
    if (order.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email)) next.email = 'Enter a valid email address.'
    if (fulfilment === 'delivery' && order.address.length < 5) next.address = 'Enter where we should deliver.'
    if (!order.consent) next.consent = 'Please confirm so we can process your order.'
    showErrors(form, next)
    if (Object.keys(next).length) return

    const body = JSON.stringify(order)
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() }
    const { key } = attempt.current

    const started = { phone: order.phone, email: order.email, lines, total }
    setPayment(started)
    try {
      const { ok, data } = await placeOrder({ key, ...order })
      if (ok) {
        // A reload now lands on the order's own page. The router is told only when the pop-up closes.
        window.history.replaceState(window.history.state, '', `/order?ref=${key}`)
        clear()
        setPayment({ ...started, key, data })
        return
      }
      if (data.fields) showErrors(form, data.fields)
      else setProblem(errorMessage(data))
      if (['out_of_stock', 'unavailable', 'closed'].includes(data.error)) refresh()
    } catch {
      setProblem('We could not reach the shop. Check your connection and press Pay again. You will not be charged twice.')
    }
    setPayment(null)
  }

  function showErrors(form, next) {
    setErrors(next)
    setProblem('')
    const first = Object.keys(next)[0]
    if (first) form.elements[first]?.focus()
  }

  return (
    <Section>
      <SectionHeading eyebrow="Checkout" as="h1" title="Where should your tea go?" />
      <form onSubmit={onSubmit} onInput={(e) => setErrors((x) => (x[e.target.name] ? { ...x, [e.target.name]: undefined } : x))} noValidate className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div className="flex max-w-2xl flex-col gap-6">
          <Field name="name" label="Full name" autoComplete="name" required maxLength={100} error={errors.name} />
          <div className="grid gap-6 sm:grid-cols-2">
            <Field type="tel" name="phone" label="M-Pesa phone number" placeholder="0712 345 678" autoComplete="tel" inputMode="tel" required error={errors.phone} />
            <Field type="email" name="email" label="Email for your receipt (optional)" placeholder="you@example.com" autoComplete="email" error={errors.email} />
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink">How would you like to get it?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {options.map((o) => (
                <label
                  key={o.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors duration-micro ${
                    fulfilment === o.value ? 'border-brand-700 bg-badge-bg/50' : 'border-line bg-surface hover:border-ink/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="fulfilment"
                    value={o.value}
                    checked={fulfilment === o.value}
                    onChange={() => setFulfilment(o.value)}
                    className="mt-1 h-4 w-4 accent-brand-700"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ink">{o.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-body">{o.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {fulfilment === 'delivery' && (
            <Field
              as="textarea"
              name="address"
              label="Delivery address"
              placeholder="Estate or street, building, town"
              autoComplete="street-address"
              required
              maxLength={300}
              error={errors.address}
            />
          )}

          <div>
            <ConsentCheckbox purpose="to process and deliver my order" />
            {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
          </div>
          <HealthDisclaimer />
        </div>

        <div className="lg:sticky lg:top-28">
          <OrderSummary
            lines={lines.map((l) => ({ name: `${l.tea.name} ${l.tea.descriptor}`, qty: l.qty, total: (l.price ?? 0) * l.qty }))}
            total={total}
            totalLabel="To pay now"
          >
            <div role="alert">
              {problem && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{problem}</p>}
            </div>
            <Button type="submit" size="lg" disabled={Boolean(payment)} className="mt-5 w-full disabled:opacity-60">
              {`Pay ${kes(total)} with M-Pesa`}
            </Button>
            <p className="mt-3 text-sm text-body">You will get a prompt on your phone. You enter your PIN there, never on this website.</p>
            <p className="mt-4 text-sm">
              <Link to="/cart" className="font-medium text-brand-800 underline underline-offset-2">Change your cart</Link>
            </p>
          </OrderSummary>
        </div>
      </form>
      {payment && (
        <PaymentDialog payment={payment} phone={payment.phone} email={payment.email} onClose={() => navigate(`/order?ref=${payment.key}`, { replace: true })} />
      )}
    </Section>
  )
}
