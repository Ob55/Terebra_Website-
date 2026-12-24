// Talks to the shop endpoints of the Terebra ERP, which owns prices, stock, orders and payments.
// Builds use the live ERP, which reports the shop closed until staff open it. VITE_SHOP_API_URL overrides
// that; `npm run dev` without it, or an empty value, means closed.
const LIVE = import.meta.env.PROD ? 'https://erp-system.terebra.africa' : ''
const BASE = (import.meta.env.VITE_SHOP_API_URL ?? LIVE).replace(/\/$/, '')

export const shopConfigured = Boolean(BASE)
export const enquiriesUrl = BASE && `${BASE}/api/shop/enquiries`

// The private test link (/shop?test=…) adds a KES 1 item for this browser tab's session.
const TEST_KEY = 'terebra-shop-test'
export function testCode() {
  try {
    const fromLink = new URLSearchParams(window.location.search).get('test')
    if (fromLink) sessionStorage.setItem(TEST_KEY, fromLink)
    return fromLink || sessionStorage.getItem(TEST_KEY) || ''
  } catch {
    return ''
  }
}

/** Resolves to { ok, status, data }. Only a network failure or timeout throws. */
async function call(path, body) {
  const res = await fetch(`${BASE}/api/shop/${path}`, {
    method: body ? 'POST' : 'GET',
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(30000),
  })
  return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) }
}

export const getCatalogue = () => call(testCode() ? `catalogue?test=${encodeURIComponent(testCode())}` : 'catalogue')
export const placeOrder = (order) => call('orders', testCode() ? { ...order, test: testCode() } : order)
export const getOrder = (key) => call(`orders/${encodeURIComponent(key)}`)
export const retryPayment = (key) => call(`orders/${encodeURIComponent(key)}/pay`, {})

const messages = {
  closed: 'The shop is closed at the moment. Your cart is still here.',
  unavailable: 'One of the teas in your cart is not on sale right now. Please check your cart.',
  too_large: 'M-Pesa allows at most KES 250,000 per payment. Please order fewer packs.',
  too_many_prompts: 'That number has had several payment prompts already. Please wait 10 minutes and try again.',
  prompt_failed: 'We could not send the M-Pesa prompt. Please try again in a moment.',
  wait: 'A prompt was sent just now. Please wait a moment before trying again.',
}

export const errorMessage = (data) =>
  data?.error === 'out_of_stock'
    ? `Sorry, there are not enough packs of ${data.item || 'one of your teas'} left. Please change your cart.`
    : messages[data?.error] || 'Something went wrong and your order was not placed. Please try again.'
