import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SEO from '../components/SEO'
import { useCart } from '../shop/cart'
import { useOrderStatus } from '../shop/useOrderStatus'
import { createOrder, retryPayment, submitMpesaCode } from '../shop/api'
import { teas } from '../data/teas'

export default function Checkout() {
  const { key } = useParams()

  if (key && key !== 'new') {
    return <OrderStatus orderKey={key} />
  }

  return <CheckoutForm />
}

function CheckoutForm() {
  const { items, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', email: '', fulfilment: 'pickup', address: '', consent: false })
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [codeMode, setCodeMode] = useState(false)
  const [mpesaCode, setMpesaCode] = useState('')

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm({ ...form, [key]: val })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name is required'
    if (!form.phone.trim() || !/^(\+?254|0)7\d{8}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid Kenyan mobile number'
    if (form.fulfilment === 'delivery' && (!form.address.trim() || form.address.trim().length < 5)) errs.address = 'Delivery address is required'
    if (!form.consent) errs.consent = 'You must agree to proceed'
    if (items.length === 0) errs.items = 'Your cart is empty'
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setStatus('sending')

    const orderKey = crypto.randomUUID()
    try {
      const body = {
        key: orderKey,
        name: form.name.trim(),
        phone: form.phone.replace(/\s/g, ''),
        fulfilment: form.fulfilment,
        consent: true,
        items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
      }
      if (form.email.trim()) body.email = form.email.trim()
      if (form.fulfilment === 'delivery') body.address = form.address.trim()
      if (codeMode && mpesaCode.trim()) body.mpesa_code = mpesaCode.trim()

      await createOrder(body)
      clearCart()
      navigate(`/checkout/${orderKey}`)
    } catch (err) {
      setStatus('error')
      if (err.fields) setErrors(err.fields)
    }
  }

  if (items.length === 0 && status !== 'sending') {
    return (
      <section className="wrap text-center" style={{ paddingTop: '120px' }}>
        <SEO title="Checkout" path="/checkout/new" />
        <h2>Your cart is empty</h2>
        <p style={{ color: 'var(--grey)', marginTop: '12px' }}>Add some items from the shop to get started.</p>
      </section>
    )
  }

  return (
    <>
      <SEO title="Checkout" path="/checkout/new" />
      <section className="wrap">
        <h1>Checkout</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '48px', marginTop: '32px' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name *</label>
              <input type="text" value={form.name} onChange={set('name')} />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div className="form-group">
              <label>Phone (M-Pesa) *</label>
              <input type="tel" value={form.phone} onChange={set('phone')} placeholder="0712 345 678" />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>
            <div className="form-group">
              <label>Email (optional, for receipt)</label>
              <input type="email" value={form.email} onChange={set('email')} />
            </div>
            <div className="form-group">
              <label>Fulfilment</label>
              <select value={form.fulfilment} onChange={set('fulfilment')}>
                <option value="pickup">Pickup</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>
            {form.fulfilment === 'delivery' && (
              <div className="form-group">
                <label>Delivery address *</label>
                <textarea value={form.address} onChange={set('address')} rows={2} />
                {errors.address && <p className="form-error">{errors.address}</p>}
              </div>
            )}

            <div style={{ margin: '20px 0' }}>
              <label style={{ display: 'flex', alignItems: 'start', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input
                  type="checkbox"
                  checked={codeMode}
                  onChange={() => setCodeMode(!codeMode)}
                  style={{ marginTop: '3px' }}
                />
                I already paid via Paybill (enter M-Pesa code)
              </label>
              {codeMode && (
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <input type="text" value={mpesaCode} onChange={(e) => setMpesaCode(e.target.value)} placeholder="e.g. SJK1234567" maxLength={10} />
                </div>
              )}
            </div>

            <label style={{ display: 'flex', alignItems: 'start', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '20px' }}>
              <input type="checkbox" checked={form.consent} onChange={set('consent')} style={{ marginTop: '3px' }} />
              I agree to the terms of service and consent to processing my data for this order. *
            </label>
            {errors.consent && <p className="form-error">{errors.consent}</p>}

            <button type="submit" className="btn btn-green" disabled={status === 'sending'}>
              {status === 'sending' ? 'Processing...' : codeMode ? 'Submit order with code' : 'Pay with M-Pesa'}
            </button>
            {status === 'error' && !Object.keys(errors).length && (
              <p className="form-error" style={{ marginTop: '12px' }}>Order failed. Please try again.</p>
            )}
          </form>

          <div>
            <div className="card">
              <h3>Order summary</h3>
              {items.map((item) => {
                const tea = teas.find((t) => t.slug === item.slug)
                return (
                  <div key={item.slug} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--grey-line)' }}>
                    <span>{tea?.name ?? item.slug} &times; {item.qty}</span>
                    <strong>KES {((tea?.price ?? 0) * item.qty).toLocaleString()}</strong>
                  </div>
                )
              })}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0 0', fontWeight: 600 }}>
                <span>Total</span>
                <span style={{ color: 'var(--green)', fontSize: '1.2rem' }}>
                  KES {items.reduce((sum, i) => sum + (teas.find((t) => t.slug === i.slug)?.price ?? 0) * i.qty, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function OrderStatus({ orderKey }) {
  const { order, error } = useOrderStatus(orderKey)
  const [codeInput, setCodeInput] = useState('')
  const [retrying, setRetrying] = useState(false)

  async function handleRetry() {
    setRetrying(true)
    try { await retryPayment(orderKey) } catch {}
    setRetrying(false)
  }

  async function handleCodeSubmit(e) {
    e.preventDefault()
    if (!codeInput.trim()) return
    setRetrying(true)
    try { await submitMpesaCode(orderKey, codeInput.trim()) } catch {}
    setRetrying(false)
  }

  if (error) {
    return (
      <section className="wrap text-center" style={{ paddingTop: '120px' }}>
        <SEO title="Order" path={`/checkout/${orderKey}`} />
        <h2>Order not found</h2>
        <p style={{ color: 'var(--grey)', marginTop: '12px' }}>We could not find this order. Please check the link or contact us.</p>
      </section>
    )
  }

  if (!order) {
    return (
      <section className="wrap text-center" style={{ paddingTop: '120px' }}>
        <SEO title="Order" path={`/checkout/${orderKey}`} />
        <p style={{ color: 'var(--grey)' }}>Loading order status...</p>
      </section>
    )
  }

  const stateMessages = {
    paid: { label: 'Paid', color: 'var(--green)', icon: '✓' },
    waiting: { label: 'Waiting for M-Pesa', color: 'var(--gold)', icon: '⏳' },
    checking: { label: 'Checking payment', color: 'var(--gold)', icon: '⏳' },
    unpaid: { label: 'Unpaid', color: 'var(--soil)', icon: '!' },
    failed: { label: 'Payment failed', color: '#c0392b', icon: '✗' },
    expired: { label: 'Expired', color: 'var(--grey)', icon: '✗' },
    cancelled: { label: 'Cancelled', color: 'var(--grey)', icon: '✗' },
    code_rejected: { label: 'Code rejected', color: '#c0392b', icon: '✗' },
    code_not_found: { label: 'Code not found', color: '#c0392b', icon: '✗' },
  }

  const st = stateMessages[order.state] || { label: order.state, color: 'var(--grey)', icon: '?' }

  return (
    <section className="wrap" style={{ paddingTop: '40px' }}>
      <SEO title={`Order ${order.orderNo}`} path={`/checkout/${orderKey}`} />
      <div style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div className="card text-center" style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '3rem', color: st.color }}>{st.icon}</div>
          <h2 style={{ color: st.color, marginTop: '8px' }}>{st.label}</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--grey)', marginTop: '4px' }}>Order {order.orderNo}</p>
          {order.receipt && <p style={{ marginTop: '8px' }}>M-Pesa receipt: <strong>{order.receipt}</strong></p>}
          {order.reason && <p style={{ marginTop: '8px', color: '#c0392b' }}>Reason: {order.reason}</p>}
        </div>

        <div className="card">
          <h3>Items</h3>
          {order.items?.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--grey-line)' }}>
              <span>{item.name} &times; {item.qty}</span>
              <strong>KES {item.total.toLocaleString()}</strong>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0 0', fontWeight: 600 }}>
            <span>Total</span>
            <span style={{ color: 'var(--green)', fontSize: '1.2rem' }}>KES {order.total?.toLocaleString()}</span>
          </div>
        </div>

        {(order.state === 'failed' || order.state === 'unpaid') && (
          <div className="card" style={{ marginTop: '24px' }}>
            <h3>Try again</h3>
            <button className="btn btn-green" style={{ marginTop: '12px' }} onClick={handleRetry} disabled={retrying}>
              {retrying ? 'Sending...' : 'Send M-Pesa prompt again'}
            </button>
            <form onSubmit={handleCodeSubmit} style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
              <input type="text" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="M-Pesa code" maxLength={10} style={{ flex: 1, padding: '10px 14px', border: '1px solid var(--grey-line)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-body)' }} />
              <button type="submit" className="btn btn-outline btn-sm" disabled={retrying}>Submit code</button>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
