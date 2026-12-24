import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import OrderSummary from '../shop/OrderSummary.jsx'
import QtyPicker from '../shop/QtyPicker.jsx'
import ShopNotice from '../shop/ShopNotice.jsx'
import { kes, useCatalogue } from '../shop/ShopContext.jsx'

export default function Cart() {
  const { status, isOpen, lines, total, setQty, canCheckout, refresh } = useCatalogue()
  if (!isOpen) return <ShopNotice status={status} onRetry={refresh} />

  if (!lines.length) {
    return (
      <Section>
        <SectionHeading eyebrow="Your cart" as="h1" title="Your cart is empty." intro="Seven teas, seven moments of the day. Find the one for yours." />
        <Button to="/shop" size="lg" className="mt-8">See the teas</Button>
      </Section>
    )
  }

  return (
    <Section>
      <SectionHeading eyebrow="Your cart" as="h1" title="Ready when you are." />
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map(({ tea, qty, price, available }) => (
            <li key={tea.slug} className="flex gap-4 py-6 sm:gap-6">
              <img src={`${tea.pack.base}-600.webp`} alt="" width="600" height="800" className="h-28 w-[84px] shrink-0 rounded-[4px] object-cover shadow-lift sm:h-32 sm:w-24" />
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="text-xl leading-tight">
                    {tea.name} <span className="font-sans text-sm font-medium text-soil">{tea.descriptor}</span>
                  </h2>
                  {available && <p className="font-semibold tabular-nums text-ink">{kes(price * qty)}</p>}
                </div>
                {available ? (
                  <p className="text-sm text-body">{kes(price)} per 60 g pack</p>
                ) : (
                  <p className="text-sm font-medium text-red-600">Not available right now. Remove it to continue.</p>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                  {available && <QtyPicker qty={qty} onChange={(n) => setQty(tea.slug, n)} label={tea.name} />}
                  <button
                    type="button"
                    onClick={() => setQty(tea.slug, 0)}
                    aria-label={`Remove ${tea.name} from cart`}
                    className="min-h-11 text-sm font-medium text-body underline underline-offset-2 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="lg:sticky lg:top-28">
          <OrderSummary
            lines={lines.filter((l) => l.available).map((l) => ({ name: `${l.tea.name} ${l.tea.descriptor}`, qty: l.qty, total: l.price * l.qty }))}
            total={total}
            totalLabel="Subtotal"
          >
            {canCheckout ? (
              <Button to="/checkout" size="lg" className="mt-6 w-full">Check out</Button>
            ) : (
              <Button type="button" size="lg" disabled className="mt-6 w-full opacity-45">Check out</Button>
            )}
            <p className="mt-4 text-center text-sm">
              <Link to="/shop" className="font-medium text-brand-800 underline underline-offset-2">Keep shopping</Link>
            </p>
          </OrderSummary>
        </div>
      </div>
      <HealthDisclaimer className="mt-12" />
    </Section>
  )
}
