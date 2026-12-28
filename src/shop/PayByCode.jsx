import { useState } from 'react'
import Button from '../components/Button.jsx'
import PaybillBox from './PaybillBox.jsx'

/** The way out when the M-Pesa request is not answered: pay to the Paybill, then enter the code. */
export default function PayByCode({ total, busy, onCode }) {
  const [error, setError] = useState('')
  function onSubmit(event) {
    event.preventDefault()
    const code = event.currentTarget.elements.mpesa_code.value.replace(/\s/g, '').toUpperCase()
    const valid = /^[A-Z0-9]{10}$/.test(code)
    setError(valid ? '' : 'Enter the 10-character code from your M-Pesa message.')
    if (valid) onCode(code)
  }
  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 max-w-xl text-left">
      <PaybillBox title="Pay with our Paybill instead" total={total} error={error} />
      <Button type="submit" disabled={busy} className="mt-4 w-full disabled:opacity-60">{busy ? 'One moment…' : 'Confirm payment'}</Button>
    </form>
  )
}
