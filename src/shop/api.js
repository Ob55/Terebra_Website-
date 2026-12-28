// Sends orders to the Terebra ERP, which takes the M-Pesa payment and keeps the history. Nothing here
// runs until a customer pays. Builds use the live ERP; VITE_SHOP_API_URL overrides it.
const LIVE = import.meta.env.PROD ? 'https://erp-system.terebra.africa' : ''
const BASE = (import.meta.env.VITE_SHOP_API_URL ?? LIVE).replace(/\/$/, '')

export const shopConfigured = Boolean(BASE)
export const enquiriesUrl = BASE && `${BASE}/api/shop/enquiries`

/** Resolves to { ok, status, data }. Only a network failure or timeout throws. */
async function call(path, body) {
  if (!BASE) return { ok: false, status: 503, data: { error: 'not_connected' } }
  const res = await fetch(`${BASE}/api/shop/${path}`, {
    method: body ? 'POST' : 'GET',
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(30000),
  })
  return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) }
}

export const placeOrder = (order) => call('orders', order)
export const getOrder = (key) => call(`orders/${encodeURIComponent(key)}`)
export const retryPayment = (key) => call(`orders/${encodeURIComponent(key)}/pay`, {})

export const sendCode = (key, code) => call(`orders/${encodeURIComponent(key)}/code`, { mpesa_code: code })

const messages = {
  not_connected: 'This is a test copy of the website. It is not connected to the shop, so nothing was ordered or charged.',
  closed: 'The shop is closed at the moment. Your cart is still here.',
  unavailable: 'One of the teas in your cart is not on sale right now. Please check your cart.',
  too_large: 'M-Pesa allows at most KES 250,000 per payment. Please order fewer packs.',
  too_many_prompts: 'That number has had several payment prompts already. Please wait 10 minutes and try again.',
  prompt_failed: 'We could not send the M-Pesa prompt. Please try again in a moment.',
  code_used: 'This M-Pesa code has already been used. Check the code in your M-Pesa message.',
  bad_code: 'Enter the 10-character code from your M-Pesa message.',
  too_many_codes: 'We have had several codes from this number today. Please message us and we will help.',
  checking: 'We are still checking the first code you sent.',
  paid: 'This order is already paid. You do not need to pay again.',
  expired: 'This order has expired. If you have already paid, your money is safe. Message us with your M-Pesa code.',
  wait: 'A prompt was sent just now. Please wait a moment before trying again.',
}

export const errorMessage = (data) =>
  data?.error === 'out_of_stock'
    ? `Sorry, there are not enough packs of ${data.item || 'one of your teas'} left. Please change your cart.`
    : messages[data?.error] || 'Something went wrong and your order was not placed. Please try again.'
