import Field from './Field.jsx'
import Button from './Button.jsx'
import ConsentCheckbox from './ConsentCheckbox.jsx'
import { Honeypot, FormStatus } from './FormBits.jsx'
import { useFormSubmit } from '../hooks/useFormSubmit.js'
import { bookingLabel, bookingOptions, events } from '../data/wellness.js'

// The ERP keeps a fixed list of fields, so the date and group size travel in the message.
const prepare = ({ date, people, message, ...rest }) => ({
  ...rest,
  message: [date && `Preferred date: ${date}`, `People: ${people || 1}`, message].filter(Boolean).join('\n'),
})

/** Booking request for /wellness. Staff confirm each one; nothing is reserved automatically. */
export default function BookingForm({ choice, onChoice }) {
  const listed = events.some((e) => bookingLabel(e) === choice) // a listed activity already has its date
  const { status, errors, formError, handleSubmit } = useFormSubmit({
    required: ['name', 'email', 'phone', ...(listed ? [] : ['date']), 'consent'],
    prepare,
  })
  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Honeypot />
      <input type="hidden" name="enquiry_type" value="wellness booking" />
      <Field as="select" name="service" label="What would you like to join or book?" value={choice} onChange={(e) => onChoice(e.target.value)}>
        <optgroup label="Coming up">
          {events.map((e) => <option key={e.id}>{bookingLabel(e)}</option>)}
        </optgroup>
        <optgroup label="Arranged for you">
          {bookingOptions.map((o) => <option key={o}>{o}</option>)}
        </optgroup>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        {!listed && <Field type="date" name="date" label="Preferred date" required error={errors.date} />}
        <Field type="number" name="people" label="Number of people" min="1" max="200" defaultValue="1" />
      </div>
      <Field name="name" label="Full name" autoComplete="name" required error={errors.name} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field type="email" name="email" label="Email" autoComplete="email" required error={errors.email} />
        <Field type="tel" name="phone" label="Phone or WhatsApp" placeholder="+254 7XX XXX XXX" autoComplete="tel" required error={errors.phone} />
      </div>
      <Field as="textarea" name="message" label="Anything else? (optional)" placeholder="Please leave out medical details. We will ask privately if we need to know." />
      <div>
        <ConsentCheckbox purpose="to arrange my booking" />
        {errors.consent && <p className="mt-1 text-xs text-red-600">Please confirm so we can reply to you.</p>}
      </div>
      <FormStatus status={status} formError={formError} />
      <div>
        <Button type="submit" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send request'}
        </Button>
        <p className="mt-3 text-xs text-body">This is a request. We will confirm the date, place and price with you.</p>
      </div>
    </form>
  )
}
