import { useCallback, useEffect, useState } from 'react'
import { errorMessage, getOrder, retryPayment, sendCode, shopConfigured } from './api.js'
import { WHATSAPP_URL } from '../data/site.js'

// How long to wait for the PIN before offering the Paybill and code.
const LATE_MS = 30000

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
  late: { title: 'Did the request not work?', intro: 'You can pay with our Paybill below and enter the M-Pesa code. If you already entered your PIN, do not pay again. Enter the code from that M-Pesa message instead.' },
  paid: { title: 'Thank you. Your order is paid.', intro: 'We will contact you on the phone number you gave us to arrange pick-up or delivery.' },
  checking: { title: 'We are checking your payment.', intro: 'We are looking for your M-Pesa code among our Paybill payments. This page updates by itself. You can also close it, and we will email your receipt as soon as the payment is confirmed.' },
  code_not_found: { title: 'Please check your code.', intro: 'We have not received a payment with this code. Compare it with your M-Pesa message and enter it again. If it is correct, keep this page open because we are still looking.' },
  code_rejected: { title: 'We could not find that payment.', intro: 'Please check the code in your M-Pesa message and enter it again. If you have paid, your money is safe.' },
  cancelled: { title: 'The payment was cancelled.', intro: 'Nothing was charged. Your order is held for a short while if you want to try again.' },
  failed: { title: 'The payment did not go through.', intro: 'Nothing was charged. Your order is held for a short while if you want to try again.' },
  unpaid: { title: 'Your order is waiting for payment.', intro: 'The M-Pesa prompt has not been sent yet.' },
  expired: { title: 'This order has expired.', intro: 'It was not paid in time, so we released the packs. You are welcome to order again.' },
}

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
  const [slow, setSlow] = useState(false) // the request has not been answered in time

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
    if (!['waiting', 'checking', 'code_not_found', 'offline'].includes(view)) return
    const started = Date.now()
    let timer
    let live = true
    setSlow(false)
    const tick = async () => {
      await load()
      if (!live) return
      setSlow(Date.now() - started > LATE_MS)
      timer = setTimeout(tick, Date.now() - started > 120000 ? 5000 : view === 'waiting' ? 1500 : 2500)
    }
    timer = setTimeout(tick, 1500)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [view, load])

  const retry = () => send(() => retryPayment(key))
  const enterCode = (code) => send(() => sendCode(key, code))

  async function send(request) {
    setBusy(true)
    setProblem('')
    try {
      const { ok, data } = await request()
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

  const late = slow && view === 'waiting'
  const canRetry = ['cancelled', 'failed', 'unpaid'].includes(view)
  return { order, view, late, offerCode: late || canRetry, problem, busy, retry, enterCode, askCode: ['code_rejected', 'code_not_found'].includes(view), canRetry }
}
