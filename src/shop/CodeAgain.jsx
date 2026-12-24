import Button from '../components/Button.jsx'
import { CodeField } from './PaybillBox.jsx'

/** Another try at the M-Pesa code, when we could not find the first one. */
export default function CodeAgain({ busy, onCode }) {
  return (
    <form
      className="mt-6 max-w-sm space-y-4 text-left"
      onSubmit={(e) => {
        e.preventDefault()
        onCode(new FormData(e.currentTarget).get('new_code').replace(/\s/g, '').toUpperCase())
      }}
    >
      {/* Its own name: the checkout form behind the pop-up still has its first code box. */}
      <CodeField name="new_code" />
      <Button type="submit" disabled={busy} className="disabled:opacity-60">{busy ? 'Checking…' : 'Confirm payment'}</Button>
    </form>
  )
}
