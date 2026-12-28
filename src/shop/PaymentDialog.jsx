import { useEffect, useRef } from 'react'
import Button from '../components/Button.jsx'
import { IconCheck } from '../components/icons/Icons.jsx'
import { kes } from './ShopContext.jsx'
import CodeAgain from './CodeAgain.jsx'
import PayByCode from './PayByCode.jsx'
import { copy, helpUrl, reasons, usePayment } from './usePayment.js'

const promptSteps = ['Send the request to your phone', 'Enter your M-Pesa PIN', 'Payment confirmed']
const codeSteps = ['Send us your M-Pesa code', 'We check the payment', 'Payment confirmed']

/** `current` is the step in progress; everything before it is done. */
function Steps({ current, stopped, code }) {
  const steps = code ? codeSteps : promptSteps
  return (
    <ol className="mt-7 space-y-4 text-left">
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={label} aria-current={active ? 'step' : undefined} className="flex items-center gap-3 text-sm">
            <span
              aria-hidden="true"
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                done ? 'bg-forest text-white' : active && stopped ? 'bg-red-50 text-red-600 ring-1 ring-red-600/30' : 'bg-muted text-body ring-1 ring-line'
              }`}
            >
              {done ? <IconCheck width={15} height={15} />
                : active && stopped ? '!'
                : active ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand-700 motion-reduce:animate-none" />
                : i + 1}
            </span>
            <span className={done || active ? 'font-medium text-ink' : 'text-body'}>
              {label}
              {done && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Panel({ eyebrow, title, intro, children }) {
  return (
    <>
      <div role="status">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl leading-tight">{title}</h2>
        <p className="mt-3 text-base leading-relaxed text-body">{intro}</p>
      </div>
      {children}
    </>
  )
}

function Live({ payment, phone, email, onClose }) {
  const { order, view, late, offerCode, problem, busy, retry, enterCode, askCode, canRetry } = usePayment(payment.key, payment.data)
  const paid = view === 'paid'
  const sending = busy && canRetry
  const byCode = Boolean(payment.code) || view === 'checking' || askCode
  const intro = sending ? 'Sending a new request to your phone.'
    : late ? copy.late.intro
    : view === 'waiting' ? `We sent a request for ${kes(order.total)} to ${phone}. Enter your M-Pesa PIN on your phone to pay.`
    : view === 'checking' ? `We are looking for your payment among our Paybill payments. ${email ? `You can close this and we will email your receipt to ${email} as soon as it is confirmed.` : `Keep this page open, or message us with your order number. We will contact you on ${phone}.`}`
    : paid && email ? `We are sending your receipt to ${email}, and will contact you on ${phone} about pick-up or delivery.`
    : copy[view].intro
  return (
    <Panel eyebrow={order ? `Order ${order.orderNo}` : 'Your order'} title={sending ? 'One moment…' : copy[late ? 'late' : view].title} intro={intro}>
      {view === 'failed' && !sending && reasons[order?.reason] && <p className="mt-3 text-sm font-medium text-ink">{reasons[order.reason]}</p>}
      {!late && <Steps code={byCode} current={paid ? 3 : sending || view === 'unpaid' ? 0 : 1} stopped={!sending && (canRetry || view === 'expired' || askCode)} />}
      {offerCode && !sending && <PayByCode total={order.total} busy={busy} onCode={enterCode} />}
      {askCode && <CodeAgain busy={busy} onCode={enterCode} />}
      {paid && order.receipt && (
        <p className="mt-6 rounded-card bg-badge-bg px-5 py-4 text-base text-ink">
          {kes(order.total)} paid. M-Pesa receipt <strong className="font-semibold tracking-wide">{order.receipt}</strong>
        </p>
      )}
      <div role="alert">{problem && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{problem}</p>}</div>
      <div className="mt-7 flex flex-wrap gap-3">
        {canRetry && (
          <Button type="button" onClick={retry} disabled={busy} className="disabled:opacity-60">
            {busy ? 'Sending…' : view === 'unpaid' ? 'Send the prompt' : 'Try again'}
          </Button>
        )}
        <Button type="button" variant={paid ? 'primary' : 'outline'} onClick={onClose}>{paid ? 'Done' : 'Close'}</Button>
        {!paid && <Button href={helpUrl(order)} variant="outline">Get help</Button>}
      </div>
    </Panel>
  )
}

/**
 * The payment, step by step, over the checkout page.
 * `payment`: {} while the order is being placed, then { key, data }.
 */
export default function PaymentDialog({ payment, phone, email, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label="M-Pesa payment"
      onCancel={(e) => {
        e.preventDefault()
        if (payment.key) onClose() // nothing to close to until the order exists
      }}
      className="pack-dialog max-h-[94dvh] w-[min(94vw,28rem)] overflow-y-auto rounded-card bg-surface p-6 shadow-pop backdrop:bg-forest/85 backdrop:backdrop-blur-sm sm:p-8"
    >
      {payment.key ? (
        <Live key={payment.key} payment={payment} phone={phone} email={email} onClose={onClose} />
      ) : (
        <Panel eyebrow="M-Pesa payment" title="One moment…" intro={payment.code ? 'We are placing your order with your M-Pesa code.' : 'We are placing your order and sending the request to your phone.'}>
          <Steps current={0} code={Boolean(payment.code)} />
        </Panel>
      )}
    </dialog>
  )
}
