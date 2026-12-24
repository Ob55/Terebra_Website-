import { useCallback, useEffect, useState } from 'react'
import { errorMessage, getOrder, retryPayment, shopConfigured } from './api.js'
import { WHATSAPP_URL } from '../data/site.js'

export const reasons = {
  insufficient_funds: 'There was not enough money in the M-Pesa account.',
  timeout: 'The prompt ran out of time, or the phone could not be reached.',
  wrong_pin: 'The M-Pesa PIN was not correct.',
}

export const copy = {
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

export const slowText = 'M-Pesa has not confirmed this payment yet. If you entered your PIN, do not pay again: this page updates as soon as M-Pesa answers. If no request reached your phone, message us and we will help.'

export const helpUrl = (order) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(order ? `Hello TereBra, I need help with order ${order.orderNo}.` : 'Hello TereBra, I need help with my order.')}`

/**
 * Follows one order's payment. `initial` is the shop's reply to placing the
 * order, when we have it. `view` is a key of `copy`.
 */
export function usePayment(key, initial = null) {
  const [order, setOrder] = useState(initial)
  const [view, setView] = useState(initial?.state || 'loading')
  const [problem, setProblem] = useState(initial?.error ? errorMessage(initial) : '')
  const [busy, setBusy] = useState(false)
  const [slow, setSlow] = useState(false) // no answer from M-Pesa after a minute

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
    if (initial) return
    if (key && shopConfigured) load()
    else setView('missing')
  }, [key, load, initial])

  // Follow the payment: every 1.5 seconds, easing off after two minutes.
  useEffect(() => {
    if (view !== 'waiting' && view !== 'offline') return
    const started = Date.now()
    let timer
    let live = true
    setSlow(false)
    const tick = async () => {
      await load()
      if (!live) return
      setSlow(Date.now() - started > 60000)
      timer = setTimeout(tick, Date.now() - started > 120000 ? 5000 : 1500)
    }
    timer = setTimeout(tick, 1500)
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

  return { order, view, slow: slow && view === 'waiting', problem, busy, retry, canRetry: ['cancelled', 'failed', 'unpaid'].includes(view) }
}
