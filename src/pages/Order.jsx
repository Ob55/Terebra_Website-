import { useSearchParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import ThankYou from '../shop/ThankYou.jsx'
import CodeAgain from '../shop/CodeAgain.jsx'
import PayByCode from '../shop/PayByCode.jsx'
import OrderSummary from '../shop/OrderSummary.jsx'
import { copy, helpUrl, reasons, usePayment } from '../shop/usePayment.js'

/** An order's private link. Checkout shows the same progress in a pop-up. */
export default function Order() {
  const [params] = useSearchParams()
  const { order, view, late, offerCode, problem, busy, retry, enterCode, askCode, canRetry } = usePayment(params.get('ref'))
  const { title, intro } = copy[late ? 'late' : view] || copy.offline

  if (view === 'paid') return <ThankYou order={order} help={helpUrl(order)} />

  return (
    <Section>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div>
          <div role="status">
            <SectionHeading layout="stack" eyebrow={order ? `Order ${order.orderNo}` : 'Your order'} as="h1" title={title} intro={intro} />
          </div>
          {['waiting', 'checking'].includes(view) && !late && (
            <span aria-hidden="true" className="mt-8 block h-9 w-9 animate-spin rounded-full border-[3px] border-line border-t-brand-700 motion-reduce:hidden" />
          )}
          {view === 'failed' && reasons[order?.reason] && <p className="mt-5 text-base font-medium text-ink">{reasons[order.reason]}</p>}
          {askCode && <CodeAgain busy={busy} onCode={enterCode} />}
          {offerCode && order && <PayByCode total={order.total} busy={busy} onCode={enterCode} />}
          <div role="alert">
            {problem && <p className="mt-6 max-w-xl rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{problem}</p>}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {canRetry && (
              <Button type="button" size="lg" onClick={retry} disabled={busy} className="disabled:opacity-60">
                {busy ? 'Sending the prompt…' : view === 'unpaid' ? 'Send the prompt' : 'Try again'}
              </Button>
            )}
            {['expired', 'missing'].includes(view) && <Button to="/shop" size="lg">Back to the shop</Button>}
            {view !== 'loading' && <Button href={helpUrl(order)} variant="outline" size="lg">Get help on WhatsApp</Button>}
          </div>
        </div>
        {order && (
          <OrderSummary
            lines={order.items}
            total={order.total}
            totalLabel="Total"
          />
        )}
      </div>
    </Section>
  )
}
