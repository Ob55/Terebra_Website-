import { site } from '../data/site'

const BASE = site.erpUrl

async function request(path, opts = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 5000)
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...opts.headers },
      signal: controller.signal,
      ...opts,
    })
    const data = await res.json()
    if (!res.ok) throw { status: res.status, ...data }
    return data
  } finally {
    clearTimeout(timer)
  }
}

export async function getCatalogue() {
  return request('/api/shop/catalogue')
}

export async function submitEnquiry(body) {
  return request('/api/shop/enquiries', { method: 'POST', body: JSON.stringify(body) })
}

export async function createOrder(body) {
  return request('/api/shop/orders', { method: 'POST', body: JSON.stringify(body) })
}

export async function getOrderStatus(key) {
  return request(`/api/shop/orders/${key}`)
}

export async function retryPayment(key) {
  return request(`/api/shop/orders/${key}/pay`, { method: 'POST' })
}

export async function submitMpesaCode(key, mpesa_code) {
  return request(`/api/shop/orders/${key}/code`, { method: 'POST', body: JSON.stringify({ mpesa_code }) })
}
