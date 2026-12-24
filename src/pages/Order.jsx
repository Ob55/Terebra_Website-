import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import { WHATSAPP_URL } from '../data/site.js'
import OrderSummary from '../shop/OrderSummary.jsx'
import { errorMessage, getOrder, retryPayment, shopConfigured } from '../shop/api.js'

const reasons = {
  insufficient_funds: 'There was not enough money in the M-Pesa account.',
  timeout: 'The prompt ran out of time, or the phone could not be reached.',
  wrong_pin: 'The M-Pesa PIN was not correct.',
}

const copy = {
  loading: { title: 'One moment…', intro: 'Finding your order.' },
  missing: { title: 'We could not find that order.', intro: 'Check that you opened the full link, or message us and we will look it up.' },
  offline: { title: 'We cannot reach the shop right now.', intro: 'We keep checking. If you have already paid, your payment is safe.' },
  waiting: { title: 'Check your phone.', intro: 'Enter your M-Pesa PIN on the prompt to pay. This page updates by itself, so keep it open.' },
  paid: { title: 'Thank you. Your order is paid.', intro: 'We will contact you on the phone number you gave us to arrange pick-up or delivery.' },
  cancelled: { title: 'The payment was cancelled.', intro: 'Nothing was charged. Your order is held for a short while if you want to try again.' },
  failed: { title: 'The payment did not go through.', intro: 'Nothing was charged. Your order is held for a short while if you want to try again.' },
  unpaid: { title: 'Your order is waiting for payment.', intro: 'The M-Pesa prompt has not been sent yet.' },
  expired: { title: 'This order has expired.', intro: 'It was not paid in time, so we released the packs. You are welcome to order again.' },
}

export default function Order() {
  const [params] = useSearchParams()
  const key = params.get('ref')
  const [order, setOrder] = useState(null)
  const [view, setView] = useState('loading') // a key of `copy`
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const { status, ok, data } = await getOrder(key)
      if (ok) {
        setOrder(data)
        setView(data.state)
      } else {
        setView(status === 404 ? 'missing' : 'offline')
      }
    } catch {
      setView('offline')
    }
  }, [key])

  useEffect(() => {
    if (key && shopConfigured) load()
    else setView('missing')
  }, [key, load])

  // Follow the payment: every 3 seconds, easing off after two minutes.
  useEffect(() => {
    if (view !== 'waiting' && view !== 'offline') return
    const started = Date.now()
    let timer
    let live = true
    const tick = async () => {
      await load()
      if (live) timer = setTimeout(tick, Date.now() - started > 120000 ? 10000 : 3000)
    }
    timer = setTimeout(tick, 3000)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [view, load])

  async function retry() {
    setBusy(true)
    setProblem('')
    try {
      const { ok, data } = await retryPayment(key)
      if (ok) {
        setOrder(data)
        setView(data.state)
      }
      if (data.error) setProblem(errorMessage(data))
    } catch {
      setProblem('We could not reach the shop. Please try again.')
    }
    setBusy(false)
  }

  const { title, intro } = copy[view] || copy.offline
  const canRetry = ['cancelled', 'failed', 'unpaid'].includes(view)
  const help = `${WHATSAPP_URL}?text=${encodeURIComponent(order ? `Hello TereBra, I need help with order ${order.orderNo}.` : 'Hello TereBra, I need help with my order.')}`

  return (
    <Section>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div>
          <div role="status">
            <SectionHeading layout="stack" eyebrow={order ? `Order ${order.orderNo}` : 'Your order'} as="h1" title={title} intro={intro} />
          </div>
          {view === 'waiting' && (
            <span aria-hidden="true" className="mt-8 block h-9 w-9 animate-spin rounded-full border-[3px] border-line border-t-brand-700 motion-reduce:hidden" />
          )}
          {view === 'failed' && reasons[order?.reason] && <p className="mt-5 text-base font-medium text-ink">{reasons[order.reason]}</p>}
          {view === 'paid' && order?.receipt && (
            <p className="mt-6 inline-block rounded-card bg-badge-bg px-5 py-4 text-base text-ink">
              M-Pesa receipt <strong className="font-semibold tracking-wide">{order.receipt}</strong>
            </p>
          )}
          <div role="alert">
            {problem && <p className="mt-6 max-w-xl rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{problem}</p>}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {canRetry && (
              <Button type="button" size="lg" onClick={retry} disabled={busy} className="disabled:opacity-60">
                {busy ? 'Sending the prompt…' : view === 'unpaid' ? 'Send the prompt' : 'Try again'}
              </Button>
            )}
            {['expired', 'paid', 'missing'].includes(view) && <Button to="/shop" size="lg">Back to the shop</Button>}
            {view !== 'loading' && <Button href={help} variant="outline" size="lg">Get help on WhatsApp</Button>}
          </div>
        </div>
        {order && (
          <OrderSummary
            lines={order.items}
            total={order.total}
            totalLabel={view === 'paid' ? 'Paid' : 'Total'}
          />
        )}
      </div>
    </Section>
  )
}
